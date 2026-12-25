(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const make = (tag, text = "") => {
    const e = document.createElement(tag);
    e.textContent = text;
    return e;
  };
  const url = "https://github.com/vllm-project/vllm-ascend/";
  function link(path, label) {
    const e = make("a", label);
    e.href = url + path;
    return e;
  }
  const auditData = window.auditRows || {rows: [], pins: {}};
  const {rows, pins} = auditData;
  const book = Array.isArray(window.mechanisms) ? window.mechanisms : [];
  const proposals = Array.isArray(window.proposals) ? window.proposals : [];

  const byPR = new Map();
  for (const r of rows) {
    if (!r.pr) continue;
    if (!byPR.has(r.pr)) byPR.set(r.pr, []);
    byPR.get(r.pr).push(r);
  }
  const direct = r => r.hits.length && !r.hits.includes("关联模块");
  const named = rows.filter(direct);
  const count = new Set(book.flatMap(m => m[3])).size;

  if ($("scope")) {
    $("scope").textContent = "从 " + rows.length + " 个不同提交中检出 " + named.length +
      " 条直接线索，其中 " + named.filter(r => !r.refs.includes("main")).length +
      " 条不在本次 main 历史中。连同补查的共用改动，本页把 " + count + " 个 PR 分为 " + book.length +
      " 组，含反例、回退与排除项。另列 " + proposals.length + " 个未合入提案。";
  }

  function evidence(r) {
    const e = make("article");
    if (r.pr) e.append(link("pull/" + r.pr, "#" + r.pr), "　");
    e.append(link("commit/" + r.sha, r.sha.slice(0, 9)), "　", r.title,
      make("small", [r.date, r.hits.join(" / ") || "无关键词", r.refs.join(" · ")].join("　")));
    if (r.paths.length) e.append(make("small", r.paths.join(" · ")));
    return e;
  }
  function options(id, values) {
    const sel = $(id);
    if (!sel) return;
    for (const v of new Set(values)) sel.add(new Option(v, v));
  }

// The first PR of each catalog group is its stable lookup key.
const strategies = [
  {key:"work", name:"减少有效请求所需的计算",owner:"模型与算法",
   question:"这部分结果还有谁读取？",signal:"逐层统计实际计算行、必须保留的行与重复层数。热前缀命中后仍做全量重放，或生产层和消费层重复选页。",
   test:"固定相同请求和切块，先保留 KV 写入，只裁掉无读者的行；再关掉索引复用做反向对照。首看真实执行的行数和层数。",
   veto:"尾块、logprobs 或跨卡依赖要求完整状态时退回全算。先定有效形状，再评估融合和通信。",
   refs:[26129,24482],ids:[17742,19926,20394,19321,17992,21394,17165,24482,23110,22855]},
  {key:"space",name:"释放容量与提高复用",owner:"缓存与内存",
   question:"有价值的数据能留到下一次访问吗？",signal:"分角色核对每份权重、图池、临时页和 KV，记录可准入块、复用距离、逐出和重算。按物理页去重。",
   test:"去掉一份无消费者的副本或缩短缓冲寿命。固定到达轨迹，在工作集小于、接近、大于容量三档观察实际命中和准入。",
   veto:"释放的 HBM 没变成可分配页，先查对齐、池预算和碎片。命中已经饱和时，转查取回和重放。",
   refs:[22892,22487],ids:[17134,19528,23117,24606,17348,20508,20826,21556,22983,22024,22161,18053,23389,22892,19401,22487,26788]},
  {key:"bytes",name:"减少搬运与格式转换",owner:"数据通路",
   question:"必须读写多少字节，实际搬了几遍？",signal:"按有效 token 统计 HBM、H2D 和跨卡字节、拷贝次数、重排、连续化以及消费者阻塞时间。区分许多小包与带宽饱和。",
   test:"先让上游直接产出目标布局，或压缩后再交换。小包多则合批或设备构表。先量净字节、次数与转换代价，再测整段。",
   veto:"转换和解压成本抵消收益就撤回。字节和时间都不变时查等待，不能把所有 HCCL 时间都算成可省的带宽。",
   refs:[25405,20374],ids:[19657,18748,18506,25663,24599,18102,19515,24148,19550]},
  {key:"parallel",name:"平衡分片与隐藏等待",owner:"分布式运行时",
   question:"哪张卡决定这一步何时结束？",signal:"对齐各 rank 的到达、发起、完成和首次消费时间。分开算到达偏斜、实际传输和未被计算覆盖的等待。",
   test:"先固定总卡数对齐有效行与专家负载，再调 CP/DP 或专家放置；还有独立计算才尝试异步并行。比较最慢卡和整步。",
   veto:"全卡同时饱和且没有独立工作时，增加流难以缩短路径。迁移、计数开销必须一并扣除，空卡也要遵守集合通信协议。",
   refs:[21260,25651],ids:[19284,21825,24437,25265,23060,21587,21260,25651,17508,24987]},
  {key:"host",name:"减少主机调度与编译开销",owner:"框架与图",
   question:"设备为什么没有连续工作？",signal:"对齐 CPU 提交与设备开始时间，分开记录冷启动编译、稳态发射间隙、同步读回、图回退和形状变体。",
   test:"固定形状连续跑两轮，再交错动态形状。一次只试缓存元数据、减少同步或合并发射中的一项。分别看首轮与稳态。",
   veto:"设备一直繁忙或提交已被覆盖时降级。图复用要用同形不同值、变长缩批和空批防止读旧数据。",
   refs:[27408,20135],ids:[16734,18081,20135,19976,25736,24105]},
  {key:"kernel",name:"加速必须执行的算子",owner:"算子与量化",
   question:"剩下的必要计算能否更快？",signal:"按实际形状频率加权，找未被覆盖的热点。对照矩阵计算吞吐、访存带宽及中间张量，定位小矩阵、尾块和低利用率。",
   test:"先对照已有后端与布局，再测 tiling、融合或低精度。小批与大批分别定分派区间，包含转换和补齐开销。",
   veto:"输入形状即将因上游裁剪变化时先缓开发。精度不达标或只在微基准提速时保留原路径。",
   refs:[22128,22187],ids:[20428,20303,26090,21782,23990,22187,24480,17579,22207,22902]},
  {key:"service",name:"调整服务调度与每步产出",owner:"服务与调度",
   question:"同样的资源能完成多少达标请求？",signal:"同时看排队、抢占、批填充、P/D 积压和每步最终提交的 token。低载正常、高载恶化时先分离排队与服务时间。",
   test:"固定到达时间扫负载拐点，依次对照分块预算、批上限、P/D 比例或投机步数。投机看每步耗时除以平均实际提交数。",
   veto:"牺牲长请求或失败请求换来的吞吐不算。调批、调 K 或换拓扑会改变热点形状，必须重采。",
   refs:[18281,26531],ids:[18281,21137,19331,17995]},
  {key:"guard",name:"准入与正确性",ids:[16422,16899,18491,23529,26152,20519,16294,22575,17085,16973,16824,25199,27175,28035,26958,27341]},
  {key:"omit",name:"排除与旁证",ids:[21638,27053,28104,27840,27526]}
];
const axes = strategies.filter(s => s.test);
const classify = new Map(strategies.flatMap(s => s.ids.map(id => [id, s])));
const axisFor = key => axes.find(a => a.key === key);

  const terms = id => $(id).value.trim().toLowerCase().split(/\s+/);
  const includes = (s, t) => t.every(w => s.includes(w));

  // Cross-page navigation helper when catalog lives on dsv41/mechanisms.html
  function mechanismsUrl(params) {
    const q = new URLSearchParams(params).toString();
    return "../dsv41/mechanisms.html" + (q ? "?" + q : "") + "#catalog";
  }

  let catalog = () => {};
  let focusPR = n => {
    window.location.href = mechanismsUrl({pr: String(n)});
  };

  // --- Section 1: 87-Group Mechanism Catalog (dsv41/mechanisms.html) ---
  if ($("book") && $("filters")) {
    options("kind", strategies.map(a => a.name));
    options("area", book.map(m => m[0]));
    options("intent", book.map(m => m[1]));
    catalog = function () {
      const t = terms("needle");
      const found = book.filter(m =>
        (!$("kind").value || classify.get(m[3][0]).name === $("kind").value) &&
        (!$("area").value || m[0] === $("area").value) &&
        (!$("intent").value || m[1] === $("intent").value) &&
        includes(m.join(" ").toLowerCase() + " #" + m[3].join(" #"), t)
      );
      $("num").textContent = found.length + " / " + book.length + " 组";
      $("book").replaceChildren(...found.map(([area, kind, title, prs, why, test]) => {
        const e = make("article");
        const h = make("h3", title);
        h.prepend(make("span", classify.get(prs[0]).name + " · " + area + " · " + kind), "　");
        const d = make("details");
        d.append(make("summary", "查看 " + prs.length + " 个 PR 的提交与版本"));
        d.ontoggle = () => {
          if (!d.open || d.children.length > 1) return;
          for (const p of prs) {
            const list = byPR.get(p) || [];
            for (const r of list) d.append(evidence(r));
          }
        };
        e.append(h, make("p", why), make("small", "反查　" + test), d);
        return e;
      }));
    };
    $("filters").oninput = catalog;
    $("reset").onclick = () => {
      $("kind").value = $("area").value = $("intent").value = $("needle").value = "";
      catalog();
    };
    focusPR = function (n) {
      $("kind").value = $("area").value = $("intent").value = "";
      $("needle").value = "#" + n;
      catalog();
      if ($("catalog")) $("catalog").scrollIntoView({behavior: "smooth"});
    };

    // Support incoming query parameters (?pr=24482 or ?axis=work)
    const sp = new URLSearchParams(window.location.search);
    const prParam = sp.get("pr");
    const axisParam = sp.get("axis");
    if (prParam) {
      $("needle").value = prParam.startsWith("#") ? prParam : "#" + prParam;
    } else if (axisParam) {
      const ax = axisFor(axisParam);
      if (ax) $("kind").value = ax.name;
    }
    catalog();
    if ((prParam || axisParam) && $("catalog")) {
      window.requestAnimationFrame(() => $("catalog").scrollIntoView());
    }
  }

  // --- Section 2: 7 Optimization Axes Accordion (mechanisms.html or planner.html) ---
  if ($("axes")) {
    for (const a of axes) {
      const d = make("details");
      d.append(
        make("summary", a.name + "　·　" + a.question),
        make("p", "证据　" + a.signal),
        make("p", "先试　" + a.test),
        make("p", "换向　" + a.veto)
      );
      const b = make("button", "查看 " + a.ids.length + " 组机制与边界");
      b.onclick = () => {
        if ($("book") && $("kind")) {
          $("area").value = $("intent").value = $("needle").value = "";
          $("kind").value = a.name;
          catalog();
          if ($("catalog")) $("catalog").scrollIntoView({behavior: "smooth"});
        } else {
          window.location.href = mechanismsUrl({axis: a.key});
        }
      };
      d.append(b);
      for (const n of a.refs) d.append("　", link("pull/" + n, "#" + n));
      $("axes").append(d);
    }
  }

  // --- Section 3: 9,521-Commit & 334-Proposal Audit Ledger (dsv41/mechanisms.html) ---
  if ($("ledger") && $("rawFilter")) {
    if ($("pins")) {
      for (const [name, sha] of Object.entries(pins)) {
        $("pins").append(link("tree/" + sha, name + " · " + sha.slice(0, 8)), "　");
      }
    }
    options("signal", ["直接线索", "标题", "正文", "路径", "代码行", "关联模块", "无关键词", "全部提交", "未合入 · open", "未合入 · closed"]);
    options("branch", ["不限", "仅 main", "未进 main", ...Object.keys(pins)]);
    let offset = 0, matches = [];
    const size = 15;
    function show() {
      $("back").disabled = offset === 0;
      $("more").disabled = offset + size >= matches.length;
      $("total").textContent = matches.length
        ? (offset + 1) + "–" + Math.min(offset + size, matches.length) + " / " + matches.length
        : "无匹配";
      $("ledger").replaceChildren(...matches.slice(offset, offset + size).map(r => {
        if (r.sha) return evidence(r);
        const e = make("article");
        e.append(link("pull/" + r[0], "#" + r[0] + "　" + r[1]), make("small", r[2] + " · 创建于 " + r[3] + " · 未合入"));
        return e;
      }));
    }
    function search() {
      const s = $("signal").value, b = $("branch").value, t = terms("rawQ");
      const pending = s.startsWith("未合入");
      $("branch").disabled = pending;
      if (pending) {
        $("branch").selectedIndex = 0;
        matches = proposals.filter(r => s.endsWith(r[2]) && includes("#" + r.join(" ").toLowerCase(), t));
      } else {
        matches = rows.filter(r => {
          const main = r.refs.includes("main");
          if (!(b === "不限" || (b === "仅 main" ? main && r.refs.length === 1 : b === "未进 main" ? !main : r.refs.includes(b)))) return false;
          if (!(s === "全部提交" || (s === "直接线索" ? direct(r) : s === "无关键词" ? !r.hits.length : r.hits.includes(s)))) return false;
          return includes(("#" + r.pr + " " + r.sha + " " + r.title + " " + r.paths.join(" ")).toLowerCase(), t);
        });
      }
      offset = 0;
      show();
    }
    $("rawFilter").oninput = search;
    $("back").onclick = () => { offset -= size; show(); };
    $("more").onclick = () => { offset += size; show(); };
    search();
  }

  // --- Section 4: Interactive Symptom Triage & Optimization Planner (methodology/planner.html) ---
  if ($("config") && $("ranking") && $("tasks")) {
    // A lane is a hypothesis with an observable failure condition, never a preset switch.
    const symptoms = {
      "长文冷首字慢":["P 端","同一冷请求拆成排队、编码、注意力、通信和首采样。扫小块到大块，逐层记录有效行与实际算行，先消除无消费者的重算。","混入尾块和请求分数。依赖不能截断时只做布局或调度对照。",26129],
      "前缀命中后仍慢":["缓存","按复用距离扫描能放下、临界、放不下三档。画实际命中 token、阻塞取回、重放行和 TTFT 曲线。","强制未命中和全命中各测一次。读回加重放不小于重算时保留本地计算。",22892],
      "逐字慢 / TPOT":["运行时","固定有效 batch 和输出长度，拆分每步主机空隙、图外段、设备核和集合通信。对照单条、每 rank 一条和饱和。","检查空卡、图补齐和首轮编译。空卡仍有专家通信时不得跳过同步。",25651],
      "容量不足 / OOM":["内存","分别在加载、捕获和峰值批量记录权重、常驻副本、工作区、图池、KV 页数。按物理地址去重，做张量最后读者清单。","检查释放后是否真的多出可准入块。回退、热更和重捕获都要复验。",22487],
      "吞吐或尾延迟不达标":["调度","固定请求到达轨迹，扫描低载、拐点与过载。按短长混排、最慢 rank、队列等待、抢占和批填充率分桶。","同时报请求达标率和每卡达标请求数。高并发出现较差尾延迟时缩窄使用区间。",22128],
      "冷启动或长稳抖动":["编译","清空与保留编译缓存分轮。统计加载、捕图、预热到首个成功请求的时间以及相同形状第二轮新增二进制数。","回放动态长度和并发变化。编译量下降后重新核对稳态吞吐。",27408]
    };
    const lanes = {
      "MoE / EP":["专家","画每层每 rank 的 token 直方图，分开看路由、dispatch、分组矩阵乘、combine、共享专家。先测计数开销，再扫融合阈值。","偏斜与均匀各测，核实共享分支恰好执行一次，记录最慢 rank。",22128],
      "稀疏索引":["注意力","分生产层和消费层计时。记录候选数、页表 H2D、连续化与 kernel。分别试索引复用、设备构表。","跨页、短尾、被逐出后再入，逐行对照候选和输出。不可跨失效点复用。",24482],
      "投机解码":["草稿","比较关闭、低 K、高 K。在相同输出数下计每步接受数、验证成本、拒绝修复和每秒有效输出。","强制全拒绝、全接受和提前结束。吞吐看最终 token，拒绝后校验缓存位置。",26531],
      "P/D 分离":["传输","对齐 P 发送、D 收到和首读事件。拆分地址准备、实际传输、重排与等待，核对两端页布局。","注入取消、部分页和块复用。P 删权重前逐项证明 D 无需 P 额外状态。",18748],
      "上下文并行":["并行","固定总卡数，比较不同 CP 与 DP 组合，量化本地压缩前后字节和最慢分片时间。","覆盖空 rank、奇数尾、非整页、跨卡边界。按绝对达标吞吐选型。",20374],
      "外置大表":["存储","按节点和进程记录常驻物理页，NUMA、注册时间、查表带宽、热点分布与回退。","复核表的版本、owner 退出与重新挂载；共享后检查隔离性和尾时延。",17134],
      "多模态":["视觉","把预处理、视觉编码、重排和语言预填充分段。按图数和分辨率扫动态组包与捕获桶。","混排纯文本与多图，校验占位符、顺序和空分片。",18281]
    };
    options("symptom", Object.keys(symptoms));
    for (const name of Object.keys(lanes)) {
      const l = make("label");
      const c = make("input");
      c.type = "checkbox";
      c.value = name;
      l.append(c, name);
      $("flags").append(l);
    }

    // Screening order is based on symptoms. Only evidence can promote a trial.
    const routes = [
      ["work","bytes","kernel","冷请求首字已剔除排队。先数非末块重放行，再看分片前后的交换量，最后给剩下的长矩阵定形。若只有高载慢，先切到吞吐问题。"],
      ["space","bytes","work","对比同一前缀首次、立即再访和隔一轮再访。第二次也不命中先查键与路由；隔轮失效查容量；稳定命中仍慢才拆取回和重放。"],
      ["host","parallel","kernel","固定有效批与已提交 token，先看设备空隙。时间线连续时跳过主机，若各卡同步到达又同步结束，直接找必要热点。投机开启时额外检查每步实际产出。"],
      ["space","service","bytes","先区分加载、捕图、峰值运行哪个阶段失败。先算常驻副本与临时峰值，随后对照批预算。调小批能启动只用于定位，不能悄悄放宽目标负载。"],
      ["service","parallel","kernel","以原始到达时间重放，固定资源和长短比例。先定位队列拐点，再看最慢 rank；比较绝对达标请求数。低载也慢，回到相应的首字或逐字问题。"],
      ["host","space","parallel","首启慢分开量权重加工、编译与捕图。长稳抖动先找同形新增编译、内存高水位与跨卡等待，逐一关联到慢请求。"]
    ];
    const metrics = ["TTFT P95（ms）","TPOT 均值（ms）","请求 P99（ms）","冷启动（秒）","每卡达标请求 / 秒","可用 KV 块数"];
    const states = ["先取证","同基线复验且约束通过","依赖未就绪","基线已含","质量或时延越线","已证实无效"];
    const controls = ["ready","metric","currentKpi","targetKpi","budget"];
    const route = () => routes[$("symptom").selectedIndex];
    const suggest = () => [0,0,1,5,4,3][$("symptom").selectedIndex];
    options("metric", metrics);

    function values() {
      return Array.from($("candidates").children, row =>
        Array.from(row.querySelectorAll("select,input"), el => el.value.trim()));
    }
    function addRow([key = route()[0], title = "", state = states[0], delta = "", cost = "", proof = ""] = []) {
      const row = make("div");
      row.className = "candidate controls";
      function field(name, list, v, type) {
        const label = make("label", name);
        const input = make(list ? "select" : "input");
        if (list) for (const [value, text] of list) input.add(new Option(text, value));
        else {
          input.type = type;
          if (type === "number") input.step = "any";
          else input.maxLength = 140;
        }
        input.value = v;
        label.append(input);
        row.append(label);
      }
      field("方向", axes.map(a => [a.key, a.name]), key);
      field("改动", null, title, "search");
      field("依据", states.map(s => [s, s]), state);
      field("保守改善量", null, delta, "number");
      field("所需人日", null, cost, "number");
      field("证据或前置依赖", null, proof, "search");
      const b = make("button", "移除");
      b.onclick = () => { row.remove(); plan(); };
      row.append(b);
      $("candidates").append(row);
    }
    function resetRank() {
      $("ready").selectedIndex = 0;
      $("metric").selectedIndex = suggest();
      for (const k of controls.slice(2)) $(k).value = "";
      $("candidates").replaceChildren();
      addRow();
    }

    let saved = null;
    function decide() {
      const base = $("currentKpi").valueAsNumber, target = $("targetKpi").valueAsNumber,
        days = $("budget").valueAsNumber, metric = $("metric").value;
      const gap = Number((($("metric").selectedIndex < 4 ? 1 : -1) * (base - target)).toPrecision(12));
      const fmt = x => Number.isFinite(x) ? String(+x.toPrecision(6)) : "未填";
      const gate = $("ready").selectedIndex;
      const block = [
        "先复现。固定一组请求，完成 A、B、C，暂不排开发。",
        "先修复。质量组定位首个分歧或挂起点，复验 B 后再比较性能。",
        "先恢复容量。分阶段记录内存峰值，核对不可释放的活跃状态，按原批量重试。恢复后重做基线。"
      ][gate] || (!(base >= 0 && target >= 0) ? "请填同口径的基线和目标。" :
        gap <= 0 ? "主指标已达标。核对其他约束，停止追加改动。" :
        !(days > 0) ? "先明确可用人日。" : "");
      const lines = [(saved ? "教学假设 · 非实测 · " : "") + $("ready").value + "　" + metric +
        "　" + fmt(base) + " → " + fmt(target) + "　可用 " + fmt(days) + " 人日"];
      const queue = [], probes = [], other = [];
      for (const [key, name, state, d, c, proof] of values()) {
        const a = axisFor(key), label = a.name + " / " + (name || "未命名");
        const record = label + " · " + state + " · 改善 " + (d || "未填") + " · " + (c || "未填") + " 人日 · " + (proof || "无记录");
        let why;
        if (state === states[0]) {
          why = "补证　" + a.test;
          const i = route().slice(0, 3).indexOf(key);
          if (!block && name && proof && +c > 0 && +c <= days)
            probes.push({a, label, cost: +c, order: i < 0 ? 3 : i});
          else if (!block && name) why = +c > days ? "取证超出预算，先缩小实验。" : "先填现场线索和最小对照的人日。";
        }
        else if (state === states[2]) why = "暂缓　先解除直接依赖，再确认输入形状和预算。";
        else if (state !== states[1]) why = "退出本轮　" + state;
        else if (!name || !proof || !d || !(+c > 0)) why = "补齐改动、证据、改善量与正人日。";
        else if (+d <= 0) why = "下界不支持正收益，复核噪声或停止。";
        else if ($("metric").selectedIndex < 4 && +d > base) why = "改善量超过基线，检查单位或口径。";
        else if (block) why = "等待准入或目标确认。";
        else if (+c > days) why = "超出本轮预算，拆小实验或延后。";
        if (why) other.push(record + " → " + why);
        else queue.push({a, label, record, close: +d >= gap, cost: +c, rate: +d / +c});
      }
      queue.sort((a, b) => Number(b.close) - Number(a.close) ||
        (a.close ? a.cost - b.cost : b.rate - a.rate) || a.cost - b.cost);
      const pick = queue[0];
      probes.sort((a, b) => a.order - b.order || a.cost - b.cost);
      const probe = pick ? null : probes[0];
      const decision = block || ("还差 " + fmt(gap) + "。" + (pick ? "先做「" + pick.label + "」。" +
        (pick.close ? "单项可补齐，所需人日最少。" : "没有单项可补齐，先选每人日改善量最高的改动。") :
        probe ? "先取证「" + probe.label + "」。只分配 " + probe.cost + " 人日做对照，尚不承诺收益。" : "没有可直接排开发的项。按排查顺序补最小对照。"));
      lines.push(decision);
      queue.forEach((q, i) => lines.push((i ? "备选 " + i : "首选") + "　" + q.record + " → " +
        (q.close ? "可独立达标" : "只能缩小差距") + "，每人日 " + fmt(q.rate)));
      if (pick) lines.push("选中项复核　" + pick.a.test + "　停止条件　" + pick.a.veto);
      lines.push(...other);
      $("decision").replaceChildren(...lines.map((s, i) => make(i === 1 ? "aside" : "p", s)));
      return {lines, pick, probe, block};
    }

    let markdown = "";
    function plan() {
      const {lines, pick, probe, block} = decide();
      if (saved) return;
      const [first, second, third, reason] = route();
      const path = "建议取证顺序　" + [first, second, third].map(k => axisFor(k).name).join(" → ");
      const check = axisFor(first);
      $("triage").replaceChildren(make("b", path), make("p", reason), make("small", "先取证，顺序可被观测推翻。" + check.veto));
      const symptom = $("symptom").value;
      const chosen = Array.from($("flags").querySelectorAll(":checked"), x => x.value);
      const model = $("model").value.trim() || "新模型";
      const goal = $("goal").value.trim() || "未填写。先约定质量下限、TTFT / TPOT P99 上限、最小有意义收益、失败率和资源预算，再做发布判定。";
      const tasks = [
        ["A","负责人","起点","冻结目标与回滚点","验收约定　" + goal + " 固定权重与 tokenizer 摘要、芯片和拓扑、驱动/CANN、镜像摘要、vLLM 与插件 SHA、wheel、启动命令、数据和种子。","交付旧镜像、旧配置与一条成功复现记录。查已合入、撤回、默认、实配和轨迹，已在基线生效的收益归零。"],
        ["B","质量","A","先建正确性基线","同一权重对齐参考实现。覆盖短、长、页界前后、混批、取消重入和空 rank。固定贪心样本查首个分歧位置，再做业务集评测。","输出逐项误差、业务分数和失败请求。精度未达约定、死锁、读旧页时停止性能放行。"],
        ["C","性能","B","找真正的瓶颈","固定输入输出长度分布、前缀和到达时间，冷启动与热稳态分测。无采集跑基线，另取短 trace 关联请求、step 和最慢 rank。","交付分桶 TTFT、TPOT、P99、有效吞吐、内存和关键路径占比。采集轮不用作最终成绩。"]
      ];
      [probe ? [probe.a.owner, probe.a.test, probe.a.veto, probe.a.refs[0]] : symptoms[symptom], ...chosen.map(k => lanes[k])].forEach(([who, action, gate, pr], i) => {
        tasks.push(["D" + i, who, "C", i ? chosen[i - 1] : probe ? "先取证 " + probe.label : symptom, action, gate + " 案例只迁移检查思路，模型结构和后端需另证。", pr]);
      });
      tasks.push(
        ["E", pick ? pick.a.owner : "性能负责人", "C 与选中项的直接依赖；其余专项不阻塞", pick ? "验证 " + pick.label : "暂缓开发", pick ? pick.a.test : (block || (probe ? "回填 D0 的对照结果后重排，补齐直接依赖。" : check.test)), pick ? pick.a.veto + " 交付开关、命中计数、前后 trace 和负例。" : "依据不足不进入 F。主指标已满足时直接进入 G 核验现有基线。", pick ? pick.a.refs[0] : null],
        ["F","性能与质量","E 选中且事件按预期变化后","单项复验，再做组合","相同资源单独压测。按 A旧 B新 B新 A旧 交错，统一预热和缓存重置，建议至少三组并交替起始顺序。留每轮原始请求和失败样本。","以独立轮次的配对差报告区间，区间跨过约定收益线则补测。多项做 00、10、01、11，对同一指标算交互量 Y11−Y10−Y01+Y00；只报 11 对 00 的总收益。"],
        ["G","独立复核","F 或已满足目标的基线","反向验证和回滚演练","复查 B 全集和长稳。用相同到达窗口统计成功且同时达标的请求数 ÷ 窗口秒数 ÷ 总卡数，超时与失败不删。另报全程吞吐、稳态吞吐、P99 和样本量。","质量、稳定性、预算与时延全部达标才进入小流量验证。超线恢复 A，复放失败样本并回查。归档配置、版本、逐轮数据、收益区间、无效条件与回退记录。采用改动后重新测量 C，按剩余差距重排，旧估值作废。"]
      );
      $("progress").textContent = tasks.length + " 项任务 · " + (chosen.length + 1) + " 条分析路径";
      const clean = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const md = ["# " + clean(model) + " · " + symptom, "", "已选结构　" + (chosen.join("、") || "仅通用流程"), "", "DSV4.1 学习案例 · 2026-12-24 · 分析可并行，同组卡实验串行。"];
      md.push("", "## 本轮决策", "", path, reason, "", ...lines.map(s => "- " + clean(s)), "", "D0 为症状验证，其他 D 项只在对应结构命中时并行取证。已有证据时直接复用，仅选中项进入 E。");
      $("tasks").replaceChildren(...tasks.map(([id, owner, dep, title, action, gate, pr]) => {
        const d = make("details");
        d.open = id === (pick ? "E" : "D0");
        const top = id + "　" + (id.startsWith("D") && id !== "D0" ? "按需核对 · " : "") + title + " · " + owner;
        d.append(make("summary", top), make("small", "前置　" + dep), make("p", action), make("p", gate));
        md.push("", "## " + clean(top), "", "- [ ] 前置　" + dep, "- " + clean(action), "- " + gate, "- 负责人 / 证据路径 / 结论 / 回退记录　____");
        if (pr) {
          const b = make("button", "阅读案例 #" + pr);
          b.onclick = () => focusPR(pr);
          d.append(b);
          const foundItem = book.find(m => m[3].includes(pr));
          md.push("- [" + (foundItem ? foundItem[2] : "案例") + " #" + pr + "](" + url + "pull/" + pr + ")");
        }
        return d;
      }));
      markdown = md.join("\n") + "\n";
    }

    resetRank();
    $("add").onclick = () => { addRow(); plan(); };
    $("clearRank").onclick = () => { resetRank(); plan(); };
    $("example").onclick = () => {
      if (!saved) {
        saved = {inputs: controls.map(k => $(k).value), rows: values()};
        $("ready").selectedIndex = 3;
        $("metric").selectedIndex = 1;
        $("currentKpi").value = 20;
        $("targetKpi").value = 16;
        $("budget").value = 3;
        $("candidates").replaceChildren();
        addRow(["bytes","设备构表",states[1],1.6,0.5,"假设对照 A"]);
        addRow(["kernel","融合必要计算",states[1],4.2,3,"假设对照 B"]);
        addRow(["work","去掉重复计算",states[1],3,2,"假设对照 C"]);
        addRow(["parallel","专家重排",states[4],5,1,"假设 P99 超线"]);
        $("example").textContent = "返回我的方案";
        $("notice").textContent = "教学数据与项目隔离。试将融合改为越线或把预算减到两人日。";
      } else {
        controls.forEach((k, i) => $(k).value = saved.inputs[i]);
        $("candidates").replaceChildren();
        saved.rows.forEach(addRow);
        saved = null;
        $("example").textContent = "单独试算教学例";
        $("notice").textContent = "";
      }
      for (const n of $("config").querySelectorAll("input,select")) n.disabled = !!saved;
      $("tasks").hidden = $("download").hidden = $("progress").hidden = !!saved;
      plan();
    };
    function invalidate() {
      for (const row of $("candidates").children) {
        const state = row.querySelectorAll("select")[1];
        if (state.selectedIndex === 1) state.selectedIndex = 0;
        for (const input of row.querySelectorAll('input[type="number"]')) input.value = "";
      }
    }
    $("ranking").oninput = e => {
      if (["currentKpi", "metric"].includes(e.target.id)) invalidate();
      if (e.target.id === "metric") $("currentKpi").value = $("targetKpi").value = "";
      if (e.target.closest(".candidate") && e.target === e.target.closest(".candidate").querySelector("select"))
        e.target.closest(".candidate").querySelectorAll("select")[1].selectedIndex = 0;
      plan();
    };
    $("config").oninput = e => {
      if (["model", "symptom", "goal"].includes(e.target.id) || e.target.type === "checkbox") {
        invalidate();
        $("ready").selectedIndex = 0;
        if (e.target.id === "symptom") {
          $("metric").selectedIndex = suggest();
          $("currentKpi").value = $("targetKpi").value = "";
          if (values().length === 1 && !values()[0][1]) $("candidates").querySelector("select").value = route()[0];
        }
      }
      plan();
    };
    $("download").onclick = () => {
      const a = make("a");
      a.href = URL.createObjectURL(new Blob([markdown], {type: "text/markdown;charset=utf-8"}));
      a.download = "model-optimization.md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    };
    plan();
  }
})();
