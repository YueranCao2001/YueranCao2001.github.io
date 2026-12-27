import {cloudViewer} from './particles.js?v=prism-26';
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
   "把技术资料检索、工程计算和三维建模接入同一个对话式工作台。大模型提取参数并标明出处，计算程序负责单位换算与尺寸校验，资料有冲突时由工程师确认。设计变更后，工作台会核对计算所用的图纸版本，避免将旧图纸的计算结果写入新设计。",
   "I connected document search, engineering calculations and 3D modeling in one conversational workspace. The model extracts parameters and cites their sources. Software converts units and checks dimensions, while engineers resolve conflicting specifications. If a drawing changes during a calculation, the workspace checks which revision the job used to keep outdated results out of the new design."
  ],
  [
   "标出尺寸",
   "核对间距",
   "生成模型",
   "调整孔距"
  ],
  [
   "Sketch",
   "Measure",
   "Model",
   "Adjust"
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
   "生成技术文稿、代码和结构化数据时，我按输出的用途设计验证方法。文稿中的结论要能从引文中得到支持，生成的代码要通过可重复运行的测试。抽取字段时，分别统计遗漏、误填和无依据的补全，区分信息丢失与模型编造。",
   "Each type of output needs its own test. I check claims in technical drafts against the passages they cite and run repeatable tests on generated code. For structured data, the evaluation distinguishes missing fields, incorrect values and details invented without support in the source."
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
   "在技术手册、规范和图纸中检索答案时，系统按权限和版本筛选资料，把每条引文定位到原文。我以 BM25 为基线，比较语义检索与重排的效果，分别检查关键段落的召回率、引文对结论的支持程度，以及资料不足时模型能否拒答。",
   "Technical questions often hinge on which revision of a document applies. The system filters sources by access rights and revision, then links each citation to its original passage. With BM25 as a baseline, I evaluated whether semantic search and reranking surfaced the right evidence, whether citations supported the answer and whether the model declined to answer when evidence was missing."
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
   "视频检索要区分画面相似、含义却不同的片段。SurgClip 用轻量适配器让 CLIP 更好地匹配手术画面与阶段描述。在相同视频帧和七条候选描述上，比较适配前后正确描述的排名，再用阶段短名称单独分析哪些阶段容易混淆。",
   "Visually similar frames can depict different stages of a procedure. For SurgClip, I trained a lightweight adapter for CLIP and compared how the original and adapted models ranked the same seven descriptions for each video frame. A separate analysis using short phase names identified which stages the models confused."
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
   "压缩方案的选择取决于目标设备上的准确率、模型大小和推理延迟。除剪枝与知识蒸馏实验外，我还对已剪枝的 ResNet-18 做了动态 INT8 量化。仅量化全连接层时，CIFAR-10 准确率保持在 81.6%，在同一台 CPU 上推理一次却多用 0.167 毫秒。",
   "Choosing a compression strategy means weighing accuracy, model size and latency on the target hardware. Alongside pruning and knowledge distillation experiments, I tested dynamic INT8 quantization on a pruned ResNet-18. Quantizing only the fully connected layer left CIFAR-10 accuracy unchanged at 81.6% but added 0.167 ms per inference on the test CPU."
  ],
  [
   "建立基线",
   "量化一层",
   "对比准确率",
   "测量耗时"
  ],
  [
   "Baseline",
   "Quantize",
   "Accuracy",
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
   "整合仪表读数、化验报告和人工补录数据时，分别保留采样时间和结果可用时间。系统按统一时间轴对齐不同频率的读数，标记重复、缺失与迟报，保留原始值供复查。回放历史预测时，只使用当时已经能查到的数据，避免事后补录的信息影响评估。",
   "An instrument reading, a lab report and a manual correction may all refer to the same moment but become available at different times. The pipeline tracks both timestamps, aligns readings across sampling rates and flags gaps, duplicates and late entries. It preserves the raw data so a forecast replay uses only information available at the time."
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
   "结合多路历史读数与滚动统计量，预测未来多个时间点的变化。验证时留出完整试验或连续时段，检查训练和验证窗口是否重叠。再按工况和预测步长回放误差较大的片段，区分变化幅度估计不准、转折时间偏移等不同原因。",
   "I used historical readings from multiple sensors and rolling statistics to forecast several steps ahead. I held out entire trials or continuous periods and checked for overlap between training and validation windows. Reviewing the largest errors by operating condition and forecast horizon helped distinguish a missed turning point from an error in the size of a change."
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
   "生产优化需要先界定可行范围，再比较成本。水处理调度原型利用滚动预测更新方案，在水质和设备限制内比较能耗。另一项制造业研究用未参与训练的完整批次验证质量模型，并模拟工况波动，比较各方案的质量风险与调节成本。两项研究均为离线评估。",
   "In two offline studies, I compared costs only for options that met operational constraints. A water treatment prototype used rolling forecasts to update schedules and compared energy use within water quality and equipment limits. In a separate manufacturing study, I validated a quality model on held-out production batches and simulated changes in operating conditions to compare quality risks and adjustment costs."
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
   "从参数化建模到装配签审，关键在于追踪尺寸变化对关联零件和设计文件的影响。装配约束决定零件如何联动，分解视图展示配合关系，剖面用于测量间隙、定位干涉。在支持联动的设计中，三维模型、计算书、图纸和物料清单共用同一修订号。",
   "A dimension change can affect both an assembly and its documentation. Assembly constraints govern how parts move together. Exploded views show how they fit, and sections reveal gaps or interference. For supported designs, the 3D model, calculations, drawings and bill of materials share a revision number so reviewers can check them together before sign-off."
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
   "评审车间布局时，既要了解设备的整体分布，也要看局部是否留足操作与检修空间。设计人员和现场工程师在同一份三维模型中切换图层、隐藏外壳并查看剖面，检查设备间距与遮挡。渲染时合并绘制静态零件，减少复杂场景的绘制调用。",
   "Workshop reviews range from the placement of equipment across a building to the space available for maintenance. Designers and site engineers can switch layers, hide enclosures and inspect sections of the same 3D model to check clearances and sightlines. Batching static parts reduces draw calls in complex scenes."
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
   "从实时监控到跨班次签核，生产数据需要与当时的操作相互印证。监控端按时间对齐设备读数和操作记录，多人刷新时合并重复查询。电子批记录按角色分配填报权限，已签核的数据如需更正，系统会保留原值和修改原因，更正内容需重新签核。",
   "The monitoring dashboard aligns equipment readings and operator actions on one timeline and combines duplicate queries when several users refresh at once. Electronic batch records support role-based data entry and sign-off across shifts. If a signed batch record needs a correction, the system keeps the original value and the reason for the change, then routes it back for review."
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
   "工业软件联调要追踪一条指令从发出到设备实际响应的全过程。把软件指令、设备应答和传感器读数放在同一时间轴上，可以区分通信故障与正常的工艺时滞。异常先在模拟器中复现，修复后与现场团队按原步骤复测，再将案例纳入回归测试。",
   "Commissioning industrial software means following a command from the application to its physical effect. Comparing command times, device acknowledgments and sensor readings helps distinguish communication faults from normal process delays. We reproduced faults in a simulator, repeated the original steps on site to verify each fix and added those cases to regression tests."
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
   "为多线程 TCP 文件服务实现断点续传和完整性校验。接收端按字节记录已写入的进度，重启后从该位置继续传输，最后核对文件长度与内容。测试在两台 Linux 虚拟机之间进行，覆盖 500 MB 单文件、含 50 个文件的目录及主动断线后的恢复。",
   "I built resumable transfers and integrity checks into a multithreaded TCP file service. The receiver tracks how many bytes it has written, resumes from that offset after a restart and verifies the file’s length and contents. Tests between two Linux virtual machines covered a 500 MB file, a directory of 50 files and recovery after a deliberate disconnect."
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
   "根据现场硬件与网络条件制作离线安装包，逐项记录应用、模型、检索索引和依赖版本。部署后与用户一起验证核心流程，并模拟服务中断，检查恢复后能否继续工作。交接文档保留验收结果、遗留问题和复现步骤，方便维护团队换机或升级后复测。",
   "I tailor offline installers to each site’s hardware and network, recording versions for the application, model, search index and dependencies. After deployment, users and engineers test core workflows and simulate interruptions to verify recovery. Handover notes include results, open issues and steps the maintenance team can repeat after a migration or upgrade."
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
   "实时图形和虚拟现实开发都要处理物体、视点与用户输入之间的空间关系。用 OpenGL 实现层级建模、纹理映射与视点控制。在 Unity VR 原型中，用手柄控制移动、抓取和物品合成，再通过头显核对位置变化与操作反馈。",
   "Interactive 3D scenes depend on how objects, camera views and user input relate in space. In OpenGL, I implemented hierarchical modeling, texture mapping and camera controls. In a Unity VR prototype, I mapped controller input to navigation, grabbing and crafting, then tested object placement and visual feedback in the headset."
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
      <div class="artboard" role="img"></div>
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
  return detail?strip+copy+figure:figure+strip;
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
  let automatic=!detail&&!initial&&!stopped;
  function schedule(){
    clearTimeout(timer);
    if(automatic&&!stopped&&visible&&ready&&!document.hidden&&chapter<stories.length-1){
      timer=setTimeout(()=>{
        if(root.matches(':hover,:focus-within')||parent.querySelector('.topic-strip:is(:hover,:focus-within)'))schedule();
        else choose(chapter+1,false);
      },8000);
    }
  }
  const field=cloudViewer(area,()=>{ready=true;schedule()});
  function choose(n,manual=true,init=false){
    const next=(n+stories.length)%stories.length;
    if(!init&&manual&&next===chapter){
      automatic=false;clearTimeout(timer);return;
    }
    $('figcaption').setAttribute('aria-live',manual?'polite':'off');
    chapter=next;
    if(!detail)homeChapter=chapter;
    const group=Math.floor(chapter/5);
    lastInGroup[group]=chapter;
    groups.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
    buttons.forEach((b,i)=>b.hidden=Math.floor(i/5)!==group);
    if(manual)automatic=false;
    ready=false;clearTimeout(timer);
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
      const repo={transfer:'left_file_sharing',immersive:'vr-survival-crafting-game',decisions:'time-series-process-forecast-optimization',retrieval:'learning-record/blob/main/practice/rag-baseline/closeout-20261222.md',forecast:'time-series-process-forecast-optimization',efficiency:'cnn-approx-compression',graphics:'computer_graphics'}[id];
      const target='#projects/'+id+'/flow';
      jump.innerHTML='<a class="flow-link" href="'+target+'">'+t('查看流程图解','Explore the workflow')+' <span aria-hidden="true">↓</span></a>';
      const source=parent.closest('.work-catalog').querySelector('.flow-source');
      source.replaceChildren();
      if(repo||id==='vision'){
        const link=document.createElement('a');
        link.href=repo?'https://github.com/YueranCao2001/'+repo:'#surgclip';
        if(repo){link.target='_blank';link.rel='noopener noreferrer'}
        link.textContent=({retrieval:t('引文核验实验','Citation tests'),decisions:t('独立优化实验','Optimization study'),immersive:t('VR 原型','VR prototype'),graphics:t('图形学项目','Graphics project'),vision:t('论文与评估','Paper & evaluation'),efficiency:t('压缩实验','Benchmark'),forecast:t('预测实验','Forecast study'),transfer:t('文件传输项目','Transfer project')})[id]+' ↗';
        source.append(link);
      }
      showStudy?.(entry,chapter);
      article.dataset.topic=id;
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
    motion.hidden=replay.hidden=reduce.matches;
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
  motion.onclick=()=>{halted=!stopped;pause(halted);if(!halted&&ready&&!detail){automatic=true;schedule()}};
  replay.onclick=()=>{if(reduce.matches)return;automatic=false;ready=false;halted=false;pause(false);field.show(stories[chapter][0],true)};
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
