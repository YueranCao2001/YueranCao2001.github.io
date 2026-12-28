import {cloudViewer} from './particles.js?v=prism-49';
const flowLabels={
  "workspace": [
    "模拟断线与任务接管",
    "Simulate a disconnect and handoff"
  ],
  "generation": [
    "验证建模工具调用",
    "Verify CAD tool calls"
  ],
  "retrieval": [
    "核对回答与引用",
    "Trace an answer to its source"
  ],
  "vision": [
    "比较检索排名",
    "Compare retrieval rankings"
  ],
  "efficiency": [
    "对比压缩前后的性能",
    "Compare size and latency"
  ],
  "alignment": [
    "还原预测时可用的数据",
    "Reconstruct forecast inputs"
  ],
  "forecast": [
    "比较不同预测步长",
    "Compare forecast horizons"
  ],
  "decisions": [
    "调整风险上限，比较方案",
    "Test a risk limit"
  ],
  "assembly": [
    "检查装配公差",
    "Test a tolerance range"
  ],
  "graphics": [
    "检查设备拆装空间",
    "Inspect removal clearance"
  ],
  "systems": [
    "追踪批记录更正流程",
    "Trace a batch record correction"
  ],
  "integration": [
    "回放指令与设备响应",
    "Replay the response trace"
  ],
  "transfer": [
    "模拟传输中断与恢复",
    "Resume a transfer"
  ],
  "deployment": [
    "演练一次离线升级",
    "Walk through an offline upgrade"
  ],
  "immersive": [
    "检查抓取与合成",
    "Test grabbing and crafting"
  ]
};
export const stories=[
 [
  "workspace",
  [
   "工程设计大模型工作台",
   "LLM workspace for engineering design"
  ],
  [
   "设计平台",
   "Workspace"
  ],
  [
   "在同一项目中评审设计要求、比较方案，追溯模型、计算书与图纸之间的关系。",
   "Review requirements, compare designs and trace each revision across models, calculations and drawings."
  ],
  [
   "我负责工程设计大模型工作台的架构与全栈开发，覆盖浏览器、桌面客户端和本地部署。工程师可以查阅规范、比较候选方案，从三维模型追溯计算依据，改版时可定位需要重算的零件和待复核的图纸。耗时任务独立于会话运行，断线重连后可继续查看进度。即使另一进程接管任务，服务端也会在写入前核对提交权限与设计版本，防止旧结果覆盖新设计。",
   "I designed and built an LLM workspace with web and desktop clients and an on-site backend. Engineers can consult specifications, compare designs and trace each dimension in a 3D model to its calculation. Revisions identify affected parts and drawings. Jobs run independently of chat sessions, so users can reconnect to follow progress. If a worker takes over a job, the server checks ownership and design revision before accepting results."
  ],
  [
   "识别变更",
   "核对规范",
   "恢复进度",
   "提交模型"
  ],
  [
   "Change",
   "Specs",
   "Resume",
   "Commit"
  ]
 ],
 [
  "generation",
  [
   "大模型生成与工具编排",
   "LLM generation and tool orchestration"
  ],
  [
   "工具编排",
   "LLM tools"
  ],
  [
   "把自然语言要求转成可执行的工具调用，再用独立数据或测量结果验证输出。",
   "Translate a request into tool calls and check the result against source records or independent measurements."
  ],
  [
   "在工程设计和数据分析中，大模型负责理解意图、提取约束和选择工具，专用程序负责计算与验证。设计变更涉及多个部件时，系统按装配关系安排重算顺序。工程师确认方案后，系统记录建模工具的输入输出，再独立测量导出模型，与计算结果和图纸核对。在数据分析原型中，模型调用只读查询工具，统计结果可追溯到原始记录。",
   "For engineering design and data analysis, I use language models to interpret requests, extract constraints and select tools. In CAD, assembly dependencies determine the order of calculations. After approval, the system logs tool inputs and outputs, reopens the exported model and checks measured dimensions against calculations and drawings. In a separate analytics prototype, read-only queries let reviewers trace a reported total to the records behind it."
  ],
  [
   "解析需求",
   "工具依赖",
   "执行校验",
   "尺寸复核"
  ],
  [
   "Inputs",
   "Tool order",
   "Checks",
   "Dimensions"
  ]
 ],
 [
  "retrieval",
  [
   "文档智能与 RAG",
   "Document intelligence and RAG"
  ],
  [
   "知识检索",
   "Retrieval"
  ],
  [
   "从扫描件、表格与多版文档中定位证据，判断原文能否支持回答。",
   "Find evidence in scans, tables and document revisions, then test whether it supports the answer."
  ],
  [
   "规范、手册和服务条款中的限制条件可能分散在正文、表格和附注里。在检索增强生成（RAG）系统中，我分别评估文档解析、检索和回答质量。扫描页经 OCR 与版面分析后，由视觉模型复核易误读区域。检索时先按权限与版本筛选资料，再结合关键词与语义匹配定位原文，每条引用都能回到对应页面。独立实验还检验了条款冲突或证据不足时，模型能否指出分歧、暂缓作答。",
   "In specifications, equipment manuals and service policies, a rule and its exceptions may appear on different pages. I evaluate parsing, retrieval and answer quality separately. OCR and layout analysis recover text and tables, with a vision model checking ambiguous regions. After filtering by access rights and revision, I combine keyword and semantic search to link citations to source pages. Separate tests cover conflicting rules and when to withhold an answer."
  ],
  [
   "原文定位",
   "补全证据",
   "版本核验",
   "对照评测"
  ],
  [
   "Sources",
   "Evidence",
   "Revisions",
   "Evaluation"
  ]
 ],
 [
  "vision",
  [
   "视觉语言检索与评测",
   "Vision–language retrieval and evaluation"
  ],
  [
   "图文检索",
   "Image–text"
  ],
  [
   "评估模型如何将画面与文字对应起来，区分视觉识别、候选排序和推理错误。",
   "Evaluate image–text alignment and separate visual errors from ranking and reasoning errors."
  ],
  [
   "视频检索与图表问答都需要将文字与画面中的证据对应起来。作为 SurgClip 第一作者，我建立了关键帧与阶段标注索引，训练轻量级 CLIP 适配器，在固定候选集上逐帧分析排名变化。短标签测试揭示了容易混淆的阶段，亮度和模糊扰动用于初步检验稳定性。在另一项图表问答实验中，我分开评估读数与计算，定位多模态微调带来的改进。",
   "Both video retrieval and chart analysis require models to link words to visual evidence. As first author of SurgClip, I indexed annotated keyframes, trained a lightweight CLIP adapter and tracked how the adapter changed rankings for a fixed set of captions. I tested which phase labels the model confused and explored sensitivity to brightness and blur. A separate chart study scored reading and arithmetic independently to identify what improved after multimodal fine-tuning."
  ],
  [
   "帧与标注",
   "图文匹配",
   "检查排名",
   "整体评测"
  ],
  [
   "Frames",
   "Matching",
   "Ranking",
   "Results"
  ]
 ],
 [
  "efficiency",
  [
   "模型压缩与推理性能",
   "Model compression and inference performance"
  ],
  [
   "模型效率",
   "Efficiency"
  ],
  [
   "分别测量模型精度、存储开销和响应延迟，区分单次推理与服务排队的影响。",
   "Measure accuracy, storage and latency, separating inference time from time spent in the request queue."
  ],
  [
   "部署模型时，要把精度、存储和延迟分开评估。在 SurgClip 中，动态 INT8 量化让适配器文件缩小了 74.7%，同一台 CPU 上的单次调用耗时却增至原来的 3.39 倍。我同时复测了检索精度，估算向量存储时也计入了乘积量化的共享码本。在另一项本地大模型压测中，我分开测量排队和推理耗时，分析平均请求速率相同时突发流量对延迟的影响。",
   "In SurgClip, dynamic INT8 quantization cut the adapter file size by 74.7%, yet each call took 3.39 times as long on the same CPU. I retested retrieval accuracy and included the shared codebook in vector storage estimates for product quantization. A separate local LLM benchmark isolated queue time from inference to measure the impact of traffic bursts at a fixed average request rate."
  ],
  [
   "基线设置",
   "文件大小",
   "检索精度",
   "推理延迟"
  ],
  [
   "Baseline",
   "Storage",
   "Quality",
   "Latency"
  ]
 ],
 [
  "alignment",
  [
   "多源时序数据对齐",
   "Time alignment across data sources"
  ],
  [
   "数据对齐",
   "Alignment"
  ],
  [
   "在同一时间轴上核对采集、上报和补录，重建决策时真正可用的信息。",
   "Align measurements, reports and late entries to reconstruct the information available at each decision."
  ],
  [
   "生产监控、质量预测和历史回放对时间有不同要求。实时画面需要标明读数是否过期，质量分析需要把检测结果对应到正确的批次和工序，预测回测还要排除当时尚未收到的报告。我分别记录采样时间和结果可用时间，按设备、批次或时间窗口对齐不同频率的信号，保留原始读数与异常标记，追踪迟报和补录如何改变统计结果。",
   "A monitoring dashboard needs current readings, while a quality report must link each test to the right batch and process stage. Forecast backtests must exclude results that arrived after the prediction. I track both sampling and reporting times, align signals by equipment, batch or time window and preserve raw readings and quality flags. That makes it possible to trace how late reports and manual corrections changed a feature or a trend."
  ],
  [
   "可用时间",
   "数据质检",
   "信号对齐",
   "输入重建"
  ],
  [
   "Timing",
   "Quality",
   "Alignment",
   "Inputs"
  ]
 ],
 [
  "forecast",
  [
   "多源时序建模与预测",
   "Time-series modeling and forecasting"
  ],
  [
   "时序预测",
   "Forecasting"
  ],
  [
   "建立过程响应与趋势预测模型，按工况、预测步长和误差类型检验模型表现。",
   "Model process dynamics and compare forecast errors across operating conditions and horizons."
  ],
  [
   "设备响应、过程趋势与产品质量的预测，需要分工况、分步长评估。我用滞后特征和滚动统计量刻画过程惯性，以最近读数为基线，比较岭回归、趋势模型和树模型。验证时留出连续时段或完整试验，逐个预测起点核对实测值。即使平均误差下降，也要回看偏差最大的片段，区分幅度偏差、转折滞后与输入异常。",
   "For equipment response, process trends and product quality, I evaluate forecasts by operating condition and horizon. I use lagged readings and rolling statistics to compare ridge regression, trend models and tree-based methods against a last-value baseline. Validation holds out entire trials or blocks of time. Even when average error falls, I revisit the worst intervals to distinguish missed turning points, errors in magnitude and bad inputs."
  ],
  [
   "时序划分",
   "滞后特征",
   "多步预测",
   "误差分析"
  ],
  [
   "Time split",
   "Lag features",
   "Forecast",
   "Errors"
  ]
 ],
 [
  "decisions",
  [
   "生产调度与约束优化",
   "Production scheduling and optimization"
  ],
  [
   "策略仿真",
   "Simulation"
  ],
  [
   "在质量、设备和资源约束下搜索可行方案，比较成本与风险，检验扰动后的表现。",
   "Search for plans that meet quality, equipment and resource limits, then test cost and risk under changing conditions."
  ],
  [
   "制造质量优化、设备调度和资源分配涉及不同的取舍。研究制造质量时，我留出完整批次验证预测模型，再结合差分进化搜索与帕累托前沿分析，估算降低质量风险所需的调节成本。在水处理与公用工程中，滚动预测用于安排设备启停、分配负荷，权衡水质、能耗与调节频率。各项方案都通过离线仿真检验工况变化后能否继续满足约束。",
   "My offline studies span manufacturing quality, equipment scheduling and resource allocation. In manufacturing, I validated predictions on held-out batches and used differential evolution and Pareto analysis to compare quality risk with adjustment costs. In water treatment and utilities, I used rolling forecasts to compare energy use and switching frequency across schedules that met water quality and capacity limits. I simulated disturbances to test which plans stayed feasible."
  ],
  [
   "候选方案",
   "质量约束",
   "扰动试验",
   "方案选择"
  ],
  [
   "Plans",
   "Limits",
   "Stress test",
   "Selection"
  ]
 ],
 [
  "assembly",
  [
   "参数化设计与装配校验",
   "Parametric design and assembly checks"
  ],
  [
   "装配校验",
   "Assembly"
  ],
  [
   "追踪设计变更对零件配合、结构校核、图纸和物料清单的影响。",
   "Trace a design change through part fit, structural checks, drawings and the bill of materials."
  ],
  [
   "工程设计中的尺寸变更会同时影响几何配合、结构性能和材料用量。我把零件尺寸、相对位置与装配约束关联起来，用分解图定位配合面，在剖面上核对公差、间隙与干涉。比较设计方案时，工程师可以查看受力、变形和用料差异，识别需要重算的部件。支持版本管理的项目按修订号关联计算书、模型、图纸与物料清单，便于复核和签审。",
   "A design change can affect fit, structural performance and material use. I link dimensions, positions and assembly constraints in a parametric model. Exploded views identify mating faces, while sections reveal how tolerances affect clearance. Engineers can compare stress, deflection and material requirements across revisions. In versioned projects, calculations, models, drawings and bills of materials share a revision history for review and sign-off."
  ],
  [
   "配合基准",
   "尺寸驱动",
   "公差分析",
   "图纸复核"
  ],
  [
   "Mating faces",
   "Resize",
   "Tolerances",
   "Drawings"
  ]
 ],
 [
  "graphics",
  [
   "三维可视化与布局评审",
   "3D visualization and industrial layouts"
  ],
  [
   "三维车间",
   "3D layouts"
  ],
  [
   "在三维环境中检查设备布置、检修空间和工艺连接，定位布局与运行问题。",
   "Inspect equipment layouts, maintenance access and process connections in a shared 3D view."
  ],
  [
   "设计评审关注设备能否装入、检修时能否移出，现场巡检还要查清设备之间的连接与测点位置。在我开发的三维环境中，工程师可以从厂房总览切换到局部剖面，用分层显隐、视角切换和测量工具检查遮挡与通行空间。现场人员可在工艺视图中沿管线追踪物料流向，选中设备核对关联信号。渲染端批量绘制静态几何体，减少绘制调用，同时保留局部交互。",
   "I built 3D tools for layout reviews and equipment inspections. Design teams isolate layers, switch viewpoints and measure clearances in local sections to check access for installation and maintenance. Operators can follow material flows along pipes and select equipment to inspect related signals. Batching static geometry reduces draw calls while keeping individual areas interactive."
  ],
  [
   "整厂视图",
   "分层查看",
   "剖切定位",
   "通道净宽"
  ],
  [
   "Overview",
   "Layers",
   "Cut plane",
   "Aisles"
  ]
 ],
 [
  "systems",
  [
   "生产监控与批次追溯",
   "Production monitoring and batch records"
  ],
  [
   "全栈系统",
   "Full stack"
  ],
  [
   "从实时监控、跨班复核到历史追溯，设计前端界面、服务接口和数据模型。",
   "Design dashboards, APIs and data models for live monitoring, shift handovers and traceable records."
  ],
  [
   "我负责多套生产监控与电子批记录系统的全栈开发。值班人员可以对齐不同设备的运行趋势，从异常读数查到操作回执，再按批次核对取样结果与签字记录。实时读数、已签核的数值和待审更正分别显示。服务端合并并发的相同查询，写入前校验权限与版本。更正时保留原值、修改理由和审批结果，受影响的记录需要重新复核。",
   "I built dashboards, APIs and electronic batch records for production teams. Operators can compare trends, trace anomalies to device responses and check test results against signed records. The UI distinguishes live readings, signed values and proposed corrections. The service coalesces concurrent reads and checks roles and versions on writes. Corrections preserve the original value, reason and decision, reopening affected records for review."
  ],
  [
   "看板查询",
   "提交更正",
   "断线重试",
   "报表核验"
  ],
  [
   "Dashboard",
   "Correction",
   "Retry",
   "Report"
  ]
 ],
 [
  "integration",
  [
   "工业控制与系统联调",
   "Industrial controls and commissioning"
  ],
  [
   "系统联调",
   "Integration"
  ],
  [
   "从新控制程序开发到既有系统适配，核对应用指令、设备应答和实际过程响应。",
   "Develop control software and integrate existing systems by checking commands, device replies and process response."
  ],
  [
   "现场集成既包括开发新的控制程序，也包括把既有设备接入统一监控平台。联调时，我与现场工程师核对信号定义、设备模式和接口约定，将应用指令、设备应答与传感器读数对齐到同一时间轴。在本地模拟器中回放操作、切换模式，区分通信故障、执行偏差与过程时滞。修复后按原条件现场复测，再将问题纳入回归测试。",
   "My integration work spans new control software and adapters for existing equipment on a common monitoring platform. During commissioning, I verify signal definitions, operating modes and interfaces with site engineers. Replaying commands, acknowledgments and sensor traces in a simulator helps distinguish communication faults, execution errors and process delays. I retest fixes on site and add confirmed faults to the regression suite."
  ],
  [
   "信号对齐",
   "指令应答",
   "响应回放",
   "现场复测"
  ],
  [
   "Signals",
   "Reply",
   "Replay",
   "Field test"
  ]
 ],
 [
  "transfer",
  [
   "网络传输与故障恢复",
   "Network transfer and recovery"
  ],
  [
   "网络传输",
   "Transfer"
  ],
  [
   "以多线程文件服务为例，验证断线恢复、重试边界与端到端数据完整性。",
   "Use a multithreaded file service to test reconnection, retry boundaries and end-to-end data integrity."
  ],
  [
   "网络中断时，发送端已发出的数据未必都写入了接收端。在多线程 TCP 服务中，我以接收端连续写入的字节数为准，重连时协商续传位置，检查交界处有无重复或遗漏。测试覆盖两台 Linux 虚拟机间的大文件和多文件目录传输。传输结束后逐文件核对长度与内容，验证恢复后的数据与源文件一致。",
   "When a connection drops, the receiver may have written fewer bytes than the sender transmitted. In a multithreaded TCP file service, I used the receiver’s contiguous write offset to negotiate where to resume and checked for gaps or duplicates at the boundary. I interrupted transfers of large files and entire directories between two Linux virtual machines, then compared each file’s length and contents with the original."
  ],
  [
   "传输中断",
   "断点协商",
   "续传边界",
   "文件校验"
  ],
  [
   "Disconnect",
   "Offset",
   "Continuity",
   "Integrity"
  ]
 ],
 [
  "deployment",
  [
   "工业软件与 AI 系统交付",
   "Industrial software and AI deployment"
  ],
  [
   "部署交付",
   "Deployment"
  ],
  [
   "面向网络受限的现场环境，验证离线安装、版本升级、故障恢复与运维交接。",
   "Prepare offline installation, upgrades, recovery and handover for sites with limited connectivity."
  ],
  [
   "工程设计工具、生产监控平台和本地 AI 服务对部署环境的要求各不相同。交付前，我核对算力、驱动和软件依赖，按需打包模型、索引与运行环境，准备离线安装包和回退方案。现场验收由使用人员操作关键流程，我核对接口结果，测试并发响应与重启恢复。交接时，维护团队拿到实际安装版本清单、可重复执行的验收用例和恢复步骤。",
   "Engineering tools, monitoring platforms and local AI services have different deployment requirements. After checking hardware, drivers and dependencies, I package the runtime and any required models and indexes for offline installation and prepare a rollback plan. Operators run key workflows while I check API results, concurrent requests and restart recovery. The maintenance team receives the installed versions, repeatable acceptance tests and recovery steps."
  ],
  [
   "确认基线",
   "安装新版",
   "重启验收",
   "切换交接"
  ],
  [
   "Baseline",
   "Install",
   "Test",
   "Handover"
  ]
 ],
 [
  "immersive",
  [
   "实时图形与沉浸式交互",
   "Real-time graphics and VR interaction"
  ],
  [
   "VR 交互",
   "VR"
  ],
  [
   "将输入事件、空间变换和场景渲染联系起来，验证操作与视觉反馈的一致性。",
   "Trace input events through spatial transforms and rendering to verify that the scene responds as intended."
  ],
  [
   "交互式场景中，物体的显示位置应与程序判定的操作范围一致。我在 OpenGL 中实现层级建模、纹理映射与视点控制，在 Unity VR 原型中将手柄输入映射到场景导航、抓取和物品合成。出现偏移或操作未生效时，逐步核对输入事件、坐标变换、物体状态与头显画面，定位选取、跟随或放置环节的偏差。",
   "In interactive graphics and games, the object a player sees must line up with the region they can act on. I implemented scene hierarchies, texture mapping and camera controls in OpenGL and built navigation, grabbing and crafting interactions in a Unity VR prototype. To diagnose a missed selection or misplaced object, I trace controller events through coordinate transforms and object state to the headset view."
  ],
  [
   "射线选取",
   "位姿跟随",
   "落点判断",
   "合成验证"
  ],
  [
   "Target",
   "Transform",
   "Drop zone",
   "Crafting"
  ]
 ]
];
const descriptions=[
 [
  "工程工作台左侧列出设计文件，中间预览机械臂模型，右侧显示校验项和任务进度",
  "A design workspace with files on the left, a 3D robot arm in the center and validation checks and progress on the right"
 ],
 [
  "左侧的设计要求经大模型解析，建模工具按约束生成右侧带尺寸标注的零件",
  "A language model interprets design requirements on the left and calls a CAD tool to generate the dimensioned part on the right"
 ],
 [
  "检索结果标出原文段落 1 和表格行 2，回答中的两条引用分别指向对应证据",
  "A highlighted paragraph and table row are numbered 1 and 2 to match the two citations in the answer"
 ],
 [
  "模型按与视频帧的匹配程度排列七条描述，正确描述位列第三",
  "Seven descriptions are ranked against a video frame, with the correct one in third place"
 ],
 [
  "计算模块分层展开，显示芯片、基板与外部引脚",
  "An exploded compute module showing the chip, substrate and external pins"
 ],
 [
  "两组不同频率的信号和一份迟到的报告按时间对齐，竖线标出预测时点",
  "Two signals sampled at different rates and a delayed report share a timeline with a marked forecast cutoff"
 ],
 [
  "设备上方的曲线对比八步预测与实测值，实测峰值在第 3 步，预测峰值在第 5 步",
  "An eight-step forecast above the equipment. The measured series peaks at step 3 and the forecast at step 5"
 ],
 [
  "设备旁的图表比较六组运行方案的风险与成本，突出扰动后仍满足约束且成本最低的方案",
  "A chart beside the equipment compares risk and cost for six plans and highlights the least costly feasible plan after a disturbance"
 ],
 [
  "零件沿同一装配轴线展开，配合位置和尺寸用高亮标记",
  "Parts separate along a common axis, with mating features and dimensions highlighted"
 ],
 [
  "厂房剖视图显示支撑框架、设备和内部通道的相对位置",
  "A cutaway of the building shows the relative positions of the frame, equipment and access routes"
 ],
 [
  "终端经应用服务器连接数据库，画面显示生产趋势和批记录签核状态",
  "An operator terminal connects to a database through an application server and displays production trends and sign-off status"
 ],
 [
  "控制柜与操作终端交换信号，屏幕上的时间轴对照指令、应答与传感器反馈",
  "A control cabinet exchanges signals with a terminal showing commands, acknowledgments and sensor response on a timeline"
 ],
 [
  "文件分块从发送端传向接收端，中断位置的缺块得到补传，两端清单用于核对结果",
  "A highlighted block fills a gap in the transfer between two files, with checklists for verifying the result"
 ],
 [
  "隔离网络中的两套版本连接到验收终端，箭头标出升级和回退方向",
  "Two releases on an isolated network connect to a test terminal, with arrows indicating upgrade and rollback"
 ],
 [
  "头戴式显示器两侧各有一个手持控制器，用于定位双手并与虚拟场景交互",
  "A pair of tracked controllers flanks a VR headset, mapping hand movement into the virtual scene"
 ]
];
const captions=[
 [
  "三维设计与任务管理",
  "Design files, 3D preview and task checks"
 ],
 [
  "设计约束与三维模型生成",
  "Design constraints and 3D model generation"
 ],
 [
  "文档检索与引文溯源",
  "Evidence retrieval and citation tracing"
 ],
 [
  "图文匹配与候选排序",
  "Image–text matching and ranking"
 ],
 [
  "推理硬件的分层结构",
  "Exploded view of a compute module"
 ],
 [
  "多源信号对齐与报告延迟",
  "Signal alignment and reporting delays"
 ],
 [
  "多步预测与误差分析",
  "Multi-step forecasting and error analysis"
 ],
 [
  "工况扰动下的风险与成本权衡",
  "Risk and cost under process disturbances"
 ],
 [
  "装配分解与配合尺寸",
  "Exploded assembly and mating dimensions"
 ],
 [
  "厂房剖视与设备布局",
  "Plant section and equipment layout"
 ],
 [
  "生产监控与批记录签核",
  "Production monitoring and batch sign-off"
 ],
 [
  "控制指令、应答与过程反馈",
  "Control signals and device response"
 ],
 [
  "文件分块与断点续传",
  "Resuming a file transfer"
 ],
 [
  "离线升级、验收与回退",
  "Offline upgrade, acceptance testing and rollback"
 ],
 [
  "虚拟现实头显与手持控制器",
  "VR headset and tracked controllers"
 ]
];
export function gallery(t,detail=false,copy=''){
  const subjects=[['AI 与模型','AI & models'],['工业工程','Industrial'],['软件系统','Software']];
  const sections=subjects.map(([zh,en],i)=>`<button type="button" data-chapter="${i}">${t(zh,en)}</button>`).join('');
  const tabs=stories.map((x,i)=>`<button type="button" data-work="${i}" title="${t(...x[1])}"><span>${String(i+1).padStart(2,'0')}</span>${t(...x[2])}</button>`).join('');
  const figure=`<figure id="showcase" class="work-plate" translate="no" aria-label="${t('按技术方向浏览作品','Browse work by topic')}" aria-roledescription="${t('轮播图','carousel')}">
    <div class="work-drawing">
      <div class="artboard" role="img" tabindex="0" aria-keyshortcuts="ArrowLeft ArrowRight"></div>
      <div class="plate-heading"><span class="work-number"></span></div>
      <button class="work-motion" type="button"></button>
      <button class="reform" type="button" title="${t('重播粒子成形','Replay formation')}" aria-label="${t('重播粒子成形','Replay formation')}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M4 10a8.5 8.5 0 1 1 .3 6"/></svg></button>
    </div>
    <figcaption aria-live="off" aria-atomic="true">
      <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">←</button>
      ${detail?'<span class="scene-title"></span>':'<a class="piece-title" href="#projects"></a>'}
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">→</button></div>
    </figcaption>
  </figure>`;
  const strip=`<div class="topic-strip" role="group" aria-label="${t('切换场景','Change scene')}"><div class="topic-groups" role="group" aria-label="${t('方向','Field')}">${sections}</div><div class="topic-choices">${tabs}</div></div>`;
  return detail?copy+figure+strip:figure+strip;
}
let homeChapter=0,halted=null;
export function mountGallery(root,t,initial='',detail=false,showStudy=null,restoreFrame=false){
  const requested=stories.findIndex(s=>s[0]===initial);
  let chapter=requested!==-1?requested:detail?0:homeChapter;
  const $=s=>root.querySelector(s),area=$('.artboard'),motion=$('.work-motion'),replay=$('.reform');
  const parent=root.parentElement,buttons=Array.from(parent.querySelectorAll('[data-work]'));
  const groups=Array.from(parent.querySelectorAll('[data-chapter]'));
  const lastInGroup=groups.map((_,i)=>i*5);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let stopped=reduce.matches||Boolean(halted),start=null,timer,ready=false,visible=true;
  let automatic=!detail&&!initial&&!stopped,pausedSelection=false;
  const hoverCapable=matchMedia('(hover:hover) and (pointer:fine)');
  function controls(){
    // A stationary illustration has only a replay button.
    motion.hidden=reduce.matches||(!automatic&&!stopped&&ready);
    replay.hidden=reduce.matches;
  }
  function schedule(){
    clearTimeout(timer);
    if(automatic&&!stopped&&visible&&ready&&!document.hidden){
      timer=setTimeout(()=>{
        if((hoverCapable.matches&&(root.matches(':hover')||parent.querySelector('.topic-strip:hover')))||
           root.querySelector(':focus-visible')||parent.querySelector('.topic-strip :focus-visible'))schedule();
        else choose(chapter+1,false);
      },8000);
    }
  }
  const field=cloudViewer(area,()=>{ready=true;controls();schedule()});
  function choose(n,manual=true,init=false){
    const next=(n+stories.length)%stories.length;
    if(!init&&manual&&next===chapter){
      if(!stopped&&ready)replay.onclick();
      return;
    }
    $('figcaption').setAttribute('aria-live',manual?'polite':'off');
    chapter=next;
    if(!detail)homeChapter=chapter;
    const group=Math.floor(chapter/5);
    lastInGroup[group]=chapter;
    groups.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
    buttons.forEach((b,i)=>b.hidden=Math.floor(i/5)!==group);
    if(manual)automatic=false;
    ready=false;pausedSelection=stopped;clearTimeout(timer);controls();
    const entry=stories[chapter],id=entry[0];
    if(!init&&(detail||location.hash.startsWith('#showcase/'))){
      const hash=(detail?'#projects/':'#showcase/')+id;
      if(location.hash!==hash)history.replaceState(history.state,'',hash);
    }
    $('.work-number').textContent=String(chapter+1).padStart(2,'0')+' / '+String(stories.length).padStart(2,'0');
    if(detail){
      const article=parent.querySelector('.case-current');
      article.id='case-'+id;
      article.querySelector('h2').textContent=t(...entry[1]);
      article.querySelector('p').textContent=t(...entry[4]);
      const jump=article.querySelector('.case-jump');
      const repo={transfer:'left_file_sharing',immersive:'vr-survival-crafting-game',decisions:'time-series-process-forecast-optimization',retrieval:'learning-record/blob/main/practice/rag-baseline/closeout-20261222.md',forecast:'time-series-process-forecast-optimization',graphics:'computer_graphics'}[id];
      const target='#projects/'+id+'/flow';
      jump.innerHTML='<a class="flow-link" href="'+target+'">'+t(...flowLabels[id])+' <span aria-hidden="true">↓</span></a>';
      const source=parent.closest('.work-catalog').querySelector('.flow-source');
      source.replaceChildren();
      if(repo||id==='vision'||id==='efficiency'){
        const link=document.createElement('a');
        link.href=repo?'https://github.com/YueranCao2001/'+repo:'#surgclip';
        if(repo){link.target='_blank';link.rel='noopener noreferrer'}
        link.textContent=({retrieval:t('引文核验实验','Citation tests'),decisions:t('独立优化实验','Optimization study'),immersive:t('VR 原型','VR prototype'),graphics:t('图形学项目','Graphics project'),vision:t('论文与评估','Paper & evaluation'),efficiency:t('实验与计时','Study & timings'),forecast:t('预测实验','Forecast study'),transfer:t('文件传输项目','Transfer project')})[id]+' ↗';
        source.append(link);
      }
      showStudy?.(entry,chapter);
      article.dataset.topic=id;
      for(const button of parent.closest('.work-catalog').querySelectorAll('[data-case]')){
        button.setAttribute('aria-pressed',String(button.dataset.case===id));
      }
      $('.scene-title').textContent=t(...captions[chapter]);
    }else{
      const link=$('.piece-title');
      link.textContent=t(...entry[1])+' ↗';
      link.href='#projects/'+id;
    }
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chapter)));
    area.setAttribute('aria-label',t(...descriptions[chapter])+t('，概念示意',', conceptual illustration'));
    field.show(id,false,stopped||(init&&restoreFrame));
    restoreFrame=false;
  }
  function pause(value){
    stopped=value;
    root.classList.toggle('paused',value);
    motion.title=value?t('播放动效','Play motion'):t('暂停动效','Pause motion');
    motion.setAttribute('aria-label',motion.title);
    motion.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${value?'M4 2L14 8 4 14Z':'M4 3h2.5v10H4zM9.5 3H12v10H9.5z'}"/></svg>`;
    controls();
    field.pause(value);schedule();
  }
  groups.forEach((b,i)=>{
    b.onclick=()=>choose(lastInGroup[i]);
    b.onkeydown=e=>{
      if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
      e.preventDefault();
      const next=(i+(e.key==='ArrowRight'?1:groups.length-1))%groups.length;
      choose(lastInGroup[next]);groups[next].focus();
    };
  });
  buttons.forEach((el,i)=>{
    el.onclick=()=>choose(i);
    el.onkeydown=e=>{
      const n={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[e.key];
      if(n===undefined)return;
      e.preventDefault();choose(n);buttons[chapter].focus();
    };
  });
  $('.next-work').onclick=()=>choose(chapter+1);
  $('.previous-work').onclick=()=>choose(chapter-1);
  motion.onclick=()=>{
    if(reduce.matches)return;
    halted=!stopped;
    if(!halted&&pausedSelection){replay.onclick();return}
    pause(halted);
  };
  replay.onclick=()=>{
    if(reduce.matches)return;
    automatic=false;pausedSelection=false;halted=false;
    // Releasing a paused, snapped frame may synchronously signal its rest.
    // Reset the new playback state after that callback, before starting it.
    pause(false);ready=false;controls();
    field.show(stories[chapter][0],true);
  };
  root.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();choose(chapter+(e.key==='ArrowRight'?1:-1));
  };
  area.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0){start=null;return}
    start={id:e.pointerId,x:e.clientX,y:e.clientY};
    area.setPointerCapture(e.pointerId);field.touch(e);
  };
  area.onpointerup=e=>{
    if(start?.id===e.pointerId){
      const x=e.clientX-start.x,y=e.clientY-start.y;
      if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)choose(chapter+(x<0?1:-1));
    }start=null;
  };
  area.onpointercancel=()=>{start=null;field.leave()};
  area.onpointermove=field.touch;area.onpointerleave=field.leave;
  const change=()=>{
    const still=reduce.matches||Boolean(halted);
    pause(still);choose(chapter,false,true);
  };
  const visibility=()=>{field.visible(visible&&!document.hidden);schedule()};
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visibility()});
  io.observe(area);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',change);
  pause(stopped);choose(chapter,false,true);
  return ()=>{clearTimeout(timer);field.destroy();io.disconnect();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',change)};
}
