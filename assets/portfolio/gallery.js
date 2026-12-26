import {cloudViewer} from './particles.js?v=folio-10';
export const stories=[
 [
  "workspace",
  [
   "工程大模型工作台",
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
   "同一会话里，工程师可以查阅规格书、运行计算并发起三维建模。大模型从原文提取参数，程序校验单位和约束，资料有冲突时由工程师确认。建模任务的完成顺序可能与提交顺序不同。为防止旧结果覆盖新设计，每个任务都绑定提交时的修订号，写回前再校验版本和任务有效期。",
   "Engineers can search specifications, run calculations and launch 3D modeling jobs in one conversation. The language model extracts parameters. The software checks units and limits and asks the engineer to resolve conflicting values. Jobs can finish out of order, so I tied each job to the revision it started from. The worker checks the revision and its lease before saving, preventing stale results from overwriting a newer design."
  ],
  [
   "查阅规格",
   "校验参数",
   "后台建模",
   "核对版本"
  ],
  [
   "Retrieve",
   "Validate",
   "Model",
   "Check revision"
  ]
 ],
 [
  "generation",
  [
   "大模型生成",
   "LLM generation"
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
   "生成结果的验收方式取决于用途。技术文稿保留引文，便于审阅人逐项核实关键判断。生成的代码用可重复运行的测试验证。对结构化记录，分别统计漏填和误填，并单独检查原文没有提供的数值是否被模型擅自补全。",
   "Reviewers can trace each claim in a generated technical draft to its source. Generated code runs against repeatable tests. For structured records, I track missing and incorrect values separately and check whether the model invented a value where the source left a field blank."
  ],
  [
   "组织输入",
   "生成草稿",
   "核验结果",
   "修订输出"
  ],
  [
   "Context",
   "Generate",
   "Verify",
   "Revise"
  ]
 ],
 [
  "retrieval",
  [
   "语言模型与知识检索",
   "Language & retrieval"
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
   "检索结果即使命中了正确条款，也可能引用已失效的版本。系统按权限限定检索范围，为每段原文保留位置和修订信息。以 BM25 为基线评估语义检索与重排时，分别核对关键段落是否召回、引用版本是否适用，以及证据不足时模型能否拒答。",
   "A search can return the right clause from an obsolete specification. The system limits retrieval to authorized documents and preserves each passage’s location and revision. I compared semantic search and reranking against BM25, measuring whether retrieval found the key passages, answers cited the applicable revision and the model abstained when evidence was insufficient."
  ],
  [
   "文本解析",
   "检索重排",
   "引用核验",
   "拒答评估"
  ],
  [
   "Parse",
   "Rank",
   "Verify",
   "Abstain"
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
   "相似的画面可能对应不同的操作阶段。模型将图像与文字映射到同一特征空间，按相似度对候选描述排序。实验在同一批视频帧和候选文本上比较适配前后的排名，再逐帧复查错配，找出哪些阶段有改善、哪些仍容易混淆。",
   "Similar frames can represent different stages of an activity. The model ranks descriptions by comparing image and text features in a shared space. Both versions see the same frames and candidate texts. Reviewing mismatches by stage reveals where adaptation helps and which stages remain hard to distinguish."
  ],
  [
   "关键帧",
   "特征编码",
   "相似度排序",
   "误差分析"
  ],
  [
   "Frames",
   "Encode",
   "Rank",
   "Evaluate"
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
   "在卷积网络和语言模型上分别评估剪枝、量化和知识蒸馏的效果。一次 CPU 测试中，对已剪枝的 ResNet-18 仅量化全连接层，CIFAR-10 分类准确率保持在 81.6%，单次推理却多用了 0.167 毫秒。",
   "Experiments on convolutional networks and language models examined pruning, quantization and knowledge distillation. In one CPU test, quantizing only the final fully connected layer of a pruned ResNet-18 left CIFAR-10 accuracy at 81.6% and added 0.167 ms per inference."
  ],
  [
   "建立基线",
   "模型压缩",
   "精度对照",
   "延迟测量"
  ],
  [
   "Baseline",
   "Compress",
   "Evaluate",
   "Profile"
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
   "预测回放以数据实际可用的时间为准。例如，样品在 09:00 采集，化验结果到 11:00 才出具。回放 10:00 的预测时，系统会排除这条结果，避免把未来信息带入评估。缺测、重复和事后补录的记录另行标记，保留原始读数供复查。",
   "Backtests reconstruct the data available at the forecast cutoff. The 10:00 forecast excludes the lab result for a 09:00 sample if the lab reports it at 11:00. The pipeline preserves the original readings and flags missing, duplicate and backfilled records for review."
  ],
  [
   "核对时间",
   "标记异常",
   "对齐采样",
   "回放验证"
  ],
  [
   "Clocks",
   "Quality",
   "Align",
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
   "多步预测使用历史读数和滚动统计量。验证集按完整试验或连续时段留出，划分后检查边界两侧的样本窗口是否重叠。按预测步长和工况分析误差，再回放偏差最大的时段，判断模型是低估了变化幅度，还是错过了转折时机。",
   "The forecasting models use lagged readings and rolling statistics. I hold out complete trials or time periods and check for overlapping windows at split boundaries. Breaking down errors by forecast horizon and operating conditions reveals when a model missed a turning point or underestimated the size of a change."
  ],
  [
   "对齐数据",
   "构建特征",
   "多步预测",
   "历史回放"
  ],
  [
   "Align",
   "Features",
   "Predict",
   "Replay"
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
   "水处理调度原型根据滚动预测更新候选方案，先筛选出符合水质要求和设备限制的方案，再比较能耗。在另一项制造业研究中，我用留出的完整生产批次验证质量预测模型，并模拟不同工况下的扰动。图中的曲线示意降低质量风险与增加调节成本之间的权衡。两项评估均在离线环境中完成。",
   "A water treatment prototype uses rolling forecasts to compare energy use across schedules that meet water quality and equipment limits. In a separate manufacturing study, I validated a quality model on entire batches held out from training, then simulated process disturbances. The curve illustrates the additional adjustment cost of reducing quality risk. Both evaluations were offline."
  ],
  [
   "目标建模",
   "约束检查",
   "离线仿真",
   "方案比较"
  ],
  [
   "Model",
   "Constrain",
   "Simulate",
   "Compare"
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
   "工程师调整尺寸后，装配约束决定哪些零件需要随之移动。分解视图展示零件之间的连接方式，剖面则用于检查干涉与间隙。对已适配的设计，模型、计算书、图纸和物料清单共用修订号，签审前可以按同一版本逐项核对。",
   "When an engineer changes a dimension, assembly constraints determine which parts move with it. Exploded views show how the pieces fit together. Sections reveal interference and clearance. For supported designs, engineers can check the model, calculations, drawings and parts list against a single revision before sign-off."
  ],
  [
   "参数定义",
   "几何更新",
   "装配检查",
   "版本核对"
  ],
  [
   "Define",
   "Update",
   "Inspect",
   "Review"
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
   "评审车间布局时，设计人员和现场工程师可以在同一个模型中隐藏外壳、切换图层或剖开局部，查看设备之间的空间是否足够。渲染时将静态零件合并为批次，减少复杂场景的绘制调用。",
   "Designers and site engineers can hide enclosures, isolate layers and cut sections through a shared workshop model to check the space between machines. Batching static components reduces the number of draw calls in complex assemblies."
  ],
  [
   "空间建模",
   "图层管理",
   "视角控制",
   "剖切检查"
  ],
  [
   "Model",
   "Layers",
   "Viewpoint",
   "Inspect"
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
   "生产监控界面按时间对齐设备读数与操作记录，多人同时刷新时合并重复查询。电子批记录按角色分配填报权限，支持跨班次签核。已签核的数据需要更正时，系统保留原值和更正原因，并将受影响的记录重新提交审核。",
   "The monitoring dashboard aligns sensor readings with operator actions and combines duplicate queries when several people refresh at once. Electronic batch records support role-based entry and sign-off across shifts. A correction preserves the original value and the reason for the change, then routes affected records back for approval."
  ],
  [
   "实时监控",
   "批次填报",
   "更正留痕",
   "复核签名"
  ],
  [
   "Monitor",
   "Record",
   "Correct",
   "Sign off"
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
   "设备应答只说明指令已收到，工艺变化可能稍后才反映在传感器读数上。将指令、应答和读数对齐到同一条时间轴，可以区分通信故障与正常的工艺时滞。发现异常后，先在模拟器中复现，再与现场团队按原操作顺序验证修复，最后把故障案例纳入发布前的回归测试。",
   "A device may acknowledge a command well before a sensor registers the effect. I aligned commands, acknowledgments and readings on one timeline to distinguish communication faults from normal process delays. After reproducing a fault in the simulator, the site team and I verified the fix using the original sequence and added the case to our release tests."
  ],
  [
   "对齐信号",
   "定位偏差",
   "模拟复现",
   "现场复测"
  ],
  [
   "Align",
   "Diagnose",
   "Reproduce",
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
   "为多线程 TCP 文件服务实现断点续传。接收端按字节记录进度，重启后从已保存的偏移量继续接收，传输结束后校验文件。用两台 Linux 虚拟机分别测试 500 MB 单文件、含 50 个文件的目录和主动断线后的恢复。",
   "I implemented resumable transfers in a multithreaded Python TCP service. The receiver saves its byte offset, resumes from that point after a restart and verifies the completed file. Tests between two Linux virtual machines covered a 500 MB file, a 50-file directory and recovery after a deliberate disconnect."
  ],
  [
   "建立连接",
   "分段传输",
   "恢复进度",
   "完整性检查"
  ],
  [
   "Connect",
   "Transfer",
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
   "根据现场硬件、网络条件与软件依赖制作离线安装包，记录模型、索引和应用版本。部署后与用户按约定的验收用例验证关键流程和中断恢复。交接文档列明验证结果、遗留问题及复现步骤，方便后续维护和复测。",
   "I prepare offline packages for the hardware and network available on site and record the model, index and application versions. After installation, users and engineers verify key workflows and recovery from interruptions against agreed acceptance tests. Handover notes document results, outstanding issues and steps to reproduce them."
  ],
  [
   "环境评估",
   "离线打包",
   "现场复验",
   "维护交接"
  ],
  [
   "Assess",
   "Package",
   "Verify",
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
   "在 OpenGL 项目中用层级建模、纹理映射和视点控制构建交互场景。在 Unity VR 原型中，将手柄输入映射到移动、物品操作和合成等动作，再戴上头显逐项验证操作反馈。",
   "I built an interactive OpenGL scene with hierarchical models, texture mapping and camera controls. In a separate Unity VR prototype, I mapped controller input to navigation, item handling and crafting, then tested each interaction in a headset."
  ],
  [
   "捕捉输入",
   "场景更新",
   "实时渲染",
   "交互测试"
  ],
  [
   "Input",
   "Update",
   "Render",
   "Test"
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
export function gallery(t,detail=false){
  const subjects=[['AI 与模型','AI & models'],['工业工程','Industrial'],['软件系统','Software']];
  const sections=subjects.map(([zh,en],i)=>`<button type="button" data-chapter="${i}">${t(zh,en)}</button>`).join('');
  const tabs=stories.map((x,i)=>`<button type="button" data-work="${i}" title="${t(...x[1])}"><span>${String(i+1).padStart(2,'0')}</span>${t(...x[2])}</button>`).join('');
  return `<figure id="showcase" class="work-plate" translate="no" aria-label="${t('按技术方向浏览作品','Browse work by topic')}" aria-roledescription="${t('轮播图','carousel')}">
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
  </figure>
  <div class="topic-strip" role="group" aria-label="${t('切换场景','Change scene')}"><div class="topic-groups" role="group" aria-label="${t('方向','Field')}">${sections}</div><div class="topic-choices">${tabs}</div></div>`;
}
let homeChapter=0,halted=null,homeShown=false;
export function mountGallery(root,t,initial='',detail=false){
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
      article.querySelector('ol').innerHTML=t(entry[5],entry[6]).map(step=>'<li>'+step+'</li>').join('');
      const jump=article.querySelector('.case-jump');
      const chart={workspace:0,generation:1,forecast:2,vision:3,efficiency:4}[id];
      const repo={transfer:'left_file_sharing',immersive:'vr-survival-crafting-game',decisions:'time-series-process-forecast-optimization',retrieval:'learning-record/blob/main/practice/rag-baseline/closeout-20261222.md'}[id];
      jump.replaceChildren();
      if(chart!==undefined){
        const b=document.createElement('button');
        b.type='button';b.textContent=[t('查看如何拦截旧版结果','See how stale results are blocked'),t('查看文稿生成与审阅流程','Explore draft review'),t('回放预测与实测曲线','Replay the forecast'),t('对比检索排名','Compare retrieval results'),t('比较量化前后的延迟','Compare inference times')][chart]+' ↓';
        b.onclick=()=>{
          const tab=document.querySelector('[data-diagram="'+chart+'"]');
          tab.click();
          if(id==='efficiency'||id==='workspace')document.querySelector('#study-detail [data-mode="0"]')?.click();
          tab.focus({preventScroll:true});
          document.getElementById('project-studies').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
        };
        jump.append(b);
      }else if(repo){
        const link=document.createElement('a');
        link.href='https://github.com/YueranCao2001/'+repo;
        link.target='_blank';link.rel='noopener noreferrer';
      link.textContent=({retrieval:t('查看引文核验实验','Retrieval and citation tests'),decisions:t('相关独立实验 · 约束优化','Related independent study · Constrained optimization'),immersive:t('查看 VR 原型','VR prototype'),transfer:t('查看文件传输项目','File transfer project')})[id]+' ↗';
        jump.append(link);
      }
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
