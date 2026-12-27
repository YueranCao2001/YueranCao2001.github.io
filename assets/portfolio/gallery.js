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
   "工程师在同一个对话窗口里查规格、算尺寸、生成三维模型。大模型从技术资料中提取参数，并标明每个数值的出处。程序负责换算单位、检查尺寸。如果两份资料说法不同，工程师先确认采用哪一项，再启动建模。设计中途有改动，系统会核对每次计算依据的图纸，避免把先前的结果当成最新设计。",
   "Engineers can look up specifications, check dimensions and generate a 3D model in one conversation. The language model traces each value to its source. Software converts units and checks the geometry. If two sources disagree, the engineer decides which value to use before modeling starts. When a design changes mid-calculation, the workspace checks which drawing each result came from before saving it."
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
   "技术文稿、代码和结构化数据各有不同的验收方式。审阅文稿时，逐条核对引文能否支持结论。检查生成的代码时，运行可重复的测试。评估字段抽取时，除了漏填和误填，还要检查模型有没有给原文未提及的字段编造数值。",
   "A draft needs citations that support its claims. Generated code needs tests that can be run again. For structured extraction, I count missing and incorrect fields separately and check whether the model invents values when the source is silent."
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
   "条款找对了，版本却可能已经过期。系统先按访问权限和适用版本筛选文件，再保留每段引文的原始位置。以 BM25 为基线评估语义检索和重排时，我分别检查关键段落是否被找到、引用是否准确，以及资料不足时模型能否拒答。",
   "A search can find the right clause in an obsolete document. The system checks access rights and revisions and preserves the location of each passage. I compared semantic search and reranking against BM25, checking whether the right evidence appeared, citations supported the answer and the model declined to answer when evidence was missing."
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
   "同一件器械可能出现在相邻的手术阶段，仅凭一帧画面很难区分。SurgClip 按图像与文本的相似度排列七条完整描述。我用相同的视频帧和候选描述比较适配前后的排名，另用阶段短名称分析各阶段的识别错误。",
   "The same instrument may appear in consecutive surgical phases. SurgClip ranks seven descriptions by their similarity to a video frame. I compared CLIP and its adapted version on identical frames and descriptions, then used short phase names in a separate analysis of errors by phase."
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
   "模型变小，推理未必更快。在一组 CPU 测试中，我对已经剪枝的 ResNet-18 做了动态 INT8 量化，只改动全连接层。CIFAR-10 分类准确率仍为 81.6%，单次推理却增加了 0.167 毫秒。其他实验分别比较了剪枝、量化和知识蒸馏的效果。",
   "A smaller model can take longer to run. I applied dynamic INT8 quantization to the fully connected layer of a pruned ResNet-18. CIFAR-10 accuracy stayed at 81.6%, but CPU inference took an extra 0.167 ms per call. Related experiments explored pruning and knowledge distillation."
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
   "样品在 09:00 采集，化验结果到 11:00 才出具。回放 10:00 的预测时，这条结果还不能用。为此，系统同时记录采样时间和结果可用时间，标记重复、缺失和事后补录的数据，并保留原始读数供复查。",
   "A sample is collected at 09:00, but the lab reports it at 11:00. A replay of the 10:00 forecast must exclude that result. The pipeline records both timestamps, flags missing, duplicate and late entries, and preserves the original readings for review."
  ],
  [
   "样品送检",
   "核查读数",
   "对齐时间",
   "十点回放"
  ],
  [
   "Sample",
   "Check",
   "Align",
   "10:00 replay"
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
   "用历史读数和滚动统计量预测接下来几个时间点的变化。验证时留出完整试验或连续时段，检查训练和验证窗口有无重叠。再按预测步长和工况回放偏差最大的片段，区分模型低估了变化幅度，还是没有及时捕捉转折。",
   "I used past readings and rolling statistics to forecast several steps ahead. Validation held out entire trials or continuous time periods, with a check for overlapping windows. Replaying the largest errors by horizon and operating condition showed whether the model missed a turning point or underestimated the size of the change."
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
   "在水处理调度原型中，滚动预测用于更新备选方案。先排除不满足水质要求或设备限制的方案，再比较能耗。另一项制造业研究用完整留出的生产批次验证质量模型，并模拟工况扰动。将每个方案的质量风险和调节成本放在一起比较，先看是否满足约束，再看成本。两项评估均为离线实验。",
   "In an offline water treatment prototype, rolling forecasts update candidate schedules. Only those that meet water quality and equipment limits enter the energy comparison. In a separate offline study, I validated a quality model on held-out production batches and simulated process disturbances. I compared adjustment costs only for plans that met the risk limit."
  ],
  [
   "比较方案",
   "排除超限",
   "模拟波动",
   "选择方案"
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
   "孔径变化后，哪些零件要跟着移动，哪里需要重新检查间隙？装配约束决定零件之间的联动关系，分解视图和剖面帮助工程师检查配合与干涉。对系统支持的设计，三维模型、计算书、图纸和物料清单共用修订号，便于签审前逐项核对。",
   "When a bore diameter changes, assembly constraints determine which parts move with it. Exploded views show how parts fit together, while sections reveal interference and clearance. For supported designs, models, calculations, drawings and parts lists share a revision number for review before sign-off."
  ],
  [
   "分解零件",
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
   "评审车间布局时，设计人员和现场工程师可以在同一份三维模型里切换图层、隐藏外壳或剖开局部，检查设备间距和遮挡。渲染时将静态零件合并绘制，减少复杂场景中的绘制调用。",
   "Designers and site engineers inspect the same 3D factory layout. They can hide enclosures, switch layers and cut sections to check clearance and visibility. Batching static parts reduces draw calls in complex scenes."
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
   "监控界面把设备读数与操作记录按时间对齐，多人同时刷新时合并重复查询。电子批记录按角色分配填报权限，支持跨班次签核。更正已签核的记录时，系统保留原值和修改原因，并将相关记录退回复核。",
   "The dashboard aligns equipment readings with operator actions and combines duplicate queries when several users refresh at once. Electronic batch records support role-based entry and sign-off across shifts. Corrections retain the original value and the reason for the change, then send affected records back for review."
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
   "设备确认收到指令后，传感器读数可能还要过一段时间才会变化。把指令、应答和读数放在同一条时间轴上，才能分清通信故障和正常的工艺时滞。遇到异常，先在模拟器里复现，再和现场团队重复原操作验证修复，最后把案例纳入回归测试。",
   "A device can acknowledge a command before a sensor detects its effect. Aligning commands, replies and readings on one timeline helps distinguish a communication fault from a normal process delay. We reproduced faults in a simulator, verified fixes on site and added each case to the regression suite."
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
   "为多线程 TCP 文件服务实现断点续传。接收端按字节保存进度，重启后从上次中断的位置继续，传输完成后校验文件。在两台 Linux 虚拟机之间测试了 500 MB 单文件、含 50 个文件的目录和主动断线后的恢复。",
   "I built resumable transfers into a multithreaded TCP file service. The receiver saves its byte offset, resumes after a restart and verifies the completed file. Tests between two Linux virtual machines covered a 500 MB file, a directory of 50 files and recovery after a deliberate disconnect."
  ],
  [
   "建立连接",
   "传输中断",
   "断点续传",
   "文件校验"
  ],
  [
   "Connect",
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
   "根据现场硬件和网络条件制作离线安装包，记录模型、索引、应用及依赖版本。部署后和用户一起按验收用例检查核心流程与中断恢复。交接文档记录验证结果、遗留问题及复现步骤，便于维护团队复测。",
   "I prepare an offline installer for the site’s hardware and network, recording model, index, application and dependency versions. After installation, users and engineers test core workflows and recovery from interruptions together. Handover notes include results, unresolved issues and steps to reproduce them."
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
   "用 OpenGL 实现层级建模、纹理映射和视点控制。在 Unity VR 原型中，将手柄输入映射到移动、拿取物品和合成等操作，再戴上头显逐项核对操作与画面反馈。",
   "I built interactive OpenGL scenes with hierarchical models, textures and camera controls. In a Unity VR prototype, I mapped controller inputs to movement, object handling and crafting, then tested how each action felt and looked in the headset."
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
