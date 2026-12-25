# vLLM-Ascend 全景图解与实战学习站

> [!TIP]
> **在线阅读（GitHub Pages）**：[**https://zyz111222.github.io/vllm-ascend-learn/**](https://zyz111222.github.io/vllm-ascend-learn/)
>
> 核心入口：[学习总门户](https://zyz111222.github.io/vllm-ascend-learn/index.html) · [6 大核心模块](https://zyz111222.github.io/vllm-ascend-learn/modules/scheduling.html) · [DSV4.1 全景专题](https://zyz111222.github.io/vllm-ascend-learn/dsv41/index.html) · [新模型优化方法论](https://zyz111222.github.io/vllm-ascend-learn/methodology/index.html) · [PR 实战总馆](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html) · [14 章底层 Wiki](https://zyz111222.github.io/vllm-ascend-learn/wiki/index.html)

从一次推理请求的第一性原理学起，系统打通 vLLM-Ascend 的调度、图模式、并行、量化、Attention/MoE 算子与 KV 缓存；结合 **DeepSeek-V4.1 双轨专题**（社区全量 24 快照 / 87 组机制 / 9,521 提交台账 + Atlas 650E / DeepInfer 28 核实测与 Roofline 边界）、**新模型推理优化通用方法论** 与 **个人上游实战 PR**，形成 100% 离线可运行（`file://` 零依赖）的知识与工程作品集。

---

## 阅读方式（在线直达 / 离线秒开）

### 方式一：在线阅读（GitHub Pages，推荐）

直接打开 [**https://zyz111222.github.io/vllm-ascend-learn/**](https://zyz111222.github.io/vllm-ascend-learn/) 浏览全部图解、交互动图、版本对比器与任务规划工作台。

### 方式二：离线秒开（`file://` 零依赖）

无需安装 Node/Python、无需启动本地服务器、无需外网 CDN：

```bash
git clone https://github.com/zyz111222/vllm-ascend-learn.git
# 直接在资源管理器或浏览器中双击打开根目录 index.html 即可
```

- 入口首页：[在线阅读](https://zyz111222.github.io/vllm-ascend-learn/index.html) · [源码文件 (`index.html`)](index.html)
- 统一三栏阅读壳：全站 **39 篇**页面均配备**左侧六大分组目录树 + `/` 关键词秒搜 + 右侧本页大纲 + 底部上下篇翻页**。
- 100% 纯静态 HTML + 内联 SVG + 传统 IIFE JS（零 `type="module"`、零 `fetch()`、零外部字体/CDN），断网双击 `file://` 直接使用全部交互动图、快照对比器、8,436 条提交检索器与优化任务生成器。

---

## 六大板块与 39 篇全站导航

| 板块 | 篇数 | 核心主题 | 在线入口 | 本地路径 |
| --- | --- | --- | --- | --- |
| **00 总览导读** | 1 | 4 条角色起步 + 1 Token 6 步交互全景动图 + 39 篇唯一学习地图 | [总门户](https://zyz111222.github.io/vllm-ascend-learn/index.html) | [`index.html`](index.html) |
| **一、调度与执行引擎** | 6 | `NPUPlatform` 插件接管、MRv2 异步流水、KV 块表/布局、PD 分离、KV 池化、稀疏卸载 | [1.1 调度与执行](https://zyz111222.github.io/vllm-ascend-learn/modules/scheduling.html) | [`modules/scheduling.html`](modules/scheduling.html) · [`wiki/`](wiki/execution.html) |
| **二、核心特性与性能优化** | 9 | ACLGraph 录图回放、多流重叠与 DBO、6 维并行与 EPLB、投机解码、W8A8/MXFP 量化 + **41 篇上游特性指南** | [2.1 图与多流](https://zyz111222.github.io/vllm-ascend-learn/modules/features-graph-stream.html) · [2.9 特性指南](https://zyz111222.github.io/vllm-ascend-learn/guides/index.html) | [`modules/features-*.html`](modules/features-graph-stream.html) · [`guides/index.html`](guides/index.html) |
| **三、核心算子与底层融合** | 6 | FIA/MLA/DSA/GDN Attention、FusedMoE 四档通算（AllGather/AllToAll/MC2/MegaMoE）、Python→Triton→Ascend C 融合栈 + Wiki 14 章索引 | [3.1 Attention](https://zyz111222.github.io/vllm-ascend-learn/modules/operators-attention.html) · [3.6 Wiki 索引](https://zyz111222.github.io/vllm-ascend-learn/wiki/index.html) | [`modules/operators-*.html`](modules/operators-attention.html) · [`wiki/index.html`](wiki/index.html) |
| **四、DeepSeek-V4.1 全景专题** | 6 | **双轨全景**：社区全量（CED/CSA2 架构与 128K 请求走读、24 快照对比、87 组机制 & 9,521 提交台账、8,436 main 提交检索）+ **个人工程实测**（6 阶段调优、Atlas 650E v0.35.0rc 4 图实践、28 核 0.8× Roofline 与性能实验室） | [DSV4.1 专题全景](https://zyz111222.github.io/vllm-ascend-learn/dsv41/index.html) · [调优与 Roofline](https://zyz111222.github.io/vllm-ascend-learn/dsv41/tuning.html) | [`dsv41/index.html`](dsv41/index.html) · [`dsv41/tuning.html`](dsv41/tuning.html) |
| **五、新模型优化方法论** | 2 | 6 张矢量流程图讲透慢请求定位、七类优化分工、保守人日排期、KV 容量隔离与对抗审查；配套离线交互式分诊与 Markdown 任务生成器 | [方法论全景](https://zyz111222.github.io/vllm-ascend-learn/methodology/index.html) · [任务生成器](https://zyz111222.github.io/vllm-ascend-learn/methodology/planner.html) | [`methodology/index.html`](methodology/index.html) · [`methodology/planner.html`](methodology/planner.html) |
| **六、个人实战 PR 馆** | 9 | 5 篇源码级 PR 全景拆解（`#23346` / `#22872` / `#23855` / `#22716` / `#21892`）、历史合入履历（`#20570` / `#8375` / `#8318` / PaddleOCR-VL 系列）与 3 篇 HiSparse/PCP 深度专题 | [PR 实战总馆](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html) | [`prs/index.html`](prs/index.html) |

---

## DeepSeek-V4.1 双轨知识体系亮点

1. **轨道 A · 社区全量架构与演进审计**
   - [4.1 架构原理与源码精读](dsv41/architecture.html)：嵌入 3 张官方技术报告原图（整体架构、CSA2、分层索引器），梳理 40 层 CED（20E+20D）、4 层全局 KV（`L2/L8/L14/L20`）、`cut=20` Bounded Replay、Engram、DSpark 与 ViT，并完整逐段走读 `v0.35.0rc1` 128K 长前缀请求。
   - [4.2 版本对照](dsv41/versions.html)：24 个固定快照任意两版交互式文件 diff 与 `v0.27 → v0.35` 能力演进。
   - [4.3 87 组机制与审计台账](dsv41/mechanisms.html)：3 个 128K 案例、712 个 PR 归类为 87 组（含保护、反例与排除项）、9,521 条跨 21 端点去重提交与 334 个未合入提案的反证台账。
   - [4.4 上游提交检索](dsv41/changes.html)：离线检索 `main` 第一父链 8,436 条提交与跨团队 HiSparse 演进轨迹。
2. **轨道 B · 个人工程调优、Roofline 边界与上游 PR**
   - [4.5 调优实战与 Roofline](dsv41/tuning.html)：完整记录 6 阶段调优演进（2026-10 ~ 2026-12）；呈现 Atlas 650E `v0.35.0rc` 4 张 300-DPI 高清架构与实测图（Pure-D **5,237 / 5,078 tok/s/卡**、1P1D 128K 90% reuse **12.50 QPS / TPOT 8.1 ms**）；建立 DeepInfer 28 核极致对齐（32.7–33.1 ms）与 EP64→EP8 算术强度相变（826 → 120 F/B）的 0.8× 物理边界，并保留完整交互式性能与反例实验室。
   - 配套 5 篇个人核心 PR 全景拆解与 3 篇 HiSparse / PCP 深度专题（见 [PR 实战总馆](prs/index.html)）。

---

## 目录结构树

```text
.
├── index.html                           # 全站学习总门户（4 角色起步 + 6 步 Token 动图 + 39 篇六大板块学习地图）
├── README.md                            # 仓库架构说明、全景索引与离线维护脚本指南
├── shared/                              # 公共离线样式、三栏导航壳与交互引擎（纯 IIFE，零外部依赖）
│   ├── theme.css                        # 轻工程视觉系统与响应式样式
│   ├── site-shell.css                   # 全站 39 页三栏阅读壳样式（左侧目录树 / 顶栏 / 右侧大纲 / 上下篇翻页）
│   ├── site-shell.js                    # 全站 39 页目录单一真相源、关键词搜索、面包屑与自动翻页引擎
│   ├── player.js                        # VAL.createStepper / VAL.createSwitcher 交互动图引擎
│   ├── atlas.css                        # 专题、架构图框、时间轴、方法论与交互实验统一样式
│   ├── atlas.js                         # 特性地图、版本快照 diff、重放演示、实验室计算与 8,436 提交检索逻辑
│   └── dsv41-playbook.js                # 87 组机制筛选、9,521 提交审计台账与症状分诊/任务单生成器
├── data/                                # 离线静态数据集（由 scripts/*.py 生成）
│   ├── auditRows.js                     # 9,521 条跨 21 端点提交审计索引
│   ├── historyRows.js                   # 8,436 条上游 main 第一父链提交记录
│   ├── versions.js                      # 24 个固定版本快照元数据与文件列表
│   ├── mechanisms.js                    # 87 组 DSV4.1 优化与保护机制数据
│   └── proposals.js                     # 334 个未合入开放/关闭 PR 线索快照
├── scripts/                             # 离线索引重建、审计不变量与全站质量门禁脚本（Python 3.10+）
│   ├── refresh.py                       # 重建 data/versions.js 与 data/historyRows.js 并校验 41 篇特性指南
│   ├── audit.py                         # 重建 data/auditRows.js（21 个固定版本端点并集审计）
│   ├── proposals.py                     # 刷新 data/proposals.js（需 gh CLI 联网）
│   ├── check_audit.py                   # 离线校验 87 组机制、712 PR、9,521 提交与回移/撤回不变量
│   └── verify_site.py                   # 全站质检：39 页导航闭环、本地断链/图片、离线约束、41 指南与脱敏门禁
├── assets/dsv41/                        # DSV4.1 官方架构图 (3 PNG) 与脱敏 650E 调优高清图 (4 PNG)
├── guides/
│   └── index.html                       # 2.9 全景特性地图（上游 41 篇官方特性指南分类导航）
├── dsv41/                               # 第四板块：DeepSeek-V4.1 全景专题（6 篇）
│   ├── index.html                       # 4.0 DSV4.1 双轨知识全景首页
│   ├── architecture.html                # 4.1 架构原理、Ascend 实现（3 官方图）与 128K 长前缀 6 段请求精读
│   ├── versions.html                    # 4.2 24 个版本快照交互对比与 v0.27→v0.35 演进
│   ├── mechanisms.html                  # 4.3 87 组机制手册、3 案例与 9,521 提交 / 334 提案审计台账
│   ├── changes.html                     # 4.4 上游 main 8,436 条提交检索与 HiSparse 演进
│   └── tuning.html                      # 4.5 六阶段调优、Atlas 650E 实践（4 图）、28 核 Roofline 与性能实验室
├── methodology/                         # 第五板块：新模型推理优化通用方法论（2 篇 + 6 SVG）
│   ├── index.html                       # 5.1 通用方法论全景（内嵌 6 张矢量流程图与首轮工作单）
│   ├── planner.html                     # 5.2 症状分诊、保守人日排期与 Markdown 任务单生成器
│   └── images/                          # 00-新模型推理优化总览.svg .. 05-KV容量验证.svg
├── modules/                             # 第一至三板块核心精讲（6 篇，原路径不变）
│   ├── scheduling.html                  # 1.1 调度、插件接入、MRv2 与 KV 全局图解
│   ├── features-graph-stream.html       # 2.1 ACLGraph 图模式、编译融合与多流重叠
│   ├── features-parallel-quant.html     # 2.4 6 维并行、EPLB、投机解码与量化
│   ├── operators-attention.html         # 3.1 Attention 算子全家桶
│   ├── operators-moe.html               # 3.2 FusedMoE 与跨卡通算融合
│   └── operators-fusion.html            # 3.5 三层算子栈与片上 UB 融合
├── wiki/                                # 底层 14 章交互百科（原路径不变，迁移自 inference-wiki）
│   ├── index.html                       # 3.6 Wiki 14 章总览索引（混部调度实验室 + PD 交接播放器）
│   ├── execution.html                   # 1.2 从一轮调度到一次前向
│   ├── kv-cache-layouts.html            # 1.3 KV Cache 块表与显存布局
│   ├── pd-disaggregation.html           # 1.4 PD 分离系统
│   ├── kv-pooling.html                  # 1.5 KV 池化与多级缓存
│   ├── sparse-offload.html              # 1.6 稀疏卸载与冷热页调度
│   ├── graph-mode.html                  # 2.2 图模式：捕获、回放与异步执行
│   ├── dbo.html                         # 2.3 微批次流水（DBO）
│   ├── context-parallel.html            # 2.5 上下文并行：TP / SP / PCP / DCP
│   ├── load-balancing.html              # 2.6 负载均衡：DPLB 与 EPLB
│   ├── speculation.html                 # 2.7 投机解码：MTP / Eagle / DSpark
│   ├── quantization.html                # 2.8 量化推理：W8A8 / MXFP / KV 量化
│   ├── ep-communication.html            # 3.3 EP 通信与计算重叠
│   └── model-layers.html                # 3.4 模型的一层：Attention、FFN 与 MoE
└── prs/                                 # 第六板块：个人实战 PR 拆解馆（原路径不变 + 历史履历）
    ├── index.html                       # 6.0 PR 实战总馆（按优化域筛选 + 历史合入履历 + 知识点映射）
    ├── pr-23346/index.html              # PR #23346：A5 小批 Eager 多流动态门控 & DSA Indexer 修复
    ├── pr-22872/index.html              # PR #22872：W4A8MXFP / PCP=4 Prefill 端到端优化
    ├── pr-23855/index.html              # PR #23855：DeepSeek-V4.1 HiSparse 独立适配 & 动态 SWA 打包
    ├── pr-22716/index.html              # PR #22716：16-Row 子页 PA_BSND & Staged Prefill / PCP Padding 修复
    ├── pr-21892/index.html              # PR #21892：PCP × HiSparse 首个合入 PR 14 图全景设计
    └── topics/
        ├── hisparse.html                # 专题 A：HiSparse 总览与详细机制（13 章 · 9 图）
        ├── pcp.html                     # 专题 B：PCP 原生设计（8 章 · 1 图）
        └── hisparse-pcp.html            # 专题 C：HiSparse + PCP 组合设计（7 章 · 4 图）
```

---

## 个人上游 PR 实战与历史合入索引

| 编号 / 类型 | 状态与时间 | 核心设计思路与实测收益 | 在线网页 | 本地文件 |
| --- | --- | --- | --- | --- |
| **PR #23346** | 已拆解 | `HardwareProfile` 硬件隔离阈值、8 级 DP-safe 多流短路门控与 `aclgraph_capture_scope()`；稳态 QPS **+4.47%**、Replay 尾段 **-18.1%**、Device Idle **-28.2%** | [PR #23346 全景拆解](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-23346/index.html) | [`prs/pr-23346/index.html`](prs/pr-23346/index.html) |
| **PR #22872** | 已拆解 | 异步提前发起 O-Proj AllGather（阻塞 130/301 → 0/301）、零拷贝直通（省 ~320 MiB）、原生 dtype AG + 本地预路由扩展至 `W4A8MXFP`；20K Prefill **-9.24%**、131K **-8.50%** | [PR #22872 全景拆解](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-22872/index.html) | [`prs/pr-22872/index.html`](prs/pr-22872/index.html) |
| **PR #23855** | Open | 零 Core Monkey-Patch 适配 DeepSeek-V4.1 HiSparse + Ring 单层拆分 + BLHNC 动态 SWA 打包；8×A5 262K 并发翻倍（**3.29x → 6.69x**）、TTFT **-43.0%**、out_tps **+18.8%** | [PR #23855 设计走读](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-23855/index.html) | [`prs/pr-23855/index.html`](prs/pr-23855/index.html) |
| **PR #22716** | Merged 2026-12-02 | `MultipleOf(16)` 子页对齐与 `gcd(576, 128)=64` 零拷贝重解释 + 统一 C8/BF16 Staged `PA_BSND`；挽回 **+11.1%** GPU Blocks、并发 **9.52x** | [PR #22716 代码走读](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-22716/index.html) | [`prs/pr-22716/index.html`](prs/pr-22716/index.html) |
| **PR #21892** | Merged 2026-11-20 | 14 张源码级架构图、12 章节完整覆盖 PCP × HiSparse 支持门禁、双行布局、跨 rank 通信与 Graph/MTP/PD 边界 | [PR #21892 14 图全景](https://zyz111222.github.io/vllm-ascend-learn/prs/pr-21892/index.html) | [`prs/pr-21892/index.html`](prs/pr-21892/index.html) |
| **PR #20570** | Merged 2026-11-05 | `[BugFix][SpecDecode] Allow disabled drafts to inherit EPLB collection phase`（`9598fe878`） | [PR 总馆履历](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html#history-prs) | [`prs/index.html`](prs/index.html#history-prs) |
| **PR #8375 / #8318** | Merged 2026-04-20 | Conv3d → linear 算子性能优化（`#8318`）与 `forward_native` 实现及 UT 补齐（`#8375`） | [PR 总馆履历](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html#history-prs) | [`prs/index.html`](prs/index.html#history-prs) |
| **PaddleOCR-VL / 310P 系列** | Merged 2026-01 ~ 07 | `#5556` · `#6837` · `#10840` · `#11136` · `#12074` · `#12271` · `#12615` · `#12629` 文档与部署教程 | [PR 总馆履历](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html#history-prs) | [`prs/index.html`](prs/index.html#history-prs) |
| **HiSparse / PCP 专题 A–C** | 3 篇深度笔记 | HiSparse 本体（13 章 9 图）、PCP 原生设计（8 章 1 图）、HiSparse + PCP 融合（7 章 4 图） | [PR 总馆专题区](https://zyz111222.github.io/vllm-ascend-learn/prs/index.html#topics) | [`prs/topics/hisparse.html`](prs/topics/hisparse.html) |

---

## 数据重建与全站自动化校验

DSV4.1 审计快照更新至 2026-12-24 的 `f6965d01`，特性指南保留 `b2a5e624`，基础模块核验自 `5f81808e1`。从仓库根目录运行以下命令校验或重建静态数据（需 Python 3.10+）：

```bash
# 1. 全站离线质检（无需上游仓库）：校验 87 组机制 / 9,521 提交不变量 + 39 页断链 / 离线约束 / 脱敏门禁
python -X utf8 scripts/check_audit.py
python -X utf8 scripts/verify_site.py

# 2. 按上游 vllm-ascend 本地克隆重建 data/ 静态索引
python -X utf8 scripts/refresh.py /path/to/vllm-ascend
python -X utf8 scripts/audit.py /path/to/vllm-ascend
python -X utf8 scripts/proposals.py
```

- `scripts/refresh.py` 的固定快照集合见其 `REFS` 常量；更新快照时请同步核查 `guides/index.html` 的 41 项 `data-guide` 覆盖与源码锚点。
- `scripts/proposals.py` 通过 GitHub CLI (`gh`) 查询当下未合入 PR，结果随时间变化。
- 脚本仅更新原始索引与自动化断言，不自动改写人工分析与研究结论。

---

## 源码版本基准与致谢

- **主干源码锚点**：6 大第一性原理模块（`modules/*.html`）均核验自 [`vllm-project/vllm-ascend`](https://github.com/vllm-project/vllm-ascend) `origin/main`（`5f81808e1`）；尚未合入主干或属于个人实战 PR 的特性均单独标注 PR 编号。
- **底层交互百科致谢**：`wiki/` 目录下的 14 章交互文档与 10 个底层模拟器迁移自开源项目 [`Tflowers-0129/inference-wiki`](https://github.com/Tflowers-0129/inference-wiki)（`799edfc`），已完成本地资产补齐、离线 `file://` 断链修复及全站三栏目录集成。
- **个人实战归档**：`prs/` 目录整合自个人实战拆解仓库 `zyz111222/pr` 与 `zyz111222/hisparse-design-notes`，DSV4.1 调优实战数据与架构图均已按公开脱敏标准核验。
