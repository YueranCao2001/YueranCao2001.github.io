import {cloudViewer} from './particles.js?v=prism-87';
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
   "负责工程设计大模型工作台的架构与全栈开发，支持 Web、桌面端和本地部署。工程师能在同一项目中比较方案，从三维模型上的尺寸追溯到适用的规范条款和计算依据。设计要求改变时，工作台沿部件依赖关系标出需要重算的参数和待复核的图纸。长时间运行的建模任务独立于会话，断线后可以恢复进度。结果写入前，服务端核对执行权限与设计修订号，防止旧任务覆盖新方案。",
   "I designed and built an LLM workspace for web, desktop and on-site use. Engineers can compare alternatives and trace a dimension in a 3D model to its specification and calculation. When requirements change, the workspace follows part dependencies to flag calculations and drawings for review. Long-running modeling jobs survive a disconnect. Before accepting a result, the service checks job ownership and the design revision so an earlier run cannot overwrite a later design."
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
   "在工程设计与数据分析中，把模型判断和可独立验证的计算分开。大模型从自然语言要求中提取约束，识别部件依赖并选择工具。工程师确认后，求解器按依赖关系重算参数，建模工具生成几何。系统记录每次调用的输入与结果，再独立测量导出的零件，核对计算书和图纸。数据分析原型采用只读查询，统计结果可追溯至原始记录。",
   "The language model interprets a request, identifies dependencies and selects tools. Once an engineer confirms the constraints, a solver recalculates dimensions in dependency order and a CAD tool generates the part. Each call records its inputs and outputs. A separate check measures the exported geometry against the calculations and drawing. In an analytics prototype, read-only queries let users trace reported figures back to the source records."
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
   "技术要求常常分散在正文、表格和附注中，单独引用一段原文容易遗漏例外条件。系统通过 OCR 和版面分析保留证据在原页的位置，对难辨区域再用视觉模型复核。检索先限定访问权限和适用版本，再结合关键词与语义匹配定位条款。评测时分开检查解析、召回与回答，另用冲突和缺失样本检验模型能否指出分歧、暂缓作答。",
   "A specification may state a rule in a paragraph, its limits in a table and its exceptions in a footnote. OCR and layout analysis preserve each passage’s location, with a vision model checking ambiguous regions. Access rights and document versions narrow the search before keyword and semantic matching. Separate tests check parsing, retrieval and citation support, including whether the model flags conflicting evidence or withholds an unsupported answer."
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
   "把图文匹配和后续推理分开评估，才能判断领域适配改善了哪个环节。作为 SurgClip 第一作者，我建立关键帧与阶段标注索引，固定七条候选描述，逐帧比较训练轻量 CLIP 适配器前后的正确答案排名。另用短标签分析阶段混淆，并初步测试亮度变化和模糊的影响。图表问答实验则将读数与计算分开计分，定位多模态微调带来的改进。",
   "As first author of SurgClip, I indexed labeled video frames and trained a lightweight CLIP adapter. Keeping seven candidate descriptions fixed made it possible to track how the correct answer moved in rank for each frame. Separate tests with short labels exposed phase confusion, and preliminary tests examined brightness and blur. In chart question answering, scoring value extraction and arithmetic separately showed which step benefited from fine-tuning."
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
   "在同一台 CPU 上对照量化前后的文件大小和推理耗时，再分析服务排队对响应时间的影响。",
   "Compare file size and CPU latency before and after quantization, then measure how queuing affects response time."
  ],
  [
   "在同一台 CPU 上比较适配器的文件体积与单次推理耗时。SurgClip 的 INT8 适配器比 FP32 版本小 74.7%，单次调用耗时却是原来的 3.39 倍。评估压缩方案时同步复测检索精度，估算向量存储时计入乘积量化的共享码本。对本地大模型服务，固定平均请求速率，分开测量排队与推理时间，判断突发流量下的延迟来自哪里。",
   "On the same CPU, SurgClip’s INT8 adapter took 3.39 times as long per call as the FP32 version despite a 74.7% smaller file. The comparison also checked retrieval accuracy. Storage estimates for compressed embeddings include the shared product quantization codebook. In a separate local LLM benchmark, holding the average arrival rate constant and timing queueing and inference separately isolated the cost of traffic bursts."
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
   "一条检测结果有两个关键时间，样本何时采集，以及结果何时可用。质量分析按采样时间归入对应批次与工序，预测回测只使用当时已经收到的结果。将不同频率的设备信号按时间窗口对齐，保留原始读数、来源和异常标记，便于监控端提示数据过期，也能在历史回放中追查迟报与补录对统计结果的影响。",
   "A quality measurement has two relevant timestamps. Collection time links it to a batch and process step. Availability time determines whether a forecast could have used it. Signals from equipment with different sampling rates are aligned by time window. Keeping raw readings, sources and quality flags lets operators spot stale values and analysts trace how late reports or corrections changed historical totals."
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
   "预测峰值的大小和到达时间，关系到操作人员可以提前多久干预。针对设备响应、过程趋势与质量预测，以最近一次读数为基准，比较岭回归、趋势模型和树模型。验证时留出连续时段或完整试验，按工况与预测步长检查平均误差和最大偏差。对关键时段逐段回放，区分输入延迟、幅度偏差和转折滞后，判断模型在哪些工况下有实际预警价值。",
   "A forecast can get the size of a peak right and still arrive too late to act. For process trends, equipment response and quality forecasts, I compare ridge regression, trend models and tree ensembles against the latest reading. I hold out consecutive periods or entire trials, then inspect average and worst-case errors by operating condition and horizon. Replaying critical intervals separates late inputs, errors in magnitude and missed turning points, revealing where a forecast gives operators useful warning."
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
   "在制造质量研究中，先用完整留出的批次验证预测模型，再通过差分进化搜索候选参数。沿帕累托前沿比较降低质量风险所需的调节成本，并在扰动下复核方案能否守住约束。在水处理与公用工程的离线调度中，按滚动预测分配负荷、安排启停。将模拟时间步长细分后，一些原本看似可行的方案出现越限。通过这轮复核的方案才进入能耗和调节频率比较。",
   "In manufacturing studies, I validated quality models on held-out batches and used differential evolution to search for process settings. A Pareto frontier showed the cost of reducing risk, and simulated disturbances tested whether each plan remained feasible. In offline water treatment and utility scheduling, I allocated loads and planned equipment starts using updated forecasts. Finer simulation steps exposed violations in apparently feasible plans. Only the remaining schedules entered the comparison of energy use and switching frequency."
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
   "将关键尺寸、装配基准和零件依赖写入参数化模型。修改一处尺寸后，沿装配关系定位受影响的配合面，用分解图和剖面核对公差、间隙与干涉，再比较不同方案的受力、变形和材料用量。对支持版本管理的项目，以修订号关联计算书、三维模型、图纸和物料清单，供工程师确认变更范围并签审。",
   "Parametric models capture critical dimensions, assembly references and dependencies between parts. When a dimension changes, engineers can trace its effect on mating surfaces, inspect tolerances and clearances in section views, and compare loads, deformation and material use across alternatives. In versioned projects, a revision links the calculations, model, drawings and bill of materials for review and sign-off."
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
   "车间布局既要满足设备安装要求，也要为检修和拆卸留出空间。为布局评审开发三维视图，支持从厂房总览切换到局部剖面，按图层隐藏遮挡物并测量通道净空。巡检时，现场人员可沿管线追踪流向，选中设备核对关联测点。渲染端批量绘制静态几何体，减少绘制调用，同时保留单台设备的选取与查询。",
   "Layout reviews need to account for removal and servicing as well as installation. I built 3D views that let engineers move from a plant overview to a section cut, hide obstructions and measure access clearances. Operators can trace flow through piping and inspect the signals linked to a selected unit. Batching static geometry reduces draw calls while preserving selection of individual assets."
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
   "开发生产监控与电子批记录系统，通过适配层把不同控制程序的信号接入同一界面。值班人员能从异常趋势查到设备应答、取样结果和签核记录。界面区分实时读数、签核快照和待审更正，服务端合并并发的相同查询，写入前核对权限和版本。跨班更正时保留原值、理由和审批结果，受影响的交接明细需要重新签收。",
   "I built production monitoring and electronic batch record systems. Adapters bring signals from different control programs into one view. Operators can trace a trend to equipment replies, sample results and signed records. The interface distinguishes live readings, signed snapshots and pending corrections. The service shares concurrent identical queries and checks permissions and versions before writes. Corrections retain the original value, reason and review decision, and affected handover entries require renewed sign-off."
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
   "车间中控与多回路联调",
   "Centralized control and loop commissioning"
  ],
  [
   "车间中控",
   "Controls"
  ],
  [
   "分批接入新旧控制程序，验证故障隔离、闭环响应与人工接管。",
   "Integrate new and existing controllers in stages. Verify fault isolation, loop response and manual takeover."
  ],
  [
   "车间内十余套装置的控制程序和采样周期各不相同。我负责开发新程序、适配既有系统，将各套装置分批接入统一中控平台。接入时统一信号定义，按采样周期设定读数有效期。装置失联时，暂停依赖该装置反馈的调节，保留其他独立回路的自动控制。对共用执行机构设置互锁，防止多个回路同时发出冲突指令。现场联调时，分别核对控制器应答、实际输出和过程响应，并验证人工接管后能否平稳切回自动控制。",
   "More than a dozen process units use different control programs and sampling intervals. I develop control software, adapt existing programs and connect the units to a shared console in stages. Each signal has a consistent definition and a validity window based on its sampling interval. If one unit loses communication, only adjustments that depend on its feedback pause. Interlocks prevent conflicting commands to shared actuators. During commissioning, I verify acknowledgments, actual outputs and process responses separately, then test the return to automatic control after manual takeover."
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
   "断线时，发送端的进度可能领先于接收端实际写入的位置。开发多线程 TCP 文件服务时，我以接收端连续写入的字节数为准，重连后协商续传位置，重点检查断点前后有无重复或遗漏。测试覆盖两台 Linux 虚拟机之间的大文件与多文件目录传输。恢复后逐个核对文件长度和内容，验证整批数据的完整性。",
   "At disconnect, the sender may have transmitted more bytes than the receiver has written. The multithreaded TCP service resumes at the last contiguous offset confirmed by the receiver. Tests between two Linux VMs covered large files and multi-file directories. Tests checked for gaps and duplicate bytes at the resume boundary, then compared each file’s length and contents with the source."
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
   "现场交付要验证系统能否安装、能否恢复，以及维护团队能否独立复测。针对工程设计、生产监控与本地 AI 服务，核对算力、驱动和网络限制，按需打包依赖、模型和索引，准备离线安装与版本回退方案。现场用户执行关键流程，我核对接口返回、并发响应与重启恢复。实际安装版本、验收用例和恢复步骤随系统一并交接。",
   "Site acceptance covers installation, recovery and the maintenance team’s ability to repeat the checks. For design tools, monitoring systems and local AI services, I verify hardware, drivers and network constraints before packaging dependencies, models and indexes for offline installation. Users run critical workflows while I check API results, concurrent requests and restart behavior. Handover includes installed versions, repeatable tests and rollback instructions."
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
   "沿手柄输入、空间变换和画面反馈检查虚拟物体的选取与放置。",
   "Trace selection and placement from controller input through coordinate transforms to the displayed result."
  ],
  [
   "在交互式三维场景中，用户看到的目标、程序判定的选中对象和实际移动的物体需要一致。用 OpenGL 实现场景层级、纹理映射和视点控制，在 Unity VR 原型中将手柄输入映射到导航、抓取与物品合成。出现偏移时，依次核对输入事件、坐标变换、物体状态和头显画面，判断偏差发生在选取、跟随还是放置阶段。",
   "In a 3D interface, the object a user points at should be the one the system selects and moves. I implemented scene hierarchies, texture mapping and camera controls in OpenGL and built navigation, grabbing and crafting interactions in Unity VR. Tracing controller input through coordinate transforms, object state and the headset image helps pinpoint whether an offset begins during selection, movement or placement."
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
  "芯片右侧两组条形分别表示文件体积与单次推理耗时。每组上方为 FP32，下方为 INT8。量化后文件更小，推理耗时更长。",
  "Next to the processor, file size and latency each compare FP32 above with INT8 below. Quantization reduces file size but increases latency."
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
  "控制柜与操作终端双向通信。屏幕上，指令在第 0 秒发出，第 1 秒收到应答，第 4 秒出现传感器变化",
  "The terminal sends a command at 0 s and receives a reply from the controller at 1 s. The sensor trace starts to rise at 4 s."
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
  "右侧手柄的选择射线指向悬浮方块，方块下方标出放置位置。",
  "A ray from the right controller selects a floating cube above a marked placement target."
 ]
];
const captions=[
 [
  "设计文件、三维预览与任务校验",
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
  "文件体积与推理耗时 · 上 FP32 / 下 INT8",
  "Size and latency · FP32 above, INT8 below"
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
  "Command, acknowledgment and process response"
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
  "手柄指向、物体选取与放置",
  "Controller pointing, selection and placement"
 ]
];
export function gallery(t,detail=false,copy=''){
  const subjects=[['AI 与模型','AI & models'],['工业工程','Industrial'],['软件系统','Software']];
  const sections=subjects.map(([zh,en],i)=>`<button type="button" data-chapter="${i}">${t(zh,en)}</button>`).join('');
  const tabs=stories.map((x,i)=>`<button type="button" data-work="${i}" title="${t(...x[1])}"><span>${String(i+1).padStart(2,'0')}</span>${t(...x[2])}</button>`).join('');
  const figure=`<figure id="showcase" class="work-plate" translate="no" aria-label="${t('按技术方向浏览作品','Browse work by topic')}" aria-roledescription="${t('轮播图','carousel')}">
    <div class="work-drawing">
      <div class="artboard" role="img" tabindex="0" aria-keyshortcuts="ArrowLeft ArrowRight"></div>
      ${detail?`<button class="hall-expand" type="button" hidden aria-haspopup="dialog" aria-label="${t('放大查看车间示意图','Expand control system illustration')}" title="${t('查看大图','Expand view')}"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5M4 4l6 6m10 10-6-6"/></svg></button>`:''}
      <div class="plate-heading"><span class="work-number"></span></div>
      <button class="work-motion" type="button"></button>
      <button class="reform" type="button" title="${t('重播粒子成形','Replay formation')}" aria-label="${t('重播粒子成形','Replay formation')}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M4 10a8.5 8.5 0 1 1 .3 6"/></svg></button>
    </div>
    <figcaption aria-live="off" aria-atomic="true">
      <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">←</button>
      ${detail?'<span class="scene-title"></span>':'<a class="piece-title" href="#projects"></a>'}
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">→</button></div>
      ${detail?`<div class="unit-views" role="group" aria-label="${t('中控示意图视角','Control system views')}" hidden>
        <button type="button" data-mode="0">${t('车间总览','Overview')}</button>
        <button type="button" data-mode="1">${t('模拟失联','Link loss')}</button>
        <button type="button" data-mode="2">${t('单回路联调','Loop test')}</button>
      </div>`:''}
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
  let mode=0;
  const panel=$('.unit-views'),options=Array.from(panel?.querySelectorAll('button')||[]);
  const enlarge=$('.hall-expand');
  const drawing=$('.work-drawing');
  let viewer=null;
  // Move the live canvas rather than creating another WebGL context. The
  // chart, focus, animation progress and fault state survive enlargement.
  function openHall(){
    if(viewer)return;
    const modal=document.createElement('dialog'),slot=document.createElement('div');
    modal.className='hall-view';modal.setAttribute('aria-label',t(...stories[chapter][1]));
    modal.innerHTML='<div class="hall-tools"><strong></strong><button type="button" class="hall-zoom" aria-pressed="false"></button><button type="button" autofocus class="hall-close" aria-label="'+t('关闭大图','Close expanded view')+'">×</button></div>';
    modal.querySelector('strong').textContent=t('车间中控','Centralized control');
    const tools=modal.firstElementChild,zoom=tools.querySelector('.hall-zoom'),close=tools.querySelector('.hall-close');
    const fit=()=>zoom.getAttribute('aria-pressed')==='false';
    function layout(){
      const w=drawing.clientWidth,h=drawing.clientHeight;
      if(!w||!h)return;
      const natural=Math.min(w,h*720/442);
      const closeup=w<610&&h>w?Math.min(980,w*2.15,h*720/442):Math.min(1690,Math.max(820,natural*1.65));
      const target=fit()?natural:Math.max(natural,closeup);
      area.style.width=Math.floor(target)+'px';
      drawing.scrollLeft=(drawing.scrollWidth-w)/2;
      drawing.scrollTop=(drawing.scrollHeight-h)/2;
      zoom.textContent=fit()?t('放大','Zoom in'):t('全景','Fit');
    }
    const resize=new ResizeObserver(layout);
    area.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight ArrowUp ArrowDown');
    slot.style.height=root.offsetHeight+'px';
    root.before(slot);modal.append(root);document.body.append(modal);
    tools.insertBefore(replay,zoom);tools.insertBefore(motion,zoom);
    // The inline diagram already fits the phone. Open on a pannable detail.
    if(innerWidth<610&&innerHeight>innerWidth)zoom.setAttribute('aria-pressed','true');
    viewer=modal;
    modal.onclose=()=>{
      if(viewer!==modal)return;
      resize.disconnect();start=null;viewer=null;
      area.style.removeProperty('width');
      area.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
      drawing.append(motion,replay);
      slot.replaceWith(root);modal.remove();
      if(enlarge.isConnected)enlarge.focus({preventScroll:true});
    };
    close.onclick=()=>modal.close();
    zoom.onclick=()=>{zoom.setAttribute('aria-pressed',String(fit()));layout()};
    modal.showModal();resize.observe(drawing);layout();
  }
  if(enlarge)enlarge.onclick=openHall;
  const loopIndex=stories.findIndex(([id])=>id==='integration');
  const scenes=[
    [t('多组装置接入车间中控平台','Multiple equipment groups, one control system'),
      t('车间剖视示意。成组的工艺设备、控制柜和输送线分布在主通道两侧，信号沿独立支路接入中控台，屏幕显示三路趋势。','A schematic cutaway shows banks of process equipment, control cabinets and a conveyor on opposite sides of the central aisle. Independent signal paths feed three traces on the control console.')],
    [t('左后方设备组失联，独立回路继续运行','Rear-left link lost. Independent loops stay active.'),
      t('左后方设备组出现告警，通往中控的信号中断。第一条趋势线停在最后一次有效读数，暂停依赖该读数的调节，另外两条趋势线继续更新。','A warning marks the affected bank at the rear left. The first trace ends at its last valid sample and dependent adjustments pause. The other two traces continue.')],
    [t(...captions[loopIndex]),t(...descriptions[loopIndex])]
  ];
  function renderScene(replay=false,snap=false){
    const id=stories[chapter][0],plant=id==='integration';
    if(panel)panel.hidden=!plant;
    if(enlarge)enlarge.hidden=!plant;
    options.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===mode)));
    const [caption,description]=plant?scenes[mode]:[t(...captions[chapter]),t(...descriptions[chapter])];
    if(detail)$('.scene-title').textContent=caption;
    area.setAttribute('aria-label',t('概念示意图。','Conceptual illustration. ')+description);
    field.show(plant&&mode<2?'fleet':id,replay,snap,plant&&mode===1);
  }
  options.forEach((button,i)=>{
    button.onclick=()=>{
      if(mode===i)return;
      mode=i;ready=false;pausedSelection=stopped;controls();
      renderScene(false,stopped);
    };
    button.onkeydown=e=>{
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:options.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();e.stopPropagation();
      const other=options[(next+options.length)%options.length];
      other.focus();other.click();
    };
  });
  function choose(n,manual=true,init=false){
    const next=(n+stories.length)%stories.length;
    if(!init&&manual&&next===chapter){
      if(!stopped&&ready)replay.onclick();
      return;
    }
    $('figcaption').setAttribute('aria-live',manual?'polite':'off');
    if(next!==chapter)mode=0;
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
    }else{
      const link=$('.piece-title');
      link.textContent=t(...entry[1])+' ↗';
      link.href='#projects/'+id;
    }
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chapter)));
    renderScene(false,stopped||(init&&restoreFrame));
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
    renderScene(true);
  };
  root.onkeydown=e=>{
    if(viewer){
      const shift={ArrowLeft:[-76,0],ArrowRight:[76,0],ArrowUp:[0,-76],ArrowDown:[0,76]}[e.key];
      if(e.target===area&&shift){e.preventDefault();drawing.scrollBy(...shift)}
      return;
    }
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();choose(chapter+(e.key==='ArrowRight'?1:-1));
  };
  area.onpointerdown=e=>{
    if(viewer){
      if(e.pointerType==='mouse'&&e.button===0){
        start={id:e.pointerId,x:e.clientX+drawing.scrollLeft,y:e.clientY+drawing.scrollTop};
        area.setPointerCapture(e.pointerId);
      }
      return;
    }
    if(!e.isPrimary||e.button!==0){start=null;return}
    start={id:e.pointerId,x:e.clientX,y:e.clientY};
    area.setPointerCapture(e.pointerId);field.touch(e);
  };
  area.onpointerup=e=>{
    if(viewer){start=null;return}
    if(start?.id===e.pointerId){
      const x=e.clientX-start.x,y=e.clientY-start.y;
      if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)choose(chapter+(x<0?1:-1));
    }start=null;
  };
  area.onpointercancel=()=>{start=null;field.leave()};
  area.onpointermove=e=>{
    if(viewer&&start?.id===e.pointerId){drawing.scrollTo(start.x-e.clientX,start.y-e.clientY);return}
    field.touch(e);
  };area.onpointerleave=field.leave;
  const change=()=>{
    const still=reduce.matches||Boolean(halted);
    pause(still);choose(chapter,false,true);
  };
  const visibility=()=>{field.visible(visible&&!document.hidden);schedule()};
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visibility()});
  io.observe(area);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',change);
  pause(stopped);choose(chapter,false,true);
  return ()=>{if(viewer){viewer.close();viewer.onclose()}clearTimeout(timer);field.destroy();io.disconnect();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',change)};
}
