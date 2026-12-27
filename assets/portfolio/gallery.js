import {cloudViewer} from './particles.js?v=prism-34';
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
   "把技术资料检索、工程计算和三维建模接入同一个大模型工作台。模型从文档中提取参数并标明出处，计算和建模由专用工具执行。参数冲突时交由工程师确认。耗时任务支持断线重连，结果写入前再核对设计版本，避免旧计算影响已经修改的图纸。",
   "I built an engineering workspace that connects document retrieval, calculations and 3D modeling. The language model identifies parameters and their sources. Dedicated tools run the calculations and build the geometry. Engineers resolve conflicting inputs. Long jobs survive a disconnected session, and a revision check keeps results tied to the design that produced them."
  ],
  [
   "提取参数",
   "拦截冲突",
   "接续进度",
   "校验写入"
  ],
  [
   "Extract",
   "Review",
   "Resume",
   "Commit"
  ]
 ],
 [
  "generation",
  [
   "大模型生成与验证",
   "Generating and verifying model outputs"
  ],
  [
   "大模型生成",
   "Generation"
  ],
  [
   "核对技术文稿的引文，测试生成的代码，逐项检查抽取的数据。",
   "Verify citations in drafts, test generated code and check extracted values against the source."
  ],
  [
   "技术写作、代码生成和信息抽取各有不同的验证标准。我把文稿拆成可以核实的陈述，逐条对照引文，用可重复执行的测试检查生成代码。对结构化结果，分别统计漏填、误填和无依据补全，再判断该改进上下文、输出约束还是训练样本。",
   "For technical drafts, I check individual claims against their sources. Generated code has to pass repeatable tests. For structured extraction, the evaluation separates omissions, incorrect values and unsupported additions. These distinctions help determine whether to change the context, constrain the output or revise the training examples."
  ],
  [
   "阅读记录",
   "起草简报",
   "核对原文",
   "修订简报"
  ],
  [
   "Sources",
   "Draft",
   "Check",
   "Revise"
  ]
 ],
 [
  "retrieval",
  [
   "知识检索与引文核验",
   "Document retrieval and citation checks"
  ],
  [
   "知识检索",
   "Search"
  ],
  [
   "从引文回到原始资料，核对版本和适用条件。",
   "Follow a citation back to the source to verify the revision and when it applies."
  ],
  [
   "技术问答要能追溯到当前用户有权查阅、且适用于该问题的原文。文档解析时保留页码和段落位置，检索时按权限与版本筛选。我以 BM25 为基线评估语义检索和重排，分开检查关键段落能否召回、引文能否支持结论，以及证据不足时系统能否拒答。",
   "A technical answer needs an applicable source the reader can inspect. The retrieval pipeline preserves page and passage locations and filters documents by permission and revision. I benchmarked semantic retrieval and reranking against BM25, checking passage recall, citation support and whether the system withheld answers when evidence was missing."
  ],
  [
   "查询规格",
   "筛选资料",
   "核对条款",
   "回答问题"
  ],
  [
   "Search",
   "Filter",
   "Check",
   "Answer"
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
   "研究视觉语言模型进入专业领域后，能否分辨画面相似、语义不同的阶段。在 SurgClip 中，我为 CLIP 训练了轻量适配器，固定视频帧和七条候选描述，对照适配前后的检索排名。另一组实验改用阶段短名称，分析哪些阶段最容易混淆。",
   "Similar images can represent different stages of a procedure. For SurgClip, I trained a lightweight CLIP adapter and measured how adaptation changed the rank of the correct description for each frame. Keeping the frames and seven candidates fixed isolated that comparison. A separate test with short labels identified commonly confused phases."
  ],
  [
   "选取画面",
   "图文编码",
   "相似度排序",
   "首位命中率"
  ],
  [
   "Frame",
   "Encode",
   "Rank",
   "Top-1"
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
   "在 SurgClip 中，我分别评估了模型量化和索引压缩。INT8 让适配器文件缩小了 74.7%，同一台 CPU 上的单次调用却更慢。另一组实验用乘积量化压缩图像向量，计入码本后，估算存储量约为原来的 1/150。这两项结果对应不同的部署限制。",
   "I tested two compression strategies in SurgClip. INT8 reduced the adapter file size by 74.7% but increased the time per call on the same CPU. In a separate experiment, product quantization cut estimated vector storage by a factor of about 150, including the codebook. Each result addresses a different deployment constraint."
  ],
  [
   "区分对象",
   "量化权重",
   "编码向量",
   "测量耗时"
  ],
  [
   "Scope",
   "Quantize",
   "Encode",
   "Time it"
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
   "工业数据既有连续的仪表信号，也有延迟出具的报告和人工补录。为还原每次预测的真实输入，系统分别记录观测时间与数据可用时间，按统一时间轴对齐多路信号，标记重复、缺失和迟到记录，并保留原值，便于从模型输入追溯到原始观测。",
   "Sensor streams, lab reports and manual entries often describe the same event at different times. I track when each observation was made and when it became available. Aligning the streams, flagging missing or duplicate readings and preserving raw values makes it possible to reconstruct a forecast using only information available at the time."
  ],
  [
   "样品送检",
   "核查读数",
   "对齐时间",
   "回放十点"
  ],
  [
   "Sample",
   "Check",
   "Align",
   "At 10:00"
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
   "从多路传感器信号构造滞后特征和滚动统计量，以最近一次读数为基线，比较岭回归和树模型在不同预测步长下的误差。验证时留出整组试验或连续时段，检查训练与验证窗口是否重叠。再按工况回放偏差较大的区间，区分幅度误差和转折时刻偏移。",
   "I compared ridge regression and tree models with a last-value baseline across forecast horizons, using lagged readings and rolling statistics from multiple sensors. Holding out entire trials or continuous periods helps guard against overlapping windows. Reviewing errors by operating condition separates mistakes in amplitude from late or early turning points."
  ],
  [
   "划分数据",
   "选取历史",
   "预测走势",
   "对照实测"
  ],
  [
   "Split",
   "History",
   "Forecast",
   "Compare"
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
   "生产优化的关键是找出满足约束且经得起工况波动的方案。水处理调度原型用滚动预测更新候选方案，在水质和设备约束下比较能耗。制造质量研究则留出完整批次验证模型，模拟工况波动，分析质量风险与调节成本之间的取舍。两项均为离线研究。",
   "Two offline studies examined decisions under operating constraints. A water treatment prototype used rolling forecasts to compare energy use across schedules that met equipment and water quality limits. In manufacturing, I validated a quality model on held-out batches and simulated operating changes to compare quality risk with adjustment cost."
  ],
  [
   "比较方案",
   "排除超限",
   "模拟波动",
   "比较成本"
  ],
  [
   "Options",
   "Risk limit",
   "Stress test",
   "Select"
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
   "参数化设计需要追踪一次尺寸变更对整套装配的影响。装配约束定义零件怎样联动，分解视图显示配合关系，剖面用于测量间隙和定位干涉。在支持联动的设计中，三维模型、计算书、图纸和物料清单共用修订号，签审时可以逐项核对。",
   "A dimension change can affect an entire assembly. Constraints govern how parts move together, exploded views reveal mating surfaces and sections expose clearance or interference. Where the design supports linked updates, the model, calculations, drawings and bill of materials share a revision so reviewers can verify the same design across documents."
  ],
  [
   "分解装配",
   "调整孔径",
   "剖面测量",
   "核对图纸"
  ],
  [
   "Parts",
   "Resize",
   "Section",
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
   "车间布局评审需要在整座厂房和单台设备之间切换。设计人员与现场工程师可以在同一份三维模型中控制图层、隐藏外壳、选取剖面，核对通道宽度和检修净空。渲染端将静态零件合并绘制，减少复杂场景中的绘制调用。",
   "A workshop review moves from the building footprint to individual service clearances. Designers and site engineers can isolate layers, hide enclosures and cut sections through a shared 3D model to inspect access routes and maintenance space. Batching static parts reduces the number of draw calls in larger scenes."
  ],
  [
   "整体布局",
   "隐藏屋顶",
   "俯视定位",
   "剖面测距"
  ],
  [
   "Layout",
   "Hide roof",
   "Plan",
   "Section"
  ]
 ],
 [
  "systems",
  [
   "生产监控与电子批记录",
   "Production monitoring and batch records"
  ],
  [
   "全栈系统",
   "Full stack"
  ],
  [
   "从现场读数追溯到批次记录，查看数据更正的原因和签核状态。",
   "Trace a reading to its batch record, correction history and sign-off status."
  ],
  [
   "把设备读数、现场操作和批次记录按时间关联，支持从监控界面追溯到当时的操作与签核。多人同时刷新时，服务端合并重复查询。批次填报和签核按角色分工，已签记录的更正保留原值、变更理由及复核结果，便于跨班次查证。",
   "The monitoring interface links instrument readings to operator actions and batch records. The service coalesces duplicate queries when users refresh concurrently. Role-based entry and sign-off keep responsibilities clear across shifts. Corrections retain the original value, reason for the change and review outcome so the next team can reconstruct what happened."
  ],
  [
   "仪表读数",
   "核对记录",
   "提交更正",
   "复核签字"
  ],
  [
   "Reading",
   "Check",
   "Correct",
   "Approve"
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
   "现场联调时，我沿着应用指令、设备应答和传感器反馈逐段核对时间与状态，区分通信异常和正常的工艺时滞。对可复现的问题，先在模拟器中重放并验证修复，再与现场团队按原步骤复测，把确认过的故障场景纳入回归测试。",
   "During commissioning, I trace commands from the application through device acknowledgments to sensor readings. Comparing timestamps distinguishes communication faults from expected process delays. For reproducible issues, I verify the fix in a simulator, repeat the same sequence with the site team and turn the case into a regression test."
  ],
  [
   "发送指令",
   "设备应答",
   "模拟回放",
   "现场复测"
  ],
  [
   "Command",
   "Reply",
   "Replay",
   "Retest"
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
   "在多线程 TCP 文件服务中，我负责断点续传和完整性校验。连接中断后，发送端的发送进度与接收端的写入进度可能不同。服务以接收端已写入的字节数确定恢复位置，传输结束后再分别核对文件长度和内容。",
   "I implemented resumable transfers and integrity checks in a multithreaded TCP file service. When a connection drops, the sender may have transmitted more than the receiver has saved. Recovery starts at the receiver’s confirmed write offset. Separate length and content checks verify the completed file."
  ],
  [
   "记录进度",
   "传输中断",
   "断点续传",
   "文件校验"
  ],
  [
   "Progress",
   "Disconnect",
   "Resume",
   "Verify"
  ]
 ],
 [
  "deployment",
  [
   "本地部署与交付验收",
   "On-site deployment and acceptance"
  ],
  [
   "部署交付",
   "Delivery"
  ],
  [
   "按现场环境准备离线安装包，与用户共同验证关键功能。",
   "Package the software for offline installation and verify key workflows with users on site."
  ],
  [
   "根据现场硬件、网络限制与运行环境制定部署方案，把应用、模型、检索索引和依赖按版本打包。安装后与用户验证关键业务流程和中断恢复，记录验收结果、遗留问题与复测步骤。维护团队可以据此在升级或迁移后重做同一组检查。",
   "I plan deployments around local hardware, network restrictions and runtime dependencies. Each offline package identifies the application, model, search index and library versions. Users and engineers verify core workflows and recovery together. The handover records results, open issues and repeatable checks for future upgrades or migrations."
  ],
  [
   "核对环境",
   "离线打包",
   "现场验收",
   "维护交接"
  ],
  [
   "Site check",
   "Bundle",
   "Test",
   "Handover"
  ]
 ],
 [
  "immersive",
  [
   "实时图形与虚拟现实",
   "Real-time graphics and VR"
  ],
  [
   "图形交互",
   "VR"
  ],
  [
   "在头显中验证手柄操作与场景反馈是否一致。",
   "Check that each controller action produces the intended response in the headset."
  ],
  [
   "实时图形与虚拟现实开发都需要协调场景层级、用户输入和视角变化。我用 OpenGL 实现层级建模、纹理映射与视点控制，在 Unity VR 原型中将手柄输入映射到移动、抓取和合成操作，再从头显视角检查物体定位、交互范围与操作反馈。",
   "In OpenGL, I implemented hierarchical modeling, texture mapping and camera controls. A Unity VR prototype extended that work to movement, grabbing and crafting. Testing through the headset let me check how controller motion, object placement and interaction boundaries translated into feedback the user could see."
  ],
  [
   "选中方块",
   "移动手柄",
   "头显视角",
   "放置合成"
  ],
  [
   "Select",
   "Move",
   "Headset",
   "Craft"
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
      jump.innerHTML='<a class="flow-link" href="'+target+'">'+t('查看流程图解','Explore the workflow')+' <span aria-hidden="true">↓</span></a>';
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
