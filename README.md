# vLLM-Ascend 全景图解与实战学习站

> [!TIP]
> **在线阅读（GitHub Pages）**：[**https://zyz111222.github.io/vllm-ascend-learn/**](https://zyz111222.github.io/vllm-ascend-learn/)
>
> 无需克隆或配置，点击直达全站 30 篇交互页面：[学习总门户](https://zyz111222.github.io/vllm-ascend-learn/index.html) · [6 大核心模块](https://zyz111222.github.io/vllm-ascend-learn/modules/scheduling.html) · [PR 实战总馆](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html) · [14 章底层 Wiki](https://zyz111222.github.io/vllm-ascend-learn/wiki/index.html)

**一句话定位**：一套零外部依赖、零构建、基于 `origin/main` 源码实证的 vLLM-Ascend 个人深度学习仓库——串起「调度与执行 → 图/多流/并行/量化特性 → Attention/FusedMoE/三层融合算子 → 个人实战 PR 拆解 → 14 章底层交互百科」。

## 阅读方式（在线直达 / 离线秒开）

### 方式一：在线阅读（GitHub Pages，推荐）

直接打开 [**https://zyz111222.github.io/vllm-ascend-learn/**](https://zyz111222.github.io/vllm-ascend-learn/)，即可在浏览器中即时体验全站 30 篇图解、动画播放器与 10 个底层交互模拟器。

### 方式二：离线秒开（`file://` 零依赖）

无需安装 Node/Python、无需启动本地服务器、无需外网 CDN：

```bash
git clone https://github.com/zyz111222/vllm-ascend-learn.git
# 直接在资源管理器或浏览器中双击打开根目录 index.html 即可
```

- 入口首页：[在线阅读](https://zyz111222.github.io/vllm-ascend-learn/index.html) · [源码文件 (`index.html`)](index.html)
- 统一三栏阅读壳：全站 30 篇页面均配备**左侧单行清爽 30 页目录树 + `/` 关键词秒搜 + 右侧本页大纲 + 底部上下篇翻页**；6 大核心模块顶部附「30 秒看懂这一章」直觉卡，源码锚点收拢于原生零 JS 折叠抽屉中按需展开。
- 100% 纯静态 HTML + 内联 SVG + 传统 IIFE JS（零 `type="module"`、零 `fetch()`、零外部字体/CDN），断网双击 `file://` 直接畅读全部交互动图与模拟器。

---

## 目录结构树

```text
.
├── index.html                           # 全站学习总门户（3 条角色起步 + 6 步 Token 动图 + 唯一 30 页学习地图）
├── README.md                            # 仓库说明与全景索引
├── shared/                              # 公共离线样式、三栏导航壳与交互播放引擎
│   ├── theme.css                        # 统一轻工程视觉系统与响应式样式
│   ├── site-shell.css                   # 全站 30 页三栏阅读壳样式（左侧目录树 / 顶栏 / 右侧大纲 / 上下篇翻页）
│   ├── site-shell.js                    # 全站 30 页目录单一真相源、关键词过滤、面包屑与自动翻页引擎
│   └── player.js                        # VAL.createStepper / VAL.createSwitcher 零依赖动画引擎
├── modules/                             # 第一性原理 6 大核心模块（含源码锚点与可交互数据流动画）
│   ├── scheduling.html                  # 模块 1：调度、插件接入与执行全链路
│   ├── features-graph-stream.html       # 模块 2A：图模式 ACLGraph、编译融合与多流重叠
│   ├── features-parallel-quant.html     # 模块 2B：并行切分、投机解码、量化与生态特性
│   ├── operators-attention.html         # 模块 3A：Attention 算子全家桶
│   ├── operators-moe.html               # 模块 3B：FusedMoE 与跨卡通算融合
│   └── operators-fusion.html            # 模块 3C：三层算子栈与片上 UB 融合
├── prs/                                 # 个人实战 PR 拆解馆（5 篇真实 PR + 3 篇 HiSparse/PCP 深度专题）
│   ├── index.html                       # PR 实战总馆（按优化域筛选 + 知识点双向映射表）
│   ├── pr-23346/index.html              # PR #23346：A5 Eager 多流动态门控 & DSA Indexer 修复
│   ├── pr-22872/index.html              # PR #22872：W4A8MXFP / PCP=4 Prefill 端到端优化
│   ├── pr-23855/index.html              # PR #23855：DeepSeek-V4.1 HiSparse 独立适配 & 动态 SWA 打包
│   ├── pr-22716/index.html              # PR #22716：16-Row 子页 PA_BSND & Staged Prefill / PCP Padding 修复
│   ├── pr-21892/index.html              # PR #21892：PCP × HiSparse 首个合入 PR 14 图全景设计
│   └── topics/
│       ├── hisparse.html                # 专题 01：HiSparse 总览与详细机制（13 章 · 9 图）
│       ├── pcp.html                     # 专题 02：PCP 原生设计（8 章 · 1 图）
│       └── hisparse-pcp.html            # 专题 03：HiSparse + PCP 组合设计（7 章 · 4 图）
└── wiki/                                # 底层 14 章交互百科（迁移自 Tflowers-0129/inference-wiki）
    ├── index.html                       # 01 调度、PD 与 KV 总览（混部调度实验室 + PD 交接播放器）
    ├── execution.html                   # 02 从一轮调度到一次前向（ModelRunnerV2 执行与 Metadata）
    ├── model-layers.html                # 03 模型的一层：Attention、FFN 与 MoE
    ├── speculation.html                 # 04 投机解码：调度、元数据与流式时延
    ├── graph-mode.html                  # 05 图模式：捕获、回放与异步执行
    ├── load-balancing.html              # 06 负载均衡：DPLB 与 EPLB
    ├── ep-communication.html            # 07 EP 通信与计算重叠：算子选择与融合执行
    ├── context-parallel.html            # 08 上下文并行：KV 分片与 Attention 归并
    ├── pd-disaggregation.html           # 09 PD 分离系统：请求交接与 KV 生命周期
    ├── kv-cache-layouts.html            # 10 KV 缓存布局与递归状态
    ├── sparse-offload.html              # 11 稀疏 KV：Decode Offload 与 HiSparse
    ├── kv-pooling.html                  # 12 KV 池化：单机混部与跨机 PD
    ├── quantization.html                # 13 量化推理：位宽、尺度与算子执行
    └── dbo.html                         # 14 微批次流水（DBO）：两批 MoE 工作怎样重叠
```

---

## 四大知识支柱索引表

| 支柱 | 名称 | 核心主题 | 交互动图亮点 | 在线网页 | 本地文件 |
| --- | --- | --- | --- | --- | --- |
| **支柱 1** | 调度与执行引擎 | `NPUPlatform` 插件接管、`HardwareProfile` 硬件契约、V1/Ascend 定制 Scheduler、MRv2、`set_ascend_forward_context`、四态 KV 生命周期 | 7 步请求全链路双场景演播 + 4 种 KV 架构一键切换 | [模块 1 · 调度与执行](https://zyz111222.github.io/vllm-ascend-learn/modules/scheduling.html) | [`modules/scheduling.html`](modules/scheduling.html) |
| **支柱 2A** | 图模式与多流重叠 | ACLGraph（NONE / PIECEWISE / FULL / FULL_DECODE_ONLY）、Breakable & Updatable、FX 融合 Pass、Static Kernel、XLite、双流 Overlap & DBO | 4 档图模式 CPU/NPU 气泡对比 + 3 场景双流模拟器 | [模块 2A · 图与多流](https://zyz111222.github.io/vllm-ascend-learn/modules/features-graph-stream.html) | [`modules/features-graph-stream.html`](modules/features-graph-stream.html) |
| **支柱 2B** | 并行、投机、量化与生态 | TP/DP/EP/SP/PCP/DCP + EPLB、MTP/Eagle/DSpark/DFlash 投机解码、W8A8/W4A8MXFP/KV 量化、LoRA/Engram/310P | 5 维并行实时切片器 + 投机解码 & W4A8MXFP 双播放器 | [模块 2B · 并行·投机·量化](https://zyz111222.github.io/vllm-ascend-learn/modules/features-parallel-quant.html) | [`modules/features-parallel-quant.html`](modules/features-parallel-quant.html) |
| **支柱 3A** | Attention 算子族 | FIA / FA3 稠密分页、MLA 权重吸收、DSA/SFA/HiSparse 16-row `PA_BSND` 稀疏选页、GDN 线性循环注意力 | 4 大 Attention KV 显存对照 + MLA+DSA 6 步数据流播 | [模块 3A · Attention](https://zyz111222.github.io/vllm-ascend-learn/modules/operators-attention.html) | [`modules/operators-attention.html`](modules/operators-attention.html) |
| **支柱 3B** | FusedMoE 通算族 | Router、TokenDispatcher、AllGather / AllToAll / MC2 / MegaMoE（`enable_fused_mc2=0/1/2/3`）、SharedExperts 重叠 | 4 种 MoE 跨卡通算形态与融合流水交互拆解 | [模块 3B · FusedMoE](https://zyz111222.github.io/vllm-ascend-learn/modules/operators-moe.html) | [`modules/operators-moe.html`](modules/operators-moe.html) |
| **支柱 3C** | 三层融合算子栈 | Python 调度 → Triton-Ascend（143 个 `.py`）→ Ascend C/ACLNN（1558 文件），5 大高频融合算子与 HBM/UB 片上访存剖析 | 三层算子栈数据流与片上 UB 融合访存对照 | [模块 3C · 融合算子栈](https://zyz111222.github.io/vllm-ascend-learn/modules/operators-fusion.html) | [`modules/operators-fusion.html`](modules/operators-fusion.html) |
| **支柱 4** | 实战 PR 馆 & 底层 Wiki | 5 篇真实 PR 源码 Diff 拆解 + 3 篇 HiSparse/PCP 专题 + 14 章底层交互百科 | 优化域筛选、双向知识映射 + 10 个底层交互模拟器 | [PR 实战馆](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html) · [Wiki 14 章](https://zyz111222.github.io/vllm-ascend-learn/wiki/index.html) | [`prs/index.html`](prs/index.html) · [`wiki/index.html`](wiki/index.html) |

---

## 个人实战 PR 与专题索引表

| 编号 / 类型 | 解决的核心问题 | 核心设计思路与实测收益 | 在线网页 | 本地文件 |
| --- | --- | --- | --- | --- |
| **PR #23346** | A5 小批量纯 Eager（如 DeepSeek-V4.1 replay 尾段）多流切流反噬，及 `AscendDSAV41Impl` Indexer 忽略开关缺陷 | 引入 `HardwareProfile` 硬件阈值、8 级 DP-safe 短路门控与三处 `aclgraph_capture_scope()`；稳态 QPS **+4.47%**、Replay 尾段 **-18.1%**、Device Idle **-28.2%** | [PR #23346 全景拆解](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-23346/index.html) | [`prs/pr-23346/index.html`](prs/pr-23346/index.html) |
| **PR #22872** | Atlas A5 长序列 Prefill（W4A8MXFP / PCP=4）O-Proj 权重通信阻塞、缓冲区冗余清零与 MXFP 路由受限 | 异步提前发起 O-Proj AllGather（阻塞 130/301 → 0/301）、零拷贝直通（省 ~320 MiB）、原生 dtype AG + 本地预路由扩展至 `W4A8MXFP`；20K Prefill **-9.24%**、131K **-8.50%** | [PR #22872 全景拆解](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-22872/index.html) | [`prs/pr-22872/index.html`](prs/pr-22872/index.html) |
| **PR #23855** | 锁定 vLLM Core 下 DeepSeek-V4.1 HiSparse 独立适配及混合注意力（HMA）引起的 KV 块膨胀 | 零 Core Monkey-Patch 适配 + Ring 单层拆分 + BLHNC 对齐动态 SWA 打包；8×A5 262K 并发翻倍（**3.29x → 6.69x**）、TTFT **-43.0%**、out_tps **+18.8%** | [PR #23855 设计走读](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-23855/index.html) | [`prs/pr-23855/index.html`](prs/pr-23855/index.html) |
| **PR #22716** | 128-row 整页 KV Block 浪费，以及混批与 PCP padding 边界、C8/BF16 Staged Prefill 不统一问题 | `MultipleOf(16)` 子页对齐与 `gcd(576, 128) = 64` 零拷贝重解释 + 统一 C8/BF16 Staged `PA_BSND`；挽回 **+11.1%** GPU Blocks、并发 **9.52x** | [PR #22716 代码走读](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-22716/index.html) | [`prs/pr-22716/index.html`](prs/pr-22716/index.html) |
| **PR #21892** | Prefill PCP + Replicated Decode 联合 HiSparse 的跨模块协同初始化、双行布局与 KV 通信契约 | 14 张源码级架构图、12 章节完整覆盖支持门禁、局部 query vs 全局控制面双行布局、跨 rank 通信与 Graph/MTP/PD 边界 | [PR #21892 14 图全景](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-21892/index.html) | [`prs/pr-21892/index.html`](prs/pr-21892/index.html) |
| **专题 01** | 系统建立 HiSparse 稀疏 KV 卸载与换入换出全局因果链 | 13 章 · 9 图：GPU/Host/Indexer/Staging 四类缓存、调度、异步换入换出与 PD 交付 | [HiSparse 总览与机制](https://zyz111222.github.io/vllm-ascend-learn/prs/topics/hisparse.html) | [`prs/topics/hisparse.html`](prs/topics/hisparse.html) |
| **专题 02** | 剥离 HiSparse 干扰，厘清 PCP 原生切分与通信职责 | 8 章 · 1 图：头尾负载均衡切分、Decode 分工、KV 跨 rank 交换与 hidden 恢复 | [PCP 原生设计](https://zyz111222.github.io/vllm-ascend-learn/prs/topics/pcp.html) | [`prs/topics/pcp.html`](prs/topics/pcp.html) |
| **专题 03** | 理清 HiSparse 与 PCP 叠加后的控制面/数据面契约边界 | 7 章 · 4 图：全局控制面承接 PCP 局部 query 与 gathered KV，含 Graph/MTP/PD 边界 | [HiSparse + PCP 组合设计](https://zyz111222.github.io/vllm-ascend-learn/prs/topics/hisparse-pcp.html) | [`prs/topics/hisparse-pcp.html`](prs/topics/hisparse-pcp.html) |

---

## 底层 14 章交互百科索引表（Wiki）

| 章节 | 主题 | 在线网页 | 本地文件 |
| --- | --- | --- | --- |
| **01** | 调度、PD 与 KV 总览（混部调度实验室 + PD 交接播放器） | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/index.html) | [`wiki/index.html`](wiki/index.html) |
| **02** | 从一轮调度到一次前向（ModelRunnerV2 执行与 Metadata） | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/execution.html) | [`wiki/execution.html`](wiki/execution.html) |
| **03** | 模型的一层：Attention、FFN 与 MoE | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/model-layers.html) | [`wiki/model-layers.html`](wiki/model-layers.html) |
| **04** | 投机解码：调度、元数据与流式时延 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/speculation.html) | [`wiki/speculation.html`](wiki/speculation.html) |
| **05** | 图模式：捕获、回放与异步执行 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/graph-mode.html) | [`wiki/graph-mode.html`](wiki/graph-mode.html) |
| **06** | 负载均衡：DPLB 与 EPLB | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/load-balancing.html) | [`wiki/load-balancing.html`](wiki/load-balancing.html) |
| **07** | EP 通信与计算重叠：算子选择与融合执行 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/ep-communication.html) | [`wiki/ep-communication.html`](wiki/ep-communication.html) |
| **08** | 上下文并行：KV 分片与 Attention 归并 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/context-parallel.html) | [`wiki/context-parallel.html`](wiki/context-parallel.html) |
| **09** | PD 分离系统：请求交接与 KV 生命周期 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/pd-disaggregation.html) | [`wiki/pd-disaggregation.html`](wiki/pd-disaggregation.html) |
| **10** | KV 缓存布局与递归状态 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/kv-cache-layouts.html) | [`wiki/kv-cache-layouts.html`](wiki/kv-cache-layouts.html) |
| **11** | 稀疏 KV：Decode Offload 与 HiSparse | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/sparse-offload.html) | [`wiki/sparse-offload.html`](wiki/sparse-offload.html) |
| **12** | KV 池化：单机混部与跨机 PD | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/kv-pooling.html) | [`wiki/kv-pooling.html`](wiki/kv-pooling.html) |
| **13** | 量化推理：位宽、尺度与算子执行 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/quantization.html) | [`wiki/quantization.html`](wiki/quantization.html) |
| **14** | 微批次流水（DBO）：两批 MoE 工作怎样重叠 | [在线阅读](https://zyz111222.github.io/vllm-ascend-learn/wiki/dbo.html) | [`wiki/dbo.html`](wiki/dbo.html) |

---

## 源码版本基准与致谢

- **主干源码锚点**：6 大第一性原理模块（`modules/*.html`）中的所有路径、类名与实现机制均核验自 [`vllm-project/vllm-ascend`](https://github.com/vllm-project/vllm-ascend) `origin/main`（commit `5f81808e1`）；尚未合入主干或属于个人实战 PR 的特性均已单独标明 PR 号，不与主干实现混为一谈。
- **底层交互百科致谢**：`wiki/` 目录下的 14 章交互文档与 10 个底层模拟器迁移自开源项目 [`Tflowers-0129/inference-wiki`](https://github.com/Tflowers-0129/inference-wiki)（commit `799edfc`），本仓库已完成本地 Markdown 资产补齐、离线 `file://` 全链路断链修复以及与总学习门户的双向导航集成。
- **个人实战归档**：`prs/` 目录整合自个人实战拆解仓库 `zyz111222/pr`（`5493066`）与 `zyz111222/hisparse-design-notes`（`54f053b`）。
