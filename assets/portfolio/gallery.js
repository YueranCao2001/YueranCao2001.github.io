import {cloudViewer} from './particles.js?v=prism-100';
import {controlIcon} from './control-icons.js?v=prism-99';
export const checkLabels={
  assembly:['打开设计工作台','Open design workspace'],
  integration:['比较联合达标率','Compare joint pass rates'],
  retrieval:['查看文档审读耗时','Review processing times'],
  systems:['测试并发写入','Test concurrent writes']
};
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
   "用自然语言提出设计变更，试算尺寸，核对受影响的零件、图纸和物料。",
   "Propose a design change in plain language, calculate dimensions and review affected parts, drawings and materials."
  ],
  [
   "我为工程设计团队开发了 Web 和桌面端大模型工作台。工程师提出变更时，模型列出拟修改的参数、必须保留的约束和原文依据。工程师确认后，求解器比较用料、净空与刚度，工作台叠加显示两版几何，列出需要复算的部件和受影响的图纸。后台建模在隔离副本中执行，断线后可以继续跟踪原任务，过期结果无法覆盖新设计。",
   "I built a web and desktop LLM workspace for engineering design. For each change, the model identifies requested edits, fixed constraints and their sources. After an engineer confirms the inputs, a solver compares material use, clearance and stiffness. Engineers can overlay revisions and see which parts need recalculation and which drawings are affected. CAD jobs run on isolated copies. Users can reconnect to a running job, and stale results cannot overwrite a newer design."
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
   "工程智能体与工具编排",
   "Engineering agents and tool orchestration"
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
   "智能体把自然语言要求转成带单位的参数与约束。如有歧义，先向工程师确认。互不依赖的规范查询和试算可并行执行，求解器负责计算，模型解释依据。支座示意图中，求解器算出的底板宽度与图纸标注一致。交互图解以轴孔配合为例，逐步核对输入、工具依赖和变更授权，最后在导出模型上量取孔径，复核间隙是否符合设计要求。",
   "The agent translates a request into a set of constraints and parameters with explicit units. It asks the engineer to resolve ambiguities before running independent queries and calculations in parallel. The solver computes the dimensions and the model explains which constraints determined them. In the bracket example, the calculated base width matches the dimension on the drawing. The interactive shaft-and-bore example checks inputs, tool dependencies and approval before verifying the clearance in the exported model."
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
   "工程知识库与 RAG",
   "Engineering knowledge bases and RAG"
  ],
  [
   "知识检索",
   "Retrieval"
  ],
  [
   "从技术文档搭建知识库，按权限和版本检索条款，核对回答中的每一处引用。",
   "Build a knowledge base from technical documents, retrieve authorized revisions and verify each citation."
  ],
  [
   "我搭建了内网共享和单机离线两种工程知识库。跨页表格按行列配对，保留表头、单位与原页位置。系统按适用对象和生效版本核对修订，遇到缺行或数值冲突时保留原文供复核。检索先校验权限，再合并关键词与向量搜索结果并重排。工程师可从答案回到原页，核对条款、例外及适用条件。",
   "I built a shared engineering knowledge base and an offline edition. I matched rows and columns across page breaks and retained headers, units and source locations. The system checks which components each revision covers and preserves the source when rows are missing or values conflict. Search applies access controls before merging and reranking keyword and vector matches. Engineers can open the cited page to review a rule and its exceptions."
  ],
  [
   "原文定位",
   "补全证据",
   "规则判断",
   "对照评测"
  ],
  [
   "Sources",
   "Evidence",
   "Rules",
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
   "SurgClip 的 INT8 适配器文件比 FP32 版本小 74.7%，但在同一台 CPU 上，单次调用耗时是原来的 3.39 倍。评估压缩方案时同步复测检索精度，估算向量存储开销时计入乘积量化的共享码本。另一次本地大模型压测固定平均请求速率，分别测量排队与推理时间，定位突发流量下的延迟来源。",
   "SurgClip’s INT8 adapter was 74.7% smaller than the FP32 version but took 3.39 times as long per call on the same CPU. I also retested retrieval accuracy. In a separate storage estimate for compressed embeddings, I included the shared product quantization codebook. To diagnose latency spikes in a local LLM service, I held the average request rate constant and measured queueing and inference time separately."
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
   "采样时间决定检测结果属于哪个批次、哪道工序，报告时间决定预测模型何时能用到这条结果。回测时，我按每个预测时点还原当时可获得的数据。将不同频率的设备信号按时间窗口对齐，保留原始读数、来源和异常标记，便于监控端提示数据过期，也能在历史回放中追查迟报与补录对统计结果的影响。",
   "Collection time links a measurement to its batch and process step. Report time determines when a forecast can use that result. I reconstruct the data available at each forecast cutoff and align signals sampled at different rates within a common time window. Keeping raw readings, sources and quality flags lets operators spot stale values and analysts trace how late reports or corrections changed historical totals."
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
   "对照实测与预测曲线，分别检查峰值大小和出现时间，判断预警能否留出调整时间。",
   "Compare observed and predicted peaks in both value and timing to check how much warning an operator gets."
  ],
  [
   "预测曲线即使贴近实测值，峰值出现得太晚也会错过调整时机。示例中，实测值在第 3 步达到峰值，预测峰值却出现在第 5 步。我按工况和预测步长比较趋势模型、机理模型和沿用末次读数的基线，同时核对预警提前量和稳定工况下的误报。化验间隔较长时，通过水量、热量和组分平衡估计中间状态，再用后续实测值验证。",
   "A forecast can be close in value yet place a peak too late for operators to respond. In the example, the measured value peaks at step 3, while the forecast peaks at step 5. I compare trend and physical models against the last reading by operating condition and horizon. I also check warning time and false alarms during steady operation. Between lab samples, I estimate process state from water, heat and component balances and check it against later measurements."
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
   "在制造仿真中，我按完整批次留出验证集，检验质量模型的预测误差，再改变负荷，检查候选方案能否同时满足质量和产量要求。图中横轴是成本，纵轴是风险。每对上下相连的点表示同一方案在负荷变化前后的风险。虚线标出风险上限，圆环标出扰动后仍符合要求且成本最低的方案。在相同负荷下回放调度策略时，有的方案估算电耗更低，越限时间却更长。若无可行方案，系统保留预测并指出违反的约束，暂停给出调节建议。",
   "I tested the quality model on held-out batches in a manufacturing simulation, then varied the load to check which plans met both quality and throughput targets. The chart plots cost horizontally and risk vertically. Each pair of points shows one plan before and after the load changes. The dashed line marks the risk limit. The ring identifies the cheapest plan that still meets it. At the same load, some simulated schedules used less energy but kept the process outside its limits longer. If none is feasible, the console shows the forecast and violated constraints and withholds a recommendation."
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
   "核对原始模型、物料清单和接口条件后，我把设计任务分成四类，分别支持直接复用、基于已有模型改型、局部新件设计和独立试制。图中的环件厚度变化会影响相邻零件的配合。程序沿装配轴线定位受影响的配合面，独立测量导出模型，复核间隙和干涉。我还从原生 CAD 装配读回完整质量，复算自重载荷，再与同一修订的图纸标注核对。",
   "I checked source models, bills of materials and interfaces to distinguish four design paths. Engineers can reuse a verified design, adapt a reference model, design a new component or prototype a new assembly. Changing the highlighted ring’s thickness affects the fit of adjacent parts. The system traces the mating faces along the assembly axis and independently measures the exported geometry for clearance and interference. I also recalculated self-weight from the full CAD assembly mass and checked the drawing for the same revision."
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
   "评审车间布局时，我用逐层剖切和净空测量核对设备安装、通行与检修空间。为支持大型装配中的单件选取，Web Worker 在解析几何、合并网格时保留每个三角面与原零件的映射。点选时先用包围盒筛选候选零件，再精确计算交点，工程师可从总图定位到待复核的零件。",
   "In workshop layout reviews, I use section views and clearance measurements to check space for installation, access and maintenance. Engineers need to select individual parts even after mesh merging. A Web Worker parses the geometry and merges meshes while preserving the mapping from each triangle to its part. When an engineer clicks, the viewer filters candidates by bounding box, then computes the exact intersection to identify the part."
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
   "我开发了生产监控与电子批记录系统，把设备读数、人工录入和化验结果关联到工序交接。定时采集和人工补录可能同时发生，服务端在写入时重新核对记录状态，保护已填值和已签记录。更正数据时，系统追溯哪些交接明细用过原值，只要求相关明细重新签收，保留原始读数和历史签名。",
   "I built a production monitoring and batch record system that links instrument readings, operator entries and lab results to handoffs between process steps. Scheduled reads can overlap with operator edits. The service checks record state again at write time to protect existing values and signed records. After a correction, it reopens only the handover items that used the original value, preserving the original reading and signatures."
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
   "我负责车间十余套装置的自动化改造，按设备依赖分批接入统一中控平台。一套装置失联时，依赖其反馈的调节暂停，独立回路继续运行。单套装置的多回路联调分别核对指令应答、执行器输出和过程响应。针对三个耦合单元，我设计了联调工况，用模拟数据验证联合验收逻辑，比较越限时段的重叠程度如何影响同时达标率和连续越限时长。",
   "I lead an automation upgrade across more than ten process units, integrating them in stages based on equipment dependencies. If one unit disconnects, independent loops keep running. During multi-loop commissioning on one unit, I checked command acknowledgments, actuator outputs and process responses separately. For three coupled units, I designed commissioning scenarios and tested the joint acceptance logic in simulation. I varied the overlap between excursions to measure its effect on the joint pass rate and the longest continuous violation."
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
   "断线时，发送端的进度可能领先于接收端实际写入的位置。在多线程 TCP 文件服务中，我以接收端连续写入的字节数确定重连后的续传位置。图中接收端已经写入前两块，重连后从第三块开始。测试覆盖两台 Linux 虚拟机之间的大文件与多文件目录传输。恢复后逐个核对文件长度和内容，验证整批数据的完整性。",
   "When a connection drops, the sender may have transmitted more bytes than the receiver has written. I designed the multithreaded TCP service to resume from the first byte the receiver still needs. The receiver reports the length of the contiguous data already written. In the example, that means keeping the first two blocks and resuming at the third. I interrupted large file and directory transfers between two Linux VMs, checked for gaps and duplicates at the boundary, then verified each file’s length and contents."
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
   "我为工程设计和生产监控软件设计了离线安装与故障恢复流程。升级程序按清单校验变更文件，记录进度并保留上一版。新版本启动后，桌面端分别检查模型、资料索引和后台任务是否就绪。我模拟写入中断、文件缺失和系统重启，验证回退后软件能否恢复运行、用户修改的资料能否保留。",
   "I built offline installation, diagnostic and recovery workflows for engineering design and production monitoring software. The desktop application checks models, indexes and background jobs independently. The updater verifies changed files against a manifest, retains the prior release and records progress. I tested recovery after interrupted writes, incomplete files and restarts, checking that the application returned to a working version without overwriting user edits."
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
  "工作台以机械臂装配为例，左侧列出设计文件，中间标注模型尺寸，右侧同步显示校核结果与建模进度。",
  "A workspace shows design files, a dimensioned robot-arm assembly and a linked panel for validation and modeling progress."
 ],
 [
  "自然语言要求和规范汇入求解器，三项约束校核通过后，试算尺寸 96 与支座底板的标注相互核对。",
  "A request and a specification feed a solver. After three constraint checks, the computed value of 96 is matched to the bracket base dimension."
 ],
 [
  "段落和表格分块入库，关键词与向量检索汇合后重排，回答中的两条引文分别指向原文段落和表格行。",
  "A passage and a table enter the index. Keyword and vector matches merge and are reranked. Two citations trace the answer back to the source paragraph and table row."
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
  "五个零件沿同一轴线展开，中央环件高亮显示。",
  "Five parts separate along a common axis. The center ring is highlighted."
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
  "高亮的数据块落在接收端的续传位置，两侧清单分别标出待传文件的内容和接收端已写入的部分。",
  "A highlighted block marks where transmission resumes. The two checklists show the source data and the blocks written by the receiver."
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
  "装配预览与尺寸校核",
  "Assembly preview and dimensional checks"
 ],
 [
  "约束求解与尺寸复核",
  "Constraint solving and dimension checks"
 ],
 [
  "混合检索与引文溯源",
  "Hybrid search and citation tracing"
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
  "沿轴线分解装配",
  "Exploded view along the assembly axis"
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
      <button class="reform" type="button" title="${t('重播粒子成形','Replay formation')}" aria-label="${t('重播粒子成形','Replay formation')}">${controlIcon('replay')}</button>
    </div>
    <figcaption aria-live="off" aria-atomic="true">
      <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">${controlIcon('previous',20)}</button>
      ${detail?'<span class="scene-title"></span>':'<a class="piece-title" href="#projects"></a>'}
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">${controlIcon('next',20)}</button></div>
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
    modal.innerHTML='<div class="hall-tools"><strong></strong><button type="button" class="hall-zoom" aria-pressed="false"></button><button type="button" autofocus class="hall-close" aria-label="'+t('关闭大图','Close expanded view')+'">'+controlIcon('close',20)+'</button></div>';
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
  const controlOptions=options.map(button=>button.textContent);
  const designOptions=[t('原始截面','Original'),t('只读预演','Preview'),t('装配模型','Assembly')];
  const designs=[
    ['sectionBase',t('原设计 · 翼缘宽度指数 100','Original · Width index 100'),
      t('工作台以工字型材原有的翼缘宽度为基准，宽度指数为 100。右侧是原图的截面和已核对的两项记录。','The original flange width of the I-section sets the baseline index of 100. The drawing on the right shows the original cross section and two completed checks.')],
    ['sectionTrial',t('预演 · 翼缘加宽 20%','Preview · Width +20%'),
      t('上下翼缘沿中心线对称加宽 20%，腹板厚度与截面高度不变。右侧图纸标出两项待复核记录。试算不改动已保存的设计。','Each flange is 20% wider, with equal extensions on both sides. Web thickness and section height stay fixed. The drawing flags two checks for review. The saved design is unchanged.')],
    ['workspace',t('装配示例 · 模型与校验项','Assembly example · Model checks'),t(...descriptions[0])]
  ];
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
    const design=detail&&id==='workspace';
    if(panel){
      panel.hidden=!(plant||design);
      if(!panel.hidden){
        panel.setAttribute('aria-label',design?t('工程设计工作台视图','Engineering workspace views'):t('中控示意图视角','Control system views'));
        const labels=design?designOptions:controlOptions;
        options.forEach((b,i)=>{if(b.textContent!==labels[i])b.textContent=labels[i]});
      }
    }
    if(enlarge)enlarge.hidden=!plant;
    options.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===mode)));
    const [caption,description]=plant?scenes[mode]:design?designs[mode].slice(1):[t(...captions[chapter]),t(...descriptions[chapter])];
    if(detail)$('.scene-title').textContent=caption;
    area.setAttribute('aria-label',t('概念示意图。','Conceptual illustration. ')+description);
    field.show(design?designs[mode][0]:plant&&mode<2?'fleet':id,replay,snap,plant&&mode===1);
  }
  options.forEach((button,i)=>{
    button.onclick=()=>{
      if(mode===i)return;
      clearTimeout(timer);automatic=false;
      mode=i;ready=false;pausedSelection=stopped;controls();
      renderScene(false,stopped);
    };
    button.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:options.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();e.stopPropagation();if(e.repeat)return;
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
      if(location.hash!==hash){
        // WebKit limits history writes during rapid navigation. Keep controls usable.
        try{history.replaceState(history.state,'',hash)}catch(err){if(err.name!=='SecurityError')throw err}
      }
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
      jump.innerHTML='<a class="flow-link" href="'+target+'">'+t(...flowLabels[id])+controlIcon('down',16)+'</a>';
      const check=id==='workspace'?'assembly':id;
      if(checkLabels[check]){
        const link=document.createElement('a');
        link.href='#projects/'+check+'/check';
        link.className='check-link';
        link.innerHTML=t(...checkLabels[check])+controlIcon(id==='workspace'?'next':'down',16);
        jump.append(link);
      }
      const source=parent.closest('.work-catalog').querySelector('.flow-source');
      source.replaceChildren();
      if(repo||id==='vision'||id==='efficiency'){
        const link=document.createElement('a');
        link.href=repo?'https://github.com/YueranCao2001/'+repo:'#surgclip';
        if(repo){link.target='_blank';link.rel='noopener noreferrer'}
        link.textContent=({retrieval:t('引文核验实验','Citation tests'),decisions:t('约束优化','Constrained optimization'),immersive:t('VR 原型','VR prototype'),graphics:t('图形学项目','Graphics project'),vision:t('论文与评估','Paper & evaluation'),efficiency:t('实验与计时','Study & timings'),forecast:t('预测实验','Forecast study'),transfer:t('文件传输项目','Transfer project')})[id]+' ↗';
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
    motion.innerHTML=controlIcon(value?'play':'pause',16);
    controls();
    field.pause(value);schedule();
  }
  groups.forEach((b,i)=>{
    b.onclick=()=>choose(lastInGroup[i]);
    b.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
      e.preventDefault();if(e.repeat)return;
      const next=(i+(e.key==='ArrowRight'?1:groups.length-1))%groups.length;
      choose(lastInGroup[next]);groups[next].focus();
    };
  });
  buttons.forEach((el,i)=>{
    el.onclick=()=>choose(i);
    el.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const n={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[e.key];
      if(n===undefined)return;
      e.preventDefault();if(e.repeat)return;choose(n);buttons[chapter].focus();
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
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(viewer){
      const shift={ArrowLeft:[-76,0],ArrowRight:[76,0],ArrowUp:[0,-76],ArrowDown:[0,76]}[e.key];
      if(e.target===area&&shift){e.preventDefault();drawing.scrollBy(...shift)}
      return;
    }
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();if(e.repeat)return;choose(chapter+(e.key==='ArrowRight'?1:-1));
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
  const io=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;visibility()});
  io.observe(area);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',change);
  pause(stopped);choose(chapter,false,true);
  return ()=>{if(viewer){viewer.close();viewer.onclose()}clearTimeout(timer);field.destroy();io.disconnect();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',change)};
}
