/* ==========================================================================
   vLLM-Ascend Learning Site · Unified Directory & 3-Column Shell Engine
   Single Source of Truth for all pages · Pure IIFE · 100% file:// Ready
   ========================================================================== */
(function () {
  "use strict";

  var SITE_GROUPS = [
    {
      id: "overview",
      title: "总览导读",
      shortTitle: "总览",
      items: [
        {
          code: "00",
          title: "全景首页与学习地图",
          fullTitle: "全景首页 & 1 Token 穿越全链路",
          path: "index.html",
          kind: "hub",
          kindLabel: "首页",
          tags: "首页 全景 目录 1 Token 架构 路线图 学习路径 学习地图 vllm-ascend"
        }
      ]
    },
    {
      id: "scheduling",
      title: "一、调度与执行引擎",
      shortTitle: "调度与执行",
      items: [
        {
          code: "1.1",
          title: "调度、MRv2 与 KV",
          fullTitle: "调度、插件接入、MRv2 与 KV 全局图解",
          path: "modules/scheduling.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "Scheduler EngineCore ModelRunnerV2 MRv2 插件 入口 KV Cache PagedAttention HiSparse Offload"
        },
        {
          code: "1.2",
          title: "调度批处理与异步执行",
          fullTitle: "调度器、请求批处理与异步执行",
          path: "wiki/execution.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "execution 前向 input_ids slot_mapping tiling 下沉 异步提交 调度"
        },
        {
          code: "1.3",
          title: "KV Cache 块表与布局",
          fullTitle: "KV Cache 块表与显存布局",
          path: "wiki/kv-cache-layouts.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "KV Cache layout block_table 物理页 递归状态 GQA MLA 显存布局"
        },
        {
          code: "1.4",
          title: "PD 分离与跨机传 KV",
          fullTitle: "PD 分离：Prefill/Decode 跨机传 KV",
          path: "wiki/pd-disaggregation.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "PD 分离 Prefill Decode Mooncake KV传输 生命周期 跨机"
        },
        {
          code: "1.5",
          title: "KV 池化与多级缓存",
          fullTitle: "KV 池化与多级缓存",
          path: "wiki/kv-pooling.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "KV 池化 Pool 单机混部 跨机 缓存命中 多级缓存"
        },
        {
          code: "1.6",
          title: "稀疏卸载与冷热页",
          fullTitle: "稀疏卸载与冷热页调度",
          path: "wiki/sparse-offload.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "稀疏 KV Decode Offload HiSparse 冷热页 卸载 换入换出"
        }
      ]
    },
    {
      id: "features",
      title: "二、核心特性与性能优化",
      shortTitle: "核心特性",
      items: [
        {
          code: "2.1",
          title: "ACLGraph 与多流重叠",
          fullTitle: "ACLGraph 图模式、编译融合与多流重叠",
          path: "modules/features-graph-stream.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "ACLGraph FULL PIECEWISE torch.compile FX 融合 多流 Multi-Stream Overlap"
        },
        {
          code: "2.2",
          title: "ACLGraph 录图与重放",
          fullTitle: "ACLGraph 录图与重放边界",
          path: "wiki/graph-mode.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "图模式 捕获 回放 异步执行 ACLGraph CUDA Graph 录图"
        },
        {
          code: "2.3",
          title: "DBO 双微批重叠流水",
          fullTitle: "DBO 双微批重叠流水",
          path: "wiki/dbo.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "DBO Dual Batch Overlap 微批次 流水 MoE 重叠 双批"
        },
        {
          code: "2.4",
          title: "6 维并行、投机与量化",
          fullTitle: "6 维并行、EPLB、投机解码与量化",
          path: "modules/features-parallel-quant.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "TP DP PP EP PCP DCP EPLB DPLB MTP Eagle DSpark W8A8 MXFP 量化 并行"
        },
        {
          code: "2.5",
          title: "上下文并行 TP/PCP/DCP",
          fullTitle: "上下文并行：TP / SP / PCP / DCP",
          path: "wiki/context-parallel.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "上下文并行 PCP DCP TP SP KV 分片 Attention 归并 长序列"
        },
        {
          code: "2.6",
          title: "负载均衡 DPLB / EPLB",
          fullTitle: "负载均衡：DPLB 与 EPLB",
          path: "wiki/load-balancing.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "负载均衡 DPLB EPLB 专家均衡 热专家 迁移"
        },
        {
          code: "2.7",
          title: "投机解码 MTP / Eagle",
          fullTitle: "投机解码：MTP / Eagle / DSpark",
          path: "wiki/speculation.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "投机解码 MTP Eagle DSpark 拒绝采样 流式时延 草稿模型"
        },
        {
          code: "2.8",
          title: "量化 W8A8 / MXFP",
          fullTitle: "量化：W8A8 / MXFP / KV 量化",
          path: "wiki/quantization.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "量化 W8A8 W4A8 MXFP INT8 FP8 位宽 尺度 量化推理"
        },
        {
          code: "2.9",
          title: "41 篇上游特性指南",
          fullTitle: "全景特性地图 · 上游 41 篇官方特性指南导航",
          path: "guides/index.html",
          kind: "topic",
          kindLabel: "指南",
          tags: "特性指南 41 异构 部署 分布式 模型 加载 量化 并行 负载均衡 HiSparse 共享缓存 结构化输出"
        }
      ]
    },
    {
      id: "operators",
      title: "三、核心算子与底层融合",
      shortTitle: "核心算子",
      items: [
        {
          code: "3.1",
          title: "Attention 算子全家桶",
          fullTitle: "Attention 全家桶：FIA / MLA / DSA / GDN",
          path: "modules/operators-attention.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "Attention FIA FA3 MLA DSA SFA HiSparse GDN 线性注意力 注意力"
        },
        {
          code: "3.2",
          title: "FusedMoE 通算融合",
          fullTitle: "FusedMoE 通算融合：AllGather / MC2 / MegaMoE",
          path: "modules/operators-moe.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "FusedMoE MoE AllGather AllToAll MC2 MegaMoE Dispatch Combine Token 通信"
        },
        {
          code: "3.3",
          title: "EP 通信与 Profiling",
          fullTitle: "EP 专家并行通信与 Profiling",
          path: "wiki/ep-communication.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "EP 专家并行 通信 重叠 算子选择 Profiling MoE"
        },
        {
          code: "3.4",
          title: "Transformer 层分支图谱",
          fullTitle: "Transformer 模型层分支图谱",
          path: "wiki/model-layers.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "Transformer Attention FFN MoE 模型层 分支"
        },
        {
          code: "3.5",
          title: "三层算子融合栈",
          fullTitle: "三层算子融合栈：Python → Triton → Ascend C",
          path: "modules/operators-fusion.html",
          kind: "mod",
          kindLabel: "精讲",
          tags: "算子融合 Python FX Triton Ascend C CustomOps Kernel 融合栈 UB"
        },
        {
          code: "3.6",
          title: "Wiki 14 章总览索引",
          fullTitle: "Inference-Wiki 14 章总览索引",
          path: "wiki/index.html",
          kind: "wiki",
          kindLabel: "百科",
          tags: "Inference Wiki 混部调度 稳态测试 14章 入口 播放器 调度实验室"
        }
      ]
    },
    {
      id: "dsv41",
      title: "四、DeepSeek-V4.1 全景专题",
      shortTitle: "DSV4.1 全景",
      items: [
        {
          code: "4.0",
          title: "DSV4.1 专题全景",
          fullTitle: "DeepSeek-V4.1 全景专题 · 架构、社区演进与个人工程实战",
          path: "dsv41/index.html",
          kind: "hub",
          kindLabel: "全景",
          tags: "DSV41 DeepSeek V4.1 748B 552B Engram CSA2 CED 全景 650E 950DT"
        },
        {
          code: "4.1",
          title: "架构原理与源码精读",
          fullTitle: "DeepSeek-V4.1 架构原理、Ascend 实现与 128K 请求走读",
          path: "dsv41/architecture.html",
          kind: "topic",
          kindLabel: "架构",
          tags: "DSV41 CED CSA2 SWA Bounded Replay Indexer Engram DSpark mHC ViT 128K 源码"
        },
        {
          code: "4.2",
          title: "版本对照 (24 快照)",
          fullTitle: "DSV4.1 版本对照 · 24 个固定快照对比与 v0.27→v0.35 演进",
          path: "dsv41/versions.html",
          kind: "topic",
          kindLabel: "版本",
          tags: "DSV41 版本 0.27 0.29 0.30 0.31 0.32 0.33 0.34 0.35 快照 对比 diff"
        },
        {
          code: "4.3",
          title: "87 组机制与审计台账",
          fullTitle: "DSV4.1 87 组机制手册与 9,521 提交 / 334 提案审计台账",
          path: "dsv41/mechanisms.html",
          kind: "topic",
          kindLabel: "台账",
          tags: "DSV41 87 机制 9521 提交 334 提案 审计 回移 撤回 反例 C1 C2"
        },
        {
          code: "4.4",
          title: "上游提交检索 (8,436)",
          fullTitle: "上游 main 8,436 条提交检索与 HiSparse 演进追踪",
          path: "dsv41/changes.html",
          kind: "topic",
          kindLabel: "检索",
          tags: "上游 main PR 8436 提交 搜索 贡献者 HiSparse 演进"
        },
        {
          code: "4.5",
          title: "调优实战与 Roofline",
          fullTitle: "DSV4.1 六阶段调优、Atlas 650E 实践、28 核 Roofline 与性能实验室",
          path: "dsv41/tuning.html",
          kind: "topic",
          kindLabel: "调优",
          tags: "DSV41 650E v0.35.0rc 调优 Roofline 0.8x DeepInfer 28核 EP16 MegaMoE FlashMLA QPS TPOT"
        }
      ]
    },
    {
      id: "methodology",
      title: "五、新模型优化方法论",
      shortTitle: "优化方法论",
      items: [
        {
          code: "5.1",
          title: "方法论全景 (6 张图)",
          fullTitle: "vLLM-Ascend 新模型推理优化通用方法论（6 张流程图）",
          path: "methodology/index.html",
          kind: "hub",
          kindLabel: "方法论",
          tags: "方法论 新模型 优化 瓶颈 定位 七类 优先级 KV 容量 对抗审查 工作单 SVG"
        },
        {
          code: "5.2",
          title: "症状分诊与任务生成",
          fullTitle: "症状分诊与优化任务生成器（交互式排期与 Markdown 导出）",
          path: "methodology/planner.html",
          kind: "topic",
          kindLabel: "工作台",
          tags: "分诊 任务单 排期 人日 保守排序 导出 Markdown TTFT TPOT 吞吐"
        }
      ]
    },
    {
      id: "prs",
      title: "六、个人实战 PR 馆",
      shortTitle: "实战 PR 馆",
      items: [
        {
          code: "6.0",
          title: "PR 拆解与上游履历",
          fullTitle: "个人实战 PR 拆解馆、历史合入履历与专题总览",
          path: "prs/index.html",
          kind: "hub",
          kindLabel: "总览",
          tags: "PR 实战 拆解 履历 20570 8375 8318 PaddleOCR 专题 映射 总览 A5"
        },
        {
          code: "#23346",
          title: "A5 小批多流门控",
          fullTitle: "A5 小批 Eager 多流门控 & DSA 开关",
          path: "prs/pr-23346/index.html",
          kind: "pr",
          kindLabel: "PR",
          tags: "23346 A5 Eager 多流 门控 DSA Indexer 重叠"
        },
        {
          code: "#22872",
          title: "AllGather + MXFP",
          fullTitle: "高并发原生 AllGather + W4A8MXFP Prefill",
          path: "prs/pr-22872/index.html",
          kind: "pr",
          kindLabel: "PR",
          tags: "22872 DeepSeek-V4 W4A8MXFP MXFP PCP AllGather Prefill MoE"
        },
        {
          code: "#23855",
          title: "V4.1 HiSparse 适配",
          fullTitle: "DeepSeek-V4.1 HiSparse 独立适配",
          path: "prs/pr-23855/index.html",
          kind: "pr",
          kindLabel: "PR",
          tags: "23855 DeepSeek V4.1 HiSparse SFA 稀疏注意力"
        },
        {
          code: "#22716",
          title: "HiSparse 子页与 PCP",
          fullTitle: "HiSparse 子页 PA_BSND 与 PCP 修复",
          path: "prs/pr-22716/index.html",
          kind: "pr",
          kindLabel: "PR",
          tags: "22716 HiSparse Prefill PA_BSND PCP 调度 修复"
        },
        {
          code: "#21892",
          title: "PCP × HiSparse 图解",
          fullTitle: "PCP × HiSparse 协同图解设计",
          path: "prs/pr-21892/index.html",
          kind: "pr",
          kindLabel: "PR",
          tags: "21892 PCP HiSparse 协同 MTP Graph 布局"
        },
        {
          code: "专题 A",
          title: "HiSparse 架构笔记",
          fullTitle: "HiSparse 架构深度笔记",
          path: "prs/topics/hisparse.html",
          kind: "topic",
          kindLabel: "专题",
          tags: "HiSparse 专题 缓存池 地址 稀疏卸载 详细机制"
        },
        {
          code: "专题 B",
          title: "PCP 上下文并行",
          fullTitle: "PCP 上下文并行专题",
          path: "prs/topics/pcp.html",
          kind: "topic",
          kindLabel: "专题",
          tags: "PCP 专题 上下文并行 Prefill Decode 分片 原生设计"
        },
        {
          code: "专题 C",
          title: "HiSparse × PCP 融合",
          fullTitle: "HiSparse × PCP 融合专题",
          path: "prs/topics/hisparse-pcp.html",
          kind: "topic",
          kindLabel: "专题",
          tags: "HiSparse PCP 组合 专题 时序 Graph MTP 融合"
        }
      ]
    }
  ];

  // Locate this script element to read data-root and data-page reliably
  var scriptEl = document.currentScript;
  if (!scriptEl) {
    var scripts = document.getElementsByTagName("script");
    for (var si = scripts.length - 1; si >= 0; si--) {
      if ((scripts[si].getAttribute("src") || "").indexOf("site-shell.js") !== -1) {
        scriptEl = scripts[si];
        break;
      }
    }
  }

  var ROOT = (scriptEl && scriptEl.getAttribute("data-root") !== null)
    ? scriptEl.getAttribute("data-root")
    : (typeof window.VAL_ROOT === "string" ? window.VAL_ROOT : "");
  var EXPLICIT_PAGE = scriptEl ? (scriptEl.getAttribute("data-page") || "") : "";

  // Flatten items with group references for sequential prev/next & lookup
  var FLAT = [];
  for (var gi = 0; gi < SITE_GROUPS.length; gi++) {
    var g = SITE_GROUPS[gi];
    for (var ii = 0; ii < g.items.length; ii++) {
      var item = g.items[ii];
      item.groupId = g.id;
      item.groupTitle = g.title;
      item.groupShort = g.shortTitle;
      item.flatIndex = FLAT.length;
      FLAT.push(item);
    }
  }

  function detectCurrentPage() {
    if (EXPLICIT_PAGE) {
      for (var i = 0; i < FLAT.length; i++) {
        if (FLAT[i].path === EXPLICIT_PAGE) return FLAT[i];
      }
    }
    var pn = (window.location.pathname || "").replace(/\\/g, "/");
    if (pn.endsWith("/")) pn += "index.html";
    // Match longest path suffix first so prs/index.html wins over index.html
    var best = null;
    for (var j = 0; j < FLAT.length; j++) {
      var p = FLAT[j].path;
      if (pn.endsWith("/" + p) || pn === p) {
        if (!best || p.length > best.path.length) best = FLAT[j];
      }
    }
    return best || FLAT[0];
  }

  function resolveHref(relPath) {
    return ROOT + relPath;
  }

  function safeStorageGet(store, key) {
    try { return store.getItem(key); } catch (e) { return null; }
  }
  function safeStorageSet(store, key, val) {
    try { store.setItem(key, val); } catch (e) {}
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        if (k === "className") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      }
    }
    if (children) {
      for (var ci = 0; ci < children.length; ci++) {
        if (children[ci]) node.appendChild(children[ci]);
      }
    }
    return node;
  }

  function detectPageClass(cur) {
    if (cur.path === "index.html") return "vs-page-home";
    if (cur.path.indexOf("modules/") === 0) return "vs-page-module";
    if (cur.path.indexOf("wiki/") === 0) return "vs-page-wiki";
    if (document.querySelector(".layout > .rail")) return "vs-page-pr-rail";
    return "vs-page-pr";
  }

  function init() {
    if (document.getElementById("vsSidebar")) return;

    var current = detectCurrentPage();
    var pageClass = detectPageClass(current);
    var prevItem = current.flatIndex > 0 ? FLAT[current.flatIndex - 1] : null;
    var nextItem = current.flatIndex < FLAT.length - 1 ? FLAT[current.flatIndex + 1] : null;

    document.body.classList.add("vs-has-shell", pageClass);

    // Restore collapsed preference on desktop
    var collapsedPref = safeStorageGet(window.localStorage, "vs_sidebar_collapsed") === "1";
    if (collapsedPref && window.innerWidth >= 1080) {
      document.body.classList.add("vs-sidebar-collapsed");
    }

    // Expose metadata globally for testing / portal helpers
    window.VAL_SITE_SHELL = {
      groups: SITE_GROUPS,
      flat: FLAT,
      current: current,
      root: ROOT,
      pageClass: pageClass
    };

    // 1. Reading progress bar
    var progressFill = el("span", { className: "vs-progress-fill", id: "vsProgressFill" });
    var progressBar = el("div", { className: "vs-progress", "aria-hidden": "true" }, [progressFill]);

    // 2. Backdrop for mobile drawer
    var backdrop = el("div", { className: "vs-backdrop", id: "vsBackdrop", "aria-hidden": "true" });

    // 3. Left Fixed Sidebar
    var brandMark = el("span", { className: "vs-brand-mark", "aria-hidden": "true" }, [
      el("i"), el("i"), el("i")
    ]);
    var brandLink = el("a", {
      className: "vs-brand-link",
      href: resolveHref("index.html"),
      title: "返回学习站首页"
    }, [
      brandMark,
      el("span", { className: "vs-brand-text" }, [
        el("span", { className: "vs-brand-title", text: "vLLM-Ascend 学习站" }),
        el("span", { className: "vs-brand-sub", text: "学习材料 · DSV4.1 全景 · 实战 PR" })
      ])
    ]);

    var collapseBtn = el("button", {
      type: "button",
      className: "vs-collapse-btn",
      id: "vsCollapseBtn",
      title: "收起目录栏",
      "aria-label": "收起目录栏",
      text: "«"
    });

    var brandBar = el("div", { className: "vs-brand-bar" }, [brandLink, collapseBtn]);

    // Search box
    var searchIco = el("span", {
      className: "vs-search-ico",
      "aria-hidden": "true",
      html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
    });
    var searchInput = el("input", {
      type: "search",
      className: "vs-search-input",
      id: "vsSearchInput",
      placeholder: "搜索 " + FLAT.length + " 篇 (DSV41 / MLA)",
      "aria-label": "搜索全站 " + FLAT.length + " 篇目录",
      autocomplete: "off"
    });
    var searchKbd = el("span", { className: "vs-search-kbd", id: "vsSearchKbd", text: "/" });
    var searchClear = el("button", {
      type: "button",
      className: "vs-search-clear",
      id: "vsSearchClear",
      "aria-label": "清除搜索",
      text: "×"
    });
    var searchStatus = el("div", { className: "vs-search-status", id: "vsSearchStatus" });
    var searchWrap = el("div", { className: "vs-search-wrap" }, [
      el("div", { className: "vs-search-box" }, [searchIco, searchInput, searchKbd, searchClear]),
      searchStatus
    ]);

    // Tree controls
    var foldAllBtn = el("button", {
      type: "button",
      id: "vsFoldAllBtn",
      text: "全部折叠"
    });
    var treeMeta = el("div", { className: "vs-tree-meta" }, [
      el("span", { text: "全站目录 · " + FLAT.length + " 篇" }),
      foldAllBtn
    ]);

    // 5 Collapsible Groups
    var treeNav = el("nav", {
      className: "vs-tree",
      id: "vsTree",
      "aria-label": "全站章节目录"
    });
    var groupNodes = [];
    var itemRecords = [];
    var currentLinkEl = null;

    for (var gIdx = 0; gIdx < SITE_GROUPS.length; gIdx++) {
      var grp = SITE_GROUPS[gIdx];
      var det = el("details", { className: "vs-group", "data-group": grp.id, open: "" });
      var sum = el("summary", { className: "vs-group-head" }, [
        el("span", { className: "vs-group-chevron", "aria-hidden": "true", text: "›" }),
        el("span", { className: "vs-group-name", text: grp.title }),
        el("span", { className: "vs-group-count", text: String(grp.items.length) })
      ]);
      var ul = el("ul", { className: "vs-list" });
      var liList = [];

      for (var mIdx = 0; mIdx < grp.items.length; mIdx++) {
        var it = grp.items[mIdx];
        var isCur = it.path === current.path;
        var a = el("a", {
          className: "vs-item" + (isCur ? " is-current" : ""),
          href: resolveHref(it.path),
          "data-path": it.path,
          title: it.code + " " + (it.fullTitle || it.title)
        }, [
          el("span", { className: "vs-code", text: it.code }),
          el("span", { className: "vs-label", text: it.title }),
          el("span", { className: "vs-kind vs-kind-" + it.kind, text: it.kindLabel })
        ]);
        if (isCur) {
          a.setAttribute("aria-current", "page");
          currentLinkEl = a;
        }
        var li = el("li", null, [a]);
        ul.appendChild(li);
        var hay = (it.code + " " + it.title + " " + (it.fullTitle || "") + " " + it.kindLabel + " " + grp.title + " " + it.tags + " " + it.path).toLowerCase();
        var rec = { li: li, a: a, hay: hay, groupDetails: det };
        liList.push(rec);
        itemRecords.push(rec);
      }

      det.appendChild(sum);
      det.appendChild(ul);
      treeNav.appendChild(det);
      groupNodes.push({ details: det, items: liList });
    }

    var emptyMsg = el("div", {
      className: "vs-empty-msg",
      id: "vsEmptyMsg",
      text: "未找到匹配章节。试试搜索：DSV41、Roofline、方法论、MLA、MoE、ACLGraph、PCP、23346"
    });
    treeNav.appendChild(emptyMsg);

    // Sidebar footer
    var sidebarFoot = el("div", { className: "vs-sidebar-foot" }, [
      el("span", { text: "离线版 · 0 CDN" }),
      el("div", { className: "vs-foot-links" }, [
        el("a", { href: resolveHref("index.html"), text: "首页" }),
        el("a", { href: resolveHref("dsv41/index.html"), text: "DSV4.1" }),
        el("a", { href: resolveHref("methodology/index.html"), text: "方法论" }),
        el("a", { href: resolveHref("prs/index.html"), text: "PR馆" })
      ])
    ]);

    var sidebar = el("aside", {
      className: "vs-sidebar",
      id: "vsSidebar",
      "aria-label": "全站学习目录"
    }, [brandBar, searchWrap, treeMeta, treeNav, sidebarFoot]);

    // 4. Unified Sticky Topbar
    var toggleBtn = el("button", {
      type: "button",
      className: "vs-toggle-btn",
      id: "vsToggleBtn",
      "aria-label": "切换目录侧栏",
      "aria-expanded": "true",
      html: '<span aria-hidden="true">☰</span><span>目录</span>'
    });

    var crumbChildren = [
      el("a", { href: resolveHref("index.html"), text: "首页" })
    ];
    if (current.path !== "index.html") {
      crumbChildren.push(
        el("span", { className: "vs-crumb-sep vs-crumb-sep-group", text: "/" }),
        el("span", { className: "vs-crumb-group", text: current.groupShort }),
        el("span", { className: "vs-crumb-sep", text: "/" }),
        el("span", { className: "vs-crumb-cur", text: current.code + " " + (current.fullTitle || current.title) })
      );
    } else {
      crumbChildren.push(
        el("span", { className: "vs-crumb-sep", text: "/" }),
        el("span", { className: "vs-crumb-cur", text: "全景学习地图" })
      );
    }
    var crumb = el("nav", { className: "vs-crumb", "aria-label": "面包屑导航" }, crumbChildren);

    var topbarRight = el("div", { className: "vs-topbar-right" });

    // Contextual actions for specific page types
    if (pageClass === "vs-page-home") {
      topbarRight.appendChild(el("a", {
        className: "vs-top-pill is-primary",
        href: "#book-toc",
        text: "全站学习地图 ↓"
      }));
    } else if (pageClass === "vs-page-wiki") {
      var nativeSrcLink = document.querySelector(".page-shell > .topbar .source-link");
      if (nativeSrcLink) {
        var srcHref = nativeSrcLink.getAttribute("href");
        var srcBtn = el("a", {
          className: "vs-top-pill",
          href: srcHref,
          target: nativeSrcLink.getAttribute("target") || "_blank",
          rel: "noopener",
          text: "本章文稿 ↗"
        });
        if (nativeSrcLink.hasAttribute("download")) srcBtn.setAttribute("download", "");
        topbarRight.appendChild(srcBtn);
      }
      var nativeSearchTrigger = document.querySelector("[data-search]");
      if (nativeSearchTrigger) {
        var wikiSearchBtn = el("button", {
          type: "button",
          className: "vs-top-pill",
          title: "在当前百科章内全文搜索 (Ctrl+K)",
          text: "章内搜"
        });
        wikiSearchBtn.addEventListener("click", function () {
          nativeSearchTrigger.click();
        });
        topbarRight.appendChild(wikiSearchBtn);
      }
    }

    // Compact Prev/Next arrows in topbar
    if (prevItem) {
      topbarRight.appendChild(el("a", {
        className: "vs-top-pill",
        href: resolveHref(prevItem.path),
        title: "上一篇：" + prevItem.code + " " + (prevItem.fullTitle || prevItem.title),
        html: '← <span class="vs-top-pill-text">上一篇</span>'
      }));
    }
    if (nextItem) {
      topbarRight.appendChild(el("a", {
        className: "vs-top-pill",
        href: resolveHref(nextItem.path),
        title: "下一篇：" + nextItem.code + " " + (nextItem.fullTitle || nextItem.title),
        html: '<span class="vs-top-pill-text">下一篇</span> →'
      }));
    }

    var topbar = el("header", { className: "vs-topbar", id: "vsTopbar" }, [
      el("div", { className: "vs-topbar-left" }, [toggleBtn, crumb]),
      topbarRight
    ]);

    // Insert shell elements at top of body
    var body = document.body;
    body.insertBefore(topbar, body.firstChild);
    body.insertBefore(sidebar, body.firstChild);
    body.insertBefore(backdrop, body.firstChild);
    body.insertBefore(progressBar, body.firstChild);

    // 5. Enhance right rail heading on pr-rail pages lacking .topic
    if (pageClass === "vs-page-pr-rail") {
      var railEl = document.querySelector(".layout > .rail");
      if (railEl && !railEl.querySelector(".topic")) {
        railEl.insertBefore(
          el("div", { className: "vs-rail-heading", text: "本页大纲" }),
          railEl.firstChild
        );
      }
    }

    // 6. Auto Right On-This-Page TOC for pages without native right TOC (home & pr)
    if (pageClass === "vs-page-home" || pageClass === "vs-page-pr") {
      buildAutoRightToc(pageClass);
    }

    // 7. Bottom Prev / Next Book Navigation on all pages
    insertPrevNext(pageClass, prevItem, nextItem);

    // 8. Wire interactions (search, drawer, collapse, fold-all, scroll progress)
    wireSidebarControls(
      toggleBtn, collapseBtn, backdrop, searchInput, searchKbd,
      searchClear, searchStatus, foldAllBtn, groupNodes, itemRecords, emptyMsg
    );
    wireProgressBar(progressFill);

    // Auto-scroll current chapter into view inside left sidebar
    if (currentLinkEl) {
      window.requestAnimationFrame(function () {
        try {
          currentLinkEl.scrollIntoView({ block: "center", behavior: "auto" });
        } catch (e) {}
      });
    }
  }

  function buildAutoRightToc(pageClass) {
    var container = document.querySelector("main.portal-shell") || document.querySelector("main.container") || document.querySelector("main");
    if (!container) return;

    var seen = {};
    var entries = [];

    // Collect h2 headings, plus explicit [data-toc-sub] subheadings (e.g. homepage map chapters)
    var nodes = container.querySelectorAll("h2, [data-toc-sub]");
    for (var i = 0; i < nodes.length; i++) {
      var h = nodes[i];
      if (h.closest(".vs-prevnext")) continue;
      var isSub = h.hasAttribute("data-toc-sub");
      var sec = h.closest("section[id], div[id]");
      var id = h.id || (sec && sec.id) || "";
      if (!id) {
        id = "vs-sec-" + (i + 1);
        h.id = id;
      }
      if (seen[id]) continue;
      seen[id] = true;
      var label = (h.getAttribute("data-toc-label") || h.textContent || "").replace(/\s+/g, " ").trim();
      if (!label) continue;
      if (label.length > 28) label = label.slice(0, 27) + "…";
      entries.push({ id: id, label: label, isSub: isSub, target: document.getElementById(id) || h });
    }

    if (entries.length < 2) return;

    // Wrap main container in non-overlapping CSS Grid frame
    var frame = el("div", { className: "vs-content-frame" });
    var mainSlot = el("div", { className: "vs-main-slot" });
    container.parentNode.insertBefore(frame, container);
    mainSlot.appendChild(container);
    frame.appendChild(mainSlot);

    var tocList = el("ul", { className: "vs-auto-toc-list" });
    var links = [];
    for (var ei = 0; ei < entries.length; ei++) {
      var link = el("a", {
        href: "#" + entries[ei].id,
        className: entries[ei].isSub ? "is-sub" : "",
        text: entries[ei].label
      });
      tocList.appendChild(el("li", null, [link]));
      links.push({ a: link, target: entries[ei].target });
    }

    var backTop = el("a", { className: "vs-auto-toc-top", href: "#vsTopbar", text: "↑ 回到顶部" });
    backTop.addEventListener("click", function (ev) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    var tocAside = el("aside", {
      className: "vs-auto-toc",
      "aria-label": "本页大纲"
    }, [
      el("div", { className: "vs-auto-toc-title", text: "本页大纲" }),
      tocList,
      backTop
    ]);
    frame.appendChild(tocAside);

    // Scroll-spy for auto right TOC
    var spyQueued = false;
    function updateTocSpy() {
      var activeIdx = 0;
      for (var k = 0; k < links.length; k++) {
        var rect = links[k].target.getBoundingClientRect();
        if (rect.top <= 130) activeIdx = k;
      }
      for (var m = 0; m < links.length; m++) {
        links[m].a.classList.toggle("is-active", m === activeIdx);
      }
      spyQueued = false;
    }
    window.addEventListener("scroll", function () {
      if (!spyQueued) {
        spyQueued = true;
        window.requestAnimationFrame(updateTocSpy);
      }
    }, { passive: true });
    updateTocSpy();
  }

  function insertPrevNext(pageClass, prevItem, nextItem) {
    var nav = el("nav", { className: "vs-prevnext", "aria-label": "上下篇翻页" });

    if (prevItem) {
      nav.appendChild(el("a", {
        className: "vs-pn-card is-prev",
        href: resolveHref(prevItem.path)
      }, [
        el("span", { className: "vs-pn-dir", text: "← 上一篇" }),
        el("span", { className: "vs-pn-title", text: prevItem.code + " " + (prevItem.fullTitle || prevItem.title) }),
        el("span", { className: "vs-pn-group", text: prevItem.groupTitle })
      ]));
    } else {
      nav.appendChild(el("div", { className: "vs-pn-card is-empty", "aria-hidden": "true" }));
    }

    if (nextItem) {
      nav.appendChild(el("a", {
        className: "vs-pn-card is-next",
        href: resolveHref(nextItem.path)
      }, [
        el("span", { className: "vs-pn-dir", text: "下一篇 →" }),
        el("span", { className: "vs-pn-title", text: nextItem.code + " " + (nextItem.fullTitle || nextItem.title) }),
        el("span", { className: "vs-pn-group", text: nextItem.groupTitle })
      ]));
    } else {
      nav.appendChild(el("div", { className: "vs-pn-card is-empty", "aria-hidden": "true" }));
    }

    var target = null;
    var beforeNode = null;
    if (pageClass === "vs-page-module") {
      target = document.querySelector(".val-main");
    } else if (pageClass === "vs-page-wiki") {
      target = document.querySelector(".page-shell > main");
      if (target) beforeNode = target.querySelector("footer");
    } else if (pageClass === "vs-page-pr-rail") {
      target = document.querySelector(".layout > main") || document.querySelector(".layout > :not(.rail)");
    } else {
      target = document.querySelector("main.portal-shell") || document.querySelector("main.container") || document.querySelector("main");
      if (target) beforeNode = target.querySelector("footer");
    }

    if (target) {
      if (beforeNode && beforeNode.parentNode === target) {
        target.insertBefore(nav, beforeNode);
      } else {
        target.appendChild(nav);
      }
    } else {
      document.body.appendChild(nav);
    }
  }

  function wireSidebarControls(
    toggleBtn, collapseBtn, backdrop, searchInput, searchKbd,
    searchClear, searchStatus, foldAllBtn, groupNodes, itemRecords, emptyMsg
  ) {
    function isMobile() {
      return window.innerWidth < 1080;
    }

    function closeDrawer() {
      document.body.classList.remove("vs-drawer-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    function toggleSidebar() {
      if (isMobile()) {
        var open = document.body.classList.toggle("vs-drawer-open");
        toggleBtn.setAttribute("aria-expanded", String(open));
      } else {
        var collapsed = document.body.classList.toggle("vs-sidebar-collapsed");
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        safeStorageSet(window.localStorage, "vs_sidebar_collapsed", collapsed ? "1" : "0");
      }
    }

    toggleBtn.addEventListener("click", toggleSidebar);
    collapseBtn.addEventListener("click", function () {
      if (isMobile()) {
        closeDrawer();
      } else {
        document.body.classList.add("vs-sidebar-collapsed");
        toggleBtn.setAttribute("aria-expanded", "false");
        safeStorageSet(window.localStorage, "vs_sidebar_collapsed", "1");
      }
    });
    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (document.body.classList.contains("vs-drawer-open")) closeDrawer();
        if (document.activeElement === searchInput && searchInput.value) {
          searchInput.value = "";
          applyFilter();
        }
      }
      // Slash shortcut focuses sidebar directory search when not typing in an input
      var tag = document.activeElement && document.activeElement.tagName;
      var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (ev.key === "/" && !typing && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        ev.preventDefault();
        if (isMobile()) {
          document.body.classList.add("vs-drawer-open");
        } else {
          document.body.classList.remove("vs-sidebar-collapsed");
        }
        searchInput.focus();
        searchInput.select();
      }
    });

    // Fold / Expand all groups
    var allExpanded = true;
    foldAllBtn.addEventListener("click", function () {
      allExpanded = !allExpanded;
      for (var i = 0; i < groupNodes.length; i++) {
        groupNodes[i].details.open = allExpanded;
      }
      foldAllBtn.textContent = allExpanded ? "全部折叠" : "全部展开";
    });

    // Live keyword filter across all items
    function applyFilter() {
      var raw = (searchInput.value || "").trim().toLowerCase();
      var tokens = raw ? raw.split(/\s+/).filter(Boolean) : [];
      var matchedCount = 0;

      searchClear.classList.toggle("is-visible", raw.length > 0);
      searchKbd.style.display = raw.length > 0 ? "none" : "";

      for (var g = 0; g < groupNodes.length; g++) {
        var gn = groupNodes[g];
        var gMatch = 0;
        for (var j = 0; j < gn.items.length; j++) {
          var rec = gn.items[j];
          var ok = true;
          for (var t = 0; t < tokens.length; t++) {
            if (rec.hay.indexOf(tokens[t]) === -1) {
              ok = false;
              break;
            }
          }
          rec.li.classList.toggle("is-hidden", !ok);
          if (ok) {
            gMatch++;
            matchedCount++;
          }
        }
        gn.details.classList.toggle("is-hidden", tokens.length > 0 && gMatch === 0);
        if (tokens.length > 0 && gMatch > 0) {
          gn.details.open = true;
        }
      }

      if (tokens.length > 0) {
        searchStatus.textContent = "匹配 " + matchedCount + " / " + FLAT.length + " 篇 · 按 Enter 直达首项";
        searchStatus.classList.add("is-visible");
        emptyMsg.classList.toggle("is-visible", matchedCount === 0);
      } else {
        searchStatus.classList.remove("is-visible");
        emptyMsg.classList.remove("is-visible");
      }
    }

    searchInput.addEventListener("input", applyFilter);
    searchClear.addEventListener("click", function () {
      searchInput.value = "";
      applyFilter();
      searchInput.focus();
    });
    searchInput.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        for (var i = 0; i < itemRecords.length; i++) {
          if (!itemRecords[i].li.classList.contains("is-hidden")) {
            ev.preventDefault();
            window.location.href = itemRecords[i].a.getAttribute("href");
            break;
          }
        }
      }
    });
  }

  function wireProgressBar(fillEl) {
    var queued = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      fillEl.style.width = pct.toFixed(1) + "%";
      queued = false;
    }
    window.addEventListener("scroll", function () {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
