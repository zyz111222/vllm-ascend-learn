(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const upstream = "https://github.com/vllm-project/vllm-ascend/";
  const model = "vllm_ascend/models/deepseek_v41/";
  const el = (tag, value) => {
    const node = document.createElement(tag);
    if (value != null) node.textContent = value;
    return node;
  };
  const link = (url, label) => {
    const a = el("a", label);
    a.href = upstream + url;
    return a;
  };
  const versions = Array.isArray(window.versions) ? window.versions : [];
  const version = prefix => versions.find(v => v.sha.startsWith(prefix));

  for (const a of document.querySelectorAll("a[data-pr]")) {
    a.href = upstream + "pull/" + a.dataset.pr;
    if (!a.textContent.trim()) a.textContent = "#" + a.dataset.pr;
  }
  for (const a of document.querySelectorAll("a[data-file]")) {
    const v = version(a.dataset.rev || "4ec48886");
    if (!v) continue;
    const path = a.dataset.file;
    a.href = upstream + "blob/" + v.sha + "/" +
      (/^(vllm_ascend|docs)\//.test(path) ? "" : model) + path;
  }

  function normalize(text) {
    return text.toLowerCase().replace(/[\s_./-]+/g, "")
      .replace(/(?:deepseekv?|dsv?|v)41(?!\d)/g, "dsv41");
  }

  // 1. Guides Filter (guides/index.html)
  if ($("q")) {
    const guides = [...document.querySelectorAll(".guide")];
    $("q").oninput = () => {
      const q = normalize($("q").value);
      for (const g of guides) g.hidden = !normalize(g.dataset.guide + g.textContent).includes(q);
      for (const s of document.querySelectorAll(".study section")) {
        s.hidden = !s.querySelector(".guide:not([hidden])");
      }
      $("count").textContent = guides.filter(g => !g.hidden).length + " / " + guides.length + " 篇";
    };
    $("q").oninput();
  }

  // 2. Version Snapshot Diff Comparator (dsv41/versions.html)
  if ($("base") && versions.length) {
    const base = $("base"), target = $("target"), scope = $("scope");
    for (const v of versions) {
      for (const select of [base, target]) {
        select.add(new Option(v.name + " · " + v.sha.slice(0, 8) + " · " + v.date, v.sha));
      }
    }
    function render() {
      const a = version(base.value), b = version(target.value);
      const keys = [...new Set([...Object.keys(a.files), ...Object.keys(b.files)])].sort();
      const stats = {新增: 0, 修改: 0, 删除: 0, 相同: 0};
      const rows = [];
      for (const path of keys) {
        if (!path.includes(scope.value)) continue;
        const x = a.files[path], y = b.files[path];
        const state = !x ? "新增" : !y ? "删除" : x === y ? "相同" : "修改";
        stats[state]++;
        if (state === "相同" && !$("same").checked) continue;
        const row = el("div");
        row.title = path;
        row.append(el("b", state), el("code", path.replace(model, "").replace(/^vllm_ascend\//, "")));
        for (const v of [a, b]) {
          const hash = v.files[path];
          row.append(hash ? link("blob/" + v.sha + "/" + path, hash.slice(0, 8)) : el("span", "—"));
        }
        rows.push(row);
      }
      $("delta").textContent = Object.entries(stats).map(([key, n]) => key + " " + n).join("　");
      const head = el("div");
      for (const label of ["状态", "文件路径", "基线 A", "目标 B"]) head.append(el("b", label));
      $("diff").replaceChildren(...(rows.length ? [head, ...rows] : [el("p", "所选范围无可显示的文件。")]));
    }
    function choose(a, b) {
      base.value = version(a).sha;
      target.value = version(b).sha;
      scope.value = "";
      $("same").checked = false;
      render();
    }
    for (const control of [base, target, scope, $("same")]) control.onchange = render;
    $("swap").onclick = () => {
      [base.value, target.value] = [target.value, base.value];
      render();
    };
    for (const btn of document.querySelectorAll("[data-pair]")) btn.onclick = () => {
      choose(...btn.dataset.pair.split(","));
      $("compare").scrollIntoView();
    };
    choose("f76408ca", "4ec48886");
  }

  // 3. SWA Bounded Replay Interactive Row Demo (dsv41/architecture.html)
  if ($("win")) {
    function replay() {
      const w = Number($("win").value);
      $("winSize").value = w;
      $("rows").replaceChildren();
      let total = 0;
      for (const [name, n, full] of [["A", 16, $("keep").checked], ["B", 6, false], ["C", 1, true]]) {
        const kept = full ? n : Math.min(n, w);
        const bar = el("div");
        bar.append(el("b", name + "　" + kept + " / " + n));
        for (let i = 0; i < n; i++) {
          const cell = el("i");
          if (i >= n - kept) cell.className = "kept";
          bar.append(cell);
        }
        $("rows").append(bar);
        total += kept;
      }
      $("rows").append(el("strong", "保留 " + total + " / 23 行，裁去 " + (23 - total) + " 行"));
    }
    $("win").oninput = $("keep").onchange = replay;
    replay();
  }

  // 4. 650E Benchmark Steady vs Whole-Window Calculator (dsv41/tuning.html)
  if ($("bench")) {
    // 场景、并发、RR、总数、稳态完成数、稳态秒、全程秒、平均 TTFT、平均 TPOT。
    const points = [
      ["P 16K",40,11.53,800,457,40.54723,73.4442,3519.654223,null],
      ["P 128K",104,14.2,1400,723,58.29151,114.1733,8411.233973,null],
      ["D 16K",700,0,2800,2100,51.32468,87.45338,1035.792691,19.453944],
      ["D 16K",720,0,2880,2160,49.27644,86.81417,1021.631447,19.605302],
      ["D 128K",700,0,2800,2100,52.93702,90.80267,1216.427227,19.99521],
      ["D 128K",700,0,7000,6300,186.16073,222.94928,1164.15335,20.137914],
      ["端到端 16K",128,12.19,1280,1060,95.57952,124.5903,3771.609331,7.541269],
      ["端到端 128K",176,13.8,1760,1260,100.76447,151.12227,5897.597586,8.053667],
      ["池化 128K",176,13.8,1760,1376,121.06453,163.47338,7823.845813,7.460809]
    ];
    let selected = 4;
    function recalc() {
      const stable = $("windowMode").value === "stable";
      const limit = $("limit").valueAsNumber;
      $("bench").replaceChildren(...points.map(([scene,c,rr,n,k,t,whole,first,step], i) => {
        const [count, seconds] = stable ? [k, t] : [n, whole];
        const qps = (count / seconds).toFixed(4);
        const pass = first <= (scene.includes("128K") ? 10000 : 4000) && (step == null || step <= limit);
        const result = step != null && !(limit >= 0) ? "待输入" : pass ? "是" : "否";
        const tr = el("tr"), td = el("td"), button = el("button", scene);
        button.setAttribute("aria-pressed", i === selected);
        button.onclick = () => {
          selected = i;
          recalc();
          $("bench").rows[i].querySelector("button").focus({preventScroll: true});
        };
        td.append(button);
        tr.append(td);
        for (const value of [c,rr,first.toFixed(2),step?.toFixed(4) ?? "—",qps,result]) tr.append(el("td", value));
        if (result === "否") tr.lastChild.className = "fail";
        if (i === selected) {
          tr.className = "selected";
          $("math").value = scene + " · 并发 " + c + " · 共 " + n + " 条　" + count +
            " ÷ " + seconds + " s = " + qps + " QPS" + (step == null ? "" : "　TPOT " + step + " ms");
        }
        return tr;
      }));
    }
    $("windowMode").onchange = $("limit").oninput = recalc;
    recalc();
  }

  // 5. Upstream Commit History Search (dsv41/changes.html)
  if ($("query") && Array.isArray(window.historyRows)) {
    const query = $("query"), kind = $("kind"), size = 25;
    const labels = [
      ["修复", /\[(bug ?fix|fix|bug|hotfix)/i], ["性能", /\[(perf|optim)/i],
      ["特性", /\[(feat|support)/i], ["文档", /\[docs?/i], ["测试", /\[tests?/i]
    ];
    const indexed = window.historyRows.map(([sha,date,author,title]) => ({
      sha, date, author, title, tag: labels.find(([,re]) => re.test(title))?.[0] || "其他",
      key: [normalize(title), normalize(author), sha, normalize(date)].join(" ")
    }));
    // Match standalone abbreviations and sizes such as TP4, without catching MTP.
    const acronyms = new Map(["tp", "ep", "pp", "dp", "rl", "sp", "lmcache"].map(t =>
      [t, new RegExp("(^|[^a-z0-9])" + t + (t === "lmcache" ? "" : "(?![a-z])"), "i")]));
    function contains(item, term) {
      if (/^#\d+$/.test(term)) return item.title.endsWith("(" + term + ")");
      if (acronyms.has(term)) return acronyms.get(term).test(item.title);
      return item.key.includes(term);
    }
    let offset = 0, matches;
    function show() {
      $("prev").disabled = offset === 0;
      $("next").disabled = offset + size >= matches.length;
      $("hits").value = matches.length ?
        (offset + 1) + "–" + Math.min(offset + size, matches.length) + " / " + matches.length + " 条" :
        "无匹配，试试英文简称或清除分类";
      $("results").replaceChildren(...matches.slice(offset, offset + size).map(item => {
        const row = el("article"), pr = item.title.match(/\(#(\d+)\)\s*$/);
        const meta = el("small", [item.date, item.author, item.tag, item.sha.slice(0, 8)].join("　"));
        row.append(link("commit/" + item.sha, pr ? item.title.slice(0, pr.index) : item.title));
        if (pr) row.append("　", link("pull/" + pr[1], "#" + pr[1]));
        row.append(meta);
        return row;
      }));
    }
    function search() {
      const terms = query.value.trim().split(/\s+/).map(normalize);
      matches = indexed.filter(item => (!kind.value || kind.value === item.tag) &&
        terms.every(t => contains(item, t)));
      offset = 0;
      show();
    }
    for (const term of ["DSV41","HiSparse","SWA","Engram","PCP","EPLB","MC2","AscendStore","DSpark"]) {
      const chip = el("button", term);
      chip.onclick = () => { query.value = term; kind.value = ""; search(); };
      $("chips").append(chip);
    }
    $("prev").onclick = () => { offset -= size; show(); };
    $("next").onclick = () => { offset += size; show(); };
    $("clear").onclick = () => { query.value = kind.value = ""; search(); };
    query.value = new URLSearchParams(location.search).get("q") || "";
    query.oninput = kind.onchange = search;
    search();
  }
})();
