import {cloudViewer} from './particles.js?v=prism-34';
const flowLabels={
  "workspace": [
    "模拟断线与任务接管",
    "Simulate a worker handoff"
  ],
  "generation": [
    "验证建模工具调用",
    "Test a modeling request"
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
    "Rebuild a forecast input"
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
    "追踪一次更正如何生效",
    "Trace a correction through the stack"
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
   "An LLM workspace for engineers"
  ],
  [
   "工程平台",
   "Workspace"
  ],
  [
   "修改设计参数时，核对原始要求、计算依据和受影响的图纸。",
   "Check a proposed design change against its source, calculations and drawings."
  ],
  [
   "我负责工程设计大模型平台的架构与全栈开发，覆盖浏览器、桌面端和本地部署。工程师可以在同一项目里查阅规范、调整约束、比较候选方案，并从三维模型回查计算依据。平台将会话与后台任务分开管理，断线后能接续进度，执行进程失联时可由其他进程接管。提交前同时核对设计版本和任务归属，防止迟到的结果覆盖新设计。",
   "I designed and built the web, desktop and service layers of an engineering design platform. Engineers can inspect specifications, revise constraints and compare alternatives without losing the calculations behind a model. Jobs persist independently of the conversation. Reconnecting clients resume the event stream, and another worker can take over a stalled job. The service checks both revision and ownership before accepting a result."
  ],
  [
   "识别变更",
   "核对依据",
   "接续任务",
   "提交模型"
  ],
  [
   "Change",
   "Sources",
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
   "Tool use"
  ],
  [
   "根据设计约束组织计算、建模与独立复测。",
   "Connect design constraints to calculation, modeling and independent checks."
  ],
  [
   "我把大模型接入工程计算和三维建模流程。每轮对话都基于当前设计，先区分要修改的参数和必须保留的约束，再沿部件依赖关系检查影响范围。数值求解与几何生成由专用工具完成。工程师确认方案后，系统记录调用参数和输出，导出的模型可以重新打开、独立测量，并与计算结果和图纸逐项核对。",
   "I integrate language models with engineering solvers and 3D modeling tools. Each turn starts from the active design, separating requested changes from constraints that must hold. Component dependencies determine what needs recalculation. Once an engineer confirms the design, the platform records the tool calls and their outputs. Reopening the exported model for independent measurement lets reviewers compare the actual geometry with the calculation and drawing."
  ],
  [
   "解析需求",
   "调用顺序",
   "执行条件",
   "导出复测"
  ],
  [
   "Inputs",
   "Tool order",
   "Checks",
   "Measure"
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
   "Search"
  ],
  [
   "从原页定位到多条款核验，检验证据是否足以支持结论。",
   "Trace claims to source passages and test whether the evidence is sufficient."
  ],
  [
   "面对扫描件、表格和多版本规范，我把页面识别、混合检索和答案核验拆开评估。先用 OCR 识别版面，对容易误读的区域再用视觉模型复核。检索按权限和版本筛选证据，答案保留原页位置。独立实验进一步验证了多条款引用、规则适用性和证据不足时的拒答表现。",
   "I evaluate document recognition, retrieval and answer quality separately. OCR captures the page layout and a vision model rechecks ambiguous regions. Hybrid search respects permissions and revisions, with citations linked to the source page. A separate controlled study tests dependencies between clauses, version selection and abstention when the evidence is incomplete."
  ],
  [
   "原页定位",
   "补齐证据",
   "核验规则",
   "对照评测"
  ],
  [
   "Source",
   "Evidence",
   "Rules",
   "Evaluate"
  ]
 ],
 [
  "vision",
  [
   "视觉语言检索",
   "Vision–language retrieval"
  ],
  [
   "视觉检索",
   "Vision"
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
   "模型压缩与推理",
   "Compression & inference"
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
   "模型部署受检索质量、存储容量和响应时间共同约束。在 SurgClip 中，我对轻量适配器做动态 INT8 量化，分别复测检索准确率、文件大小和 CPU 推理耗时。向量索引则单独评估乘积量化的存储收益，将共享码本计入总量，明确每种压缩方法能改善哪一项部署限制。",
   "I evaluate compression against retrieval quality, storage limits and runtime on the target device. In SurgClip, I applied dynamic INT8 quantization to the adapter and measured retrieval accuracy, file size and CPU latency separately. For the vector index, I estimated the storage cost of product quantization, including shared codebooks."
  ],
  [
   "固定基线",
   "文件大小",
   "检索质量",
   "实测耗时"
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
   "多源数据与时序对齐",
   "Data quality and alignment"
  ],
  [
   "数据对齐",
   "Data"
  ],
  [
   "区分采样和结果可用的时间，还原预测时已有的数据。",
   "Reconstruct what was known at forecast time using both sample and reporting times."
  ],
  [
   "工业预测和质量分析依赖多种采样频率的设备信号、化验报告和人工补录。每条观测都保留数据来源、采样时间和实际可用时间。沿着原始读数、异常标记和特征窗口追溯，可以还原历史决策时真正具备的信息，定位回测中的时间泄漏以及补录对统计结果的影响。",
   "I prepare sensor streams, lab reports and manual entries for industrial forecasting and quality analysis. Each observation retains its source, measurement time and availability time. Tracing a feature through its aggregation window, quality flags and original readings lets me reconstruct the information available at a historical decision point and identify leakage from late or backfilled data."
  ],
  [
   "可用时间",
   "数据质检",
   "信号对齐",
   "预测回放"
  ],
  [
   "Timing",
   "Data checks",
   "Alignment",
   "Replay"
  ]
 ],
 [
  "forecast",
  [
   "多源时序预测",
   "Time-series forecasting"
  ],
  [
   "时序预测",
   "Forecast"
  ],
  [
   "对照预测曲线与后续实测值，找出误差从何时开始扩大。",
   "Compare each forecast with later readings to locate the point where they diverge."
  ],
  [
   "多步预测需要同时捕捉过程惯性和工况变化。以最近一次读数为基线，用滞后特征和滚动统计量比较岭回归与树模型。训练、选模和验证按连续时段或完整试验划分。保留每个起点的多步预测，按工况和提前量复盘误差，区分幅度偏差、转折滞后与输入信号异常。",
   "I model process delays with lagged sensor readings and rolling statistics, comparing ridge regression and tree models with a last-value baseline. I hold out continuous periods or complete trials for model selection and validation. Keeping each multistep forecast lets me separate amplitude errors, late turning points and input anomalies by operating condition and forecast horizon."
  ],
  [
   "划分数据",
   "滞后特征",
   "多步预测",
   "误差分析"
  ],
  [
   "Time split",
   "Lag",
   "Forecast",
   "Errors"
  ]
 ],
 [
  "decisions",
  [
   "生产优化与策略仿真",
   "Process optimization and simulation"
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
   "I studied two offline optimization problems. In water treatment and utility scheduling, I used rolling forecasts to compare energy, resource use and adjustment frequency under quality and equipment limits. For manufacturing, I validated a quality model on held-out batches, used differential evolution to explore the Pareto frontier of risk and adjustment cost, and tested candidates under simulated disturbances."
  ],
  [
   "候选方案",
   "质量约束",
   "扰动试验",
   "方案选择"
  ],
  [
   "Frontier",
   "Limits",
   "Stress test",
   "Selection"
  ]
 ],
 [
  "assembly",
  [
   "参数化建模与装配校验",
   "Parametric modeling and assembly"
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
   "3D workshop layouts"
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
   "生产监控与批记录全栈开发",
   "Full-stack software for production teams"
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
   "我负责生产监控和电子批记录系统的全栈开发。操作员在看板上核对现场读数，复核人在另一端审批更正，下一班接手时能查清每次变动。前端分别显示实时读数、已签记录和待审申请。后端合并多人同时发起的相同查询，写入时校验权限与版本。数据库保留原记录、修改原因和审批决定，供报表和历史查询使用。",
   "I designed and built the dashboards, APIs and data model for production monitoring and electronic batch records. Operators compare live readings with signed entries, reviewers handle corrections and the next shift can trace each decision. The service combines identical concurrent reads, checks permissions and record versions on writes, and keeps the original entry, reason and decision available for audit."
  ],
  [
   "看板查询",
   "提交更正",
   "异常处理",
   "报表核对"
  ],
  [
   "Read",
   "Submit",
   "Retry",
   "Report"
  ]
 ],
 [
  "integration",
  [
   "工业软件与系统联调",
   "Industrial software integration"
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
   "I work with site engineers to verify signal definitions, interface contracts and equipment states. A shared timeline connects application commands, device acknowledgments and sensor readings. I built a local simulator to replay operations and mode changes, isolating communication faults, execution discrepancies and process delays. Confirmed cases become regression tests after field verification."
  ],
  [
   "信号对齐",
   "接收确认",
   "响应回放",
   "现场复测"
  ],
  [
   "Signals",
   "Receipt",
   "Replay",
   "Field test"
  ]
 ],
 [
  "transfer",
  [
   "网络传输与中断恢复",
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
   "连接中断",
   "断点协商",
   "续传边界",
   "内容校验"
  ],
  [
   "In flight",
   "Resume point",
   "Continuity",
   "Integrity"
  ]
 ],
 [
  "deployment",
  [
   "工业 AI 的离线部署与交付",
   "Deploying industrial AI on site"
  ],
  [
   "部署交付",
   "Delivery"
  ],
  [
   "在隔离网络中升级一套 AI 资料助手，验证新版本并演练回退。",
   "Upgrade a local AI assistant, test it without internet access and rehearse a rollback."
  ],
  [
   "我负责工业 AI 应用的本地部署和现场交付。进场前，先根据服务器算力、驱动和网络限制确定运行配置，准备离线安装包与回退方案。到现场后，和使用人员一起从浏览器走完关键操作，再核对接口结果、重启恢复和并发负载下的响应时间。交接时，把实际安装清单、测试用例和恢复步骤交给维护团队。",
   "I deploy industrial AI applications on site. Before installation, I check server capacity, drivers and network restrictions, then prepare an offline installer and rollback plan. On site, I test key workflows with users, compare browser and API results, and check recovery and latency under load. The maintenance team receives the installed versions, repeatable tests and recovery procedures."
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
  "资料通过分层模型，生成代码与文本",
  "A document passes through model layers to produce code and text"
 ],
 [
  "文档高亮段落连接到立体装配图中的零件",
  "A highlighted passage links to an exploded assembly"
 ],
 [
  "视频关键帧与候选描述的匹配",
  "A keyframe matched to a candidate description"
 ],
 [
  "分层展开的计算模块",
  "Exploded layers of a compute module"
 ],
 [
  "多路信号在共同的采样时刻对齐",
  "Signals aligned to a common time grid"
 ],
 [
  "圆形水池的运行趋势与预测区间",
  "Circular basins with a time series and forecast band"
 ],
 [
  "工艺设备、方案权衡曲线与选定的运行点",
  "Process equipment, a trade-off curve and a selected operating point"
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
  "服务器与显示运行趋势、批记录签核状态的终端",
  "Servers and a terminal showing trends and batch approvals"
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
  "交付包、本地终端与验收清单",
  "Package, local installation and checks"
 ],
 [
  "虚拟现实头显与双手控制器",
  "VR headset and tracked controllers"
 ]
];
const captions=[
 [
  "文件、模型预览与任务进度",
  "Files, model preview and task progress"
 ],
 [
  "输入文档、模型层与生成结果",
  "Source document, model layers and output"
 ],
 [
  "从引文定位装配图中的零件",
  "Tracing a reference to an assembly part"
 ],
 [
  "视频帧与候选描述匹配",
  "Matching a frame to a caption"
 ],
 [
  "计算模块分层示意",
  "Exploded view of a compute module"
 ],
 [
  "多路信号在共同的采样时刻对齐",
  "Signals aligned to a common time grid"
 ],
 [
  "水处理池组与预测区间",
  "Water basins with a forecast interval"
 ],
 [
  "工艺设备与方案权衡曲线",
  "Process equipment and a trade-off curve"
 ],
 [
  "分解装配、轴线与尺寸标注",
  "Exploded assembly, axis and dimensions"
 ],
 [
  "车间结构剖视图",
  "Cutaway of a workshop"
 ],
 [
  "生产监控与批记录签核",
  "Production trends and batch approvals"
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
  "交付包、本地终端与验收清单",
  "Package, local installation and checks"
 ],
 [
  "虚拟现实头显与双手控制器",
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
let homeChapter=0,halted=null,homeShown=false;
export function mountGallery(root,t,initial='',detail=false,showStudy=null){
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
      automatic=false;clearTimeout(timer);controls();return;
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
    field.show(id,false,stopped||(init&&(detail||homeShown||Boolean(initial))));
    if(!detail)homeShown=true;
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
