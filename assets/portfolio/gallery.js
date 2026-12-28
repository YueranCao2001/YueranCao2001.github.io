import {cloudViewer} from './particles.js?v=prism-45';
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
   "修改设计参数时，核对原始要求、计算依据和受影响的图纸。",
   "Check a proposed design change against its source, calculations and drawings."
  ],
  [
   "我负责工程设计大模型工作台的架构与全栈开发，覆盖浏览器、桌面客户端和本地部署。工程师可以在同一项目里查阅规范、调整约束、比较方案，并从三维模型追溯计算依据。后台任务独立于会话运行，断线后可继续查看进度。即使任务中途由另一进程接管，服务端也会核对设计版本和提交权限，防止过期结果覆盖新设计。",
   "I designed and built an LLM workspace for engineering teams, including the web and desktop clients and the services that run on site. Engineers can compare alternatives and trace dimensions in a 3D model back to their calculations. Jobs run independently of the chat. A browser can reconnect, and another worker can take over a stalled job. The server checks both job ownership and design revision before saving a result."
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
   "根据设计约束组织计算、建模与独立复测。",
   "Connect design constraints to calculation, modeling and independent checks."
  ],
  [
   "一次尺寸变更可能影响多个零件。工作台先从对话中提取变更要求，区分可调参数和固定约束，再沿装配关系找出需要重算的部件。大模型负责选择和编排工具，数值求解与几何生成交给专用程序。工程师确认方案后，系统记录每次调用的输入和输出，并重新读取导出的三维模型，独立测量关键尺寸，与计算结果和图纸核对。",
   "One dimension change can affect several parts. I connected a language model to engineering solvers and 3D modeling tools so it can identify fixed constraints, trace dependencies and select the right calculation for each component. After the engineer approves a design, the system records each tool call and independently measures the exported geometry against the calculations and drawings."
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
   "文档智能与检索增强生成",
   "Document intelligence and RAG"
  ],
  [
   "知识检索",
   "Retrieval"
  ],
  [
   "定位原文，交叉核对相关条款，判断证据能否支持结论。",
   "Trace claims to source passages and test whether the evidence is sufficient."
  ],
  [
   "一条技术结论可能同时依赖表格、正文和例外条款。我把文档解析、检索和答案核验分开评估。OCR 提取扫描页内容，视觉模型复核易误读区域。检索先按权限与版本限定资料，再结合关键词和语义匹配定位原文。回答中的引用可以逐条回到原页核对。独立实验还检查了条款冲突或证据不足时，系统能否指出分歧并暂缓作答。",
   "A technical answer may depend on a table, a paragraph and an exception in another document. My pipeline uses OCR for scanned pages and a vision model to check ambiguous regions. It filters sources by permission and version before combining keyword and semantic search. Each citation leads back to its source page. Separate tests cover conflicting rules and cases where the evidence is insufficient to answer."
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
   "视觉语言检索",
   "Vision–language retrieval"
  ],
  [
   "图文检索",
   "Image–text"
  ],
  [
   "按画面与文字的相似度排序，找出最符合视频帧的描述。",
   "Rank candidate descriptions by how closely they match a video frame."
  ],
  [
   "作为 SurgClip 第一作者，我建立了视频关键帧与阶段标注索引，训练轻量适配器调整 CLIP 特征，研究模型能否区分画面相似、语义不同的阶段。实验固定视频帧和候选描述，逐帧分析适配前后的排名变化。另以短标签检查阶段混淆，并用亮度变化与模糊扰动初步考察模型稳定性。",
   "As first author of SurgClip, I indexed video keyframes against phase annotations and trained a lightweight CLIP adapter to distinguish visually similar phases. I held frames and candidate descriptions fixed to measure changes in rank, ran separate tests with short labels to identify phase confusions and explored sensitivity to brightness changes and blur."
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
   "模型压缩后，分别测量准确率、文件大小和实际推理耗时。",
   "Measure accuracy, file size and inference time on the target hardware after compression."
  ],
  [
   "在 SurgClip 中，我分别测量了模型压缩对检索质量、存储占用和 CPU 延迟的影响。动态 INT8 量化让适配器文件缩小了 74.7%，但同一台 CPU 上的单次调用耗时增至原来的 3.39 倍。向量索引另用乘积量化评估，计算存储收益时计入共享码本，避免高估小规模索引的压缩效果。",
   "A smaller model can run more slowly. In SurgClip, dynamic INT8 quantization reduced the adapter file size by 74.7%, yet each call took 3.39 times as long on the same CPU. I measured retrieval quality separately and evaluated product quantization for the vector index, counting the shared codebook in the storage cost."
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
   "Time alignment of multiple data sources"
  ],
  [
   "数据对齐",
   "Alignment"
  ],
  [
   "区分采样和结果可用的时间，还原预测时已有的数据。",
   "Reconstruct what was known at forecast time using both sample and reporting times."
  ],
  [
   "设备信号、化验报告与人工补录的时间含义不同。建立特征窗口时，我分别记录采样时间和数据实际可用的时间。回测只读取预测当时已经收到的信息，并保留原始读数和异常标记。这样可以查出哪些补录改变了历史统计量，避免用事后信息高估预测能力。",
   "A lab sample may be collected before a forecast and reported hours later. My data pipeline tracks both timestamps alongside sensor readings and manual entries. Each backtest reconstructs only the observations available at the decision point. Source readings and quality flags make it possible to trace how late entries changed a feature."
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
   "多源时序预测",
   "Multi-source time-series forecasting"
  ],
  [
   "时序预测",
   "Forecasting"
  ],
  [
   "对照预测曲线与后续实测值，找出误差从何时开始扩大。",
   "Compare each forecast with later readings to locate the point where they diverge."
  ],
  [
   "多步预测需要同时捕捉过程惯性和工况变化。以最近一次读数为基线，用滞后特征和滚动统计量比较岭回归与树模型。训练、选模和验证按连续时段或完整试验划分。保留每个起点的多步预测，按工况和提前量复盘误差，区分幅度偏差、转折滞后与输入信号异常。",
   "Process delays and changes in operating conditions affect forecasts at different horizons. I use lagged readings and rolling statistics to compare ridge regression and tree models against the last observed value. Training and evaluation use separate time blocks or entire trials. Reviewing each forecast against later readings distinguishes errors in magnitude, late turning points and bad inputs."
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
   "生产优化与策略仿真",
   "Process optimization and strategy simulation"
  ],
  [
   "策略仿真",
   "Simulation"
  ],
  [
   "筛选满足运行限制的方案，比较质量风险、资源消耗和调节代价。",
   "Compare quality risk, resource use and adjustment costs across feasible operating plans."
  ],
  [
   "在水处理与公用工程调度中，结合滚动预测和约束优化，在水质和设备限制内比较能耗、资源用量和调节频率。制造质量研究则用完整留出批次验证预测模型，结合差分进化与帕累托前沿分析质量风险和调节成本，再通过扰动仿真检验候选方案的稳定性。两项研究均在离线环境中完成。",
   "Two offline studies examined the cost of operating within physical limits. For water treatment and utility scheduling, rolling forecasts informed plans that met quality and capacity constraints. For manufacturing, I validated quality predictions on held-out batches and used differential evolution to explore the trade-off between risk and adjustment cost. Simulated disturbances tested which plans remained feasible."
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
   "参数化建模与装配校验",
   "Parametric modeling and assembly verification"
  ],
  [
   "装配校验",
   "Assembly"
  ],
  [
   "调整尺寸后，检查零件配合和间隙，核对关联图纸与物料清单。",
   "Inspect fit and clearance after a dimension change, then check the drawings and parts list."
  ],
  [
   "参数化模型把零件尺寸、相对位置和装配约束关联起来。通过分解视图识别配合面，在剖面上检查间隙与干涉，再追踪尺寸修改对关联件和交付文件的影响。支持版本管理的项目以修订号关联计算书、模型、图纸和物料清单，供工程师比对差异、签审和交付。",
   "I parameterize dimensions, positions and assembly constraints so the geometry updates with each design change. Exploded views reveal mating surfaces, and sections expose clearance or interference. I trace those changes into related parts and release documents. In versioned projects, calculations, models, drawings and bills of materials share a revision for comparison and sign-off."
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
   "车间布局与三维可视化",
   "3D visualization of workshop layouts"
  ],
  [
   "三维车间",
   "3D layouts"
  ],
  [
   "切换图层和剖面，检查设备布局中的遮挡与空间冲突。",
   "Use layers and section views to check sightlines and clearances on the workshop floor."
  ],
  [
   "设计人员和现场团队可以在我开发的交互式三维环境中共同评审厂房布局、设备配合与检修空间。整厂视图用于识别遮挡和通行瓶颈，局部剖切用于核对空间冲突。渲染端批量绘制静态几何体，减少绘制调用，同时保留分层显隐、视角切换与局部测量能力。",
   "I built interactive 3D views for design and site teams to review equipment layouts, access routes and maintenance space in a shared model. Reviewers can isolate layers, change viewpoints and cut local sections to investigate conflicts. I batch compatible static geometry to reduce draw calls while preserving the controls needed to inspect individual areas."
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
   "生产监控与电子批记录系统",
   "Production monitoring and electronic batch records"
  ],
  [
   "全栈系统",
   "Full stack"
  ],
  [
   "沿一条生产记录，查看前端界面、后端接口和数据库如何协作。",
   "Trace a production record through the browser, application service and database."
  ],
  [
   "现场读数可能已经改变，批记录仍保留签核时的数值，而更正申请还在等待审批。我负责生产监控与电子批记录系统的全栈开发。前端分别呈现三种状态，后端合并并发的相同查询，写入前校验权限与版本。原值、修改理由和审批结果都保留在历史记录中，下一班可以还原每次变更。",
   "A live reading, a signed batch record and a pending correction can all show different values. I built the dashboards, APIs and data model that keep those states distinct. The service coalesces concurrent reads and checks roles and versions on writes. Each correction preserves the original value, the reason for the change and the reviewer’s decision so the next shift can reconstruct what happened."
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
   "工业软件与设备联调",
   "Industrial software and equipment integration"
  ],
  [
   "系统联调",
   "Integration"
  ],
  [
   "对照指令、设备应答与现场读数，定位偏差发生的环节。",
   "Compare commands, acknowledgments and sensor readings to pinpoint discrepancies."
  ],
  [
   "现场联调时，与工程师核对信号定义、接口约定和设备状态，把应用指令、设备应答与传感器反馈对齐到同一时间轴。通过本地模拟器回放操作、切换模式和复现异常，区分通信故障、执行状态偏差和工艺时滞。修复后按原流程现场复测，将确认过的故障条件纳入发布回归测试。",
   "A device can acknowledge a command before the process responds. I align application commands, device replies and sensor data to locate the first discrepancy. Replaying the same inputs in a local simulator helps separate communication faults from execution errors and process delays. Once a fix passes on-site verification, the fault becomes a regression test."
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
   "文件传输与断点续传",
   "Resumable file transfer"
  ],
  [
   "网络传输",
   "Transfer"
  ],
  [
   "断线后从上次中断的位置继续传输，完成后校验文件。",
   "Resume an interrupted transfer from the last saved position and verify the completed file."
  ],
  [
   "我在多线程 TCP 文件服务中实现了断点续传与完整性校验。连接中断后，应用根据接收端连续写入的字节数恢复传输，核对续传边界是否重复或遗漏，再独立验证文件长度和内容。在两台 Linux 虚拟机之间分别测试大文件与多文件目录的中断恢复。",
   "I implemented resumable transfers and integrity checks in a multithreaded TCP file service. Recovery uses the receiver’s contiguous write offset, with checks for duplicate or missing bytes at the boundary. I tested interrupted transfers of large files and multi-file directories between Linux virtual machines, verifying both the length and contents of the results."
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
   "工业 AI 系统离线部署与交付",
   "Offline deployment of industrial AI systems"
  ],
  [
   "部署交付",
   "Deployment"
  ],
  [
   "在隔离网络中升级一套 AI 资料助手，验证新版本并演练回退。",
   "Upgrade a local AI assistant, test it without internet access and rehearse a rollback."
  ],
  [
   "在网络受限的现场，部署前先核对服务器算力、驱动与软件依赖，把模型、索引和运行环境打成可离线安装的版本，同时准备回退方案。安装后，与使用人员从浏览器走完关键流程，核对接口结果，测试重启恢复和并发响应。验收时将实际安装版本、复测用例和恢复步骤交给维护团队。",
   "For sites with limited connectivity, I verify hardware and driver compatibility, package the models, indexes and runtime for offline installation and prepare a rollback plan. On site, operators test key workflows in the browser while I verify API results, restart recovery and response times under load. The maintenance team receives the installed version list, repeatable tests and recovery steps."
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
   "虚拟现实与实时交互",
   "Real-time interaction in VR"
  ],
  [
   "VR 交互",
   "VR"
  ],
  [
   "在头显中验证手柄操作与场景反馈是否一致。",
   "Check that each controller action produces the intended response in the headset."
  ],
  [
   "我在 OpenGL 中实现层级建模、纹理映射与视点控制，在 Unity VR 原型中将手柄输入映射到场景导航、抓取和合成。验证交互时，把输入事件、坐标变换、物体状态和头显画面逐步对照，定位抓取偏移、操作范围与可见反馈不一致等问题。",
   "I implemented scene hierarchies, texture mapping and camera controls in OpenGL. In a Unity VR prototype, I connected controller input to navigation, grabbing and crafting. To investigate interaction problems, I trace input events through spatial transforms and object state to the headset view, checking whether visible placement agrees with the active interaction region."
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
  "工作台中的文件列表、模型预览与任务进度",
  "Workspace with a file list, model preview and task progress"
 ],
 [
  "大模型解析设计要求，调用建模工具生成带尺寸标注的三维零件",
  "A language model interprets the design requirements and calls a CAD tool to generate a dimensioned part"
 ],
 [
  "检索命中的段落和表格行分别标为 1 和 2，答案中的两处引用与原文编号一一对应。",
  "A search retrieves a paragraph and a table row. Citations 1 and 2 in the answer match the numbered sources."
 ],
 [
  "视频帧与七条描述匹配，正确描述位列第三",
  "Seven candidate descriptions ranked for one frame, with the reference in third place"
 ],
 [
  "分层展开的计算模块",
  "Exploded layers of a compute module"
 ],
 [
  "两种采样频率与延迟到达的报告",
  "Two sampling rates and a delayed report"
 ],
 [
  "水处理过程的八步预测示例。实测值在第 3 步达到峰值，预测峰值出现在第 5 步。",
  "In this eight-step water treatment example, the measured value peaks at step 3 and the forecast peaks at step 5."
 ],
 [
  "六组方案的风险与成本，扰动后选出符合约束的最低成本方案",
  "Cost and risk across six operating plans, with the lowest-cost feasible plan after a disturbance highlighted"
 ],
 [
  "分解装配、轴线与尺寸标注",
  "Exploded assembly, axis and dimensions"
 ],
 [
  "三维厂房的剖切面与线框",
  "Cutaway and wireframe of a 3D structure"
 ],
 [
  "终端通过应用服务读写数据库，展示生产趋势与批记录签核状态",
  "A terminal, application server and database for production trends and batch approvals"
 ],
 [
  "控制柜与操作终端之间的双向信号",
  "Signals between a cabinet and a terminal"
 ],
 [
  "分块文件传输与中断恢复",
  "File blocks and a resumed transfer"
 ],
 [
  "隔离网络中的双版本部署、验收与回退",
  "Two local releases, acceptance checks and rollback on an isolated network"
 ],
 [
  "虚拟现实头显与双手控制器",
  "VR headset and tracked controllers"
 ]
];
const captions=[
 [
  "设计文件、三维预览与任务进度",
  "Design files, 3D preview and task progress"
 ],
 [
  "设计参数解析与三维建模",
  "Design parameters and 3D modeling"
 ],
 [
  "文档检索与引文溯源",
  "Evidence retrieval and citation tracing"
 ],
 [
  "视频帧与候选描述的匹配排序",
  "Caption ranking for a video frame"
 ],
 [
  "计算模块分层结构",
  "Exploded view of a compute module"
 ],
 [
  "多源信号采样与报告延迟",
  "Sampling rates and reporting delays"
 ],
 [
  "水处理过程多步预测",
  "Multi-step forecasting in water treatment"
 ],
 [
  "工况扰动下的风险与成本权衡",
  "Risk and cost under process disturbances"
 ],
 [
  "装配分解图与尺寸标注",
  "Exploded assembly with dimensions"
 ],
 [
  "车间结构剖视图",
  "Workshop cross section"
 ],
 [
  "生产监控与批记录审批",
  "Production monitoring and batch approval"
 ],
 [
  "控制指令与设备反馈",
  "Control commands and device feedback"
 ],
 [
  "文件分块与传输恢复",
  "File chunking and transfer recovery"
 ],
 [
  "离线升级、验收与回退",
  "Offline upgrade, acceptance testing and rollback"
 ],
 [
  "虚拟现实头显与手持控制器",
  "VR headset and motion controllers"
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
