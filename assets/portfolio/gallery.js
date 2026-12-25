import {cloudViewer} from './particles.js?v=folio-6';
export const stories=[
 [
  "workspace",
  [
   "工程大模型工作台",
   "LLM workspace"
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
   "工程师在 Web 或桌面端打开项目，可以在同一会话里检索技术资料、调用计算工具、提交建模任务。大模型负责理解需求和提取参数，程序核对单位与约束。建模在后台运行，断线重连后仍能查看进度。每次修改都保留输入和出处，便于交付前逐项复核。",
   "Engineers can search specifications, run calculations and submit modeling jobs in one conversation on the web or desktop. The language model interprets the request and extracts parameters. The software checks units and constraints. Jobs continue in the background, and engineers can reconnect to review progress and trace each revision to its inputs."
  ],
  [
   "检索资料",
   "校验参数",
   "后台建模",
   "复核版本"
  ],
  [
   "Retrieve",
   "Validate",
   "Model",
   "Review"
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
   "技术文稿、代码和结构化记录各有不同的评估方法。文稿中的关键判断要能追溯到原文，生成的代码要通过可重复运行的测试。信息抽取则分别统计漏填和误填，尤其要检查模型是否凭空补上了原文没有提供的数值。",
   "Technical drafts, code and structured records call for different tests. Reviewers trace key claims back to their sources, while repeatable tests check generated code. For extraction, the evaluation counts both missed values and invented ones, including fields the source leaves blank."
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
   "同一条技术要求在不同版本的文档中可能有不同的适用条件。检索时保留原文位置和版本信息，方便工程师核对。实验以 BM25 为基线，比较语义检索与重排的效果，分别检查关键段落是否被找到、版本是否适用、依据不足时模型能否拒答。",
   "A requirement can change from one revision to the next. Each retrieved passage keeps its source location and revision so engineers can verify which rule applies. Tests compare semantic search and reranking with BM25, check whether the right passage and version were retrieved and assess whether the model declines to answer when evidence is missing."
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
   "一份化验结果可能在采样数小时后才录入。如果按采样时间直接关联，模型就会用到当时还不知道的结果。历史回放按数据实际可用的时间重建输入，同时标记缺测、重复和事后补录的记录。",
   "A lab result may arrive hours after a sample is collected. Joining on the sample time alone would give the model information it could not have had. Historical replay reconstructs inputs by availability time and flags missing, duplicate and backfilled records."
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
   "根据过程时滞和滚动窗口内的统计量预测未来多个时点。按时间段或完整试验划分训练集和验证集，避免相邻窗口重叠。按预测步长和工况统计误差，再回放偏差最大的时段，检查预测是否错过了关键转折。",
   "Multi-step forecasts use lagged measurements and rolling statistics. Training and validation windows come from separate time periods or trials to prevent overlap. Grouping errors by forecast horizon and operating condition helps identify missed turning points for closer review."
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
   "过程优化与控制",
   "Process optimization"
  ],
  [
   "过程优化",
   "Control"
  ],
  [
   "筛选满足运行限制的方案，比较质量风险、资源消耗和调节代价。",
   "Compare quality risk, resource use and adjustment costs across feasible operating plans."
  ],
  [
   "在水处理调度原型中，根据最新读数更新预测，比较满足水质要求和设备限制的方案各需消耗多少资源。制造质量实验则模拟多种扰动，用帕累托前沿展示降低质量风险需要付出的调节代价。两项研究均在离线环境中验证。",
   "A water treatment prototype uses updated forecasts to compare resource use across schedules that meet water quality and equipment limits. In a manufacturing study, simulations tested process settings under different disturbances. A Pareto plot shows the cost of reducing quality risk. Both studies used offline simulations."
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
   "修改尺寸或装配约束后，三维模型随之更新。工程师可用分解视图查看零件关系，沿剖面检查干涉和间隙。对于已支持的设计，模型、计算书、图纸和物料清单共用修订号，方便签审前逐项核对变更。",
   "Changing a dimension or assembly constraint updates the 3D model. Exploded views show how parts fit together. Cross-sections reveal interference and clearance. For supported designs, the model, calculations, drawings and parts list share a revision number so engineers can review changes before sign-off."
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
   "监控界面将现场读数与操作记录按时间对齐，多人同时刷新时合并重复查询。电子批记录支持按角色填报和跨班次签核。每次更正都保留原值与修改原因，受影响的记录需重新审核。",
   "The dashboard aligns readings with logged actions and combines duplicate queries when several users refresh at once. Staff enter batch data according to their roles and sign off across shifts. Corrections retain the original value and reason, and affected records go back for review."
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
   "设备收到指令后，传感器往往要过一段时间才能测到变化。联调时，把指令、设备应答和现场读数对齐到同一条时间轴，区分信号传输异常和正常的过程时滞。在模拟器中复现问题，修复后再和现场团队一起复测。",
   "A machine can acknowledge a command well before a sensor registers the effect. Comparing commands, acknowledgments and readings on one timeline helps distinguish a communication fault from a normal process delay. The team reproduces the fault in a simulator and verifies the fix on site."
  ],
  [
   "接口定义",
   "模拟测试",
   "状态回读",
   "联合验证"
  ],
  [
   "Interface",
   "Simulate",
   "Read back",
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
   "用 Python 实现多线程 TCP 文件共享服务。接收端重启后，从保存的偏移量继续接收并校验文件。在两台 Linux 虚拟机之间，分别测试了 500 MB 单文件、含 50 个文件的目录和主动断开连接后的续传。",
   "I built a multithreaded TCP file service in Python. After a restart, the receiver resumes from a saved offset and verifies the completed file. Tests between two Linux virtual machines covered a 500 MB file, a directory of 50 files and recovery after a deliberate disconnect."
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
   "根据现场网络、硬件和软件依赖制定安装方案，记录模型、索引和软件版本。部署后与用户按约定样例逐项复测，交接文档列明验证结果、遗留问题和复现步骤。",
   "The site’s network, hardware and software dependencies determine the installation plan. Each package records model, index and application versions. After deployment, users and engineers rerun agreed tests and document the results, outstanding issues and steps to reproduce them."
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
  "相连的过程单元与调节面板",
  "Linked process units and controls"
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
  "本地服务器与操作终端",
  "Local servers and operator terminal"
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
  "过程单元与控制回路",
  "Process equipment and control loops"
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
  "服务器集群与运行监控",
  "Server racks and a monitoring terminal"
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
    <figcaption aria-live="polite" aria-atomic="true">
      <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">←</button>
      ${detail?'<span class="scene-title"></span>':'<a class="piece-title" href="#projects"></a>'}
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">→</button></div>
    </figcaption>
  </figure>
  <div class="topic-strip" role="group" aria-label="${t('切换场景','Change scene')}"><div class="topic-groups" role="group" aria-label="${t('方向','Field')}">${sections}</div><div class="topic-choices">${tabs}</div></div>`;
}
let homeChapter=0,halted=null;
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
      },4700);
    }
  }
  const field=cloudViewer(area,()=>{ready=true;schedule()});
  function choose(n,manual=true,init=false){
    chapter=(n+stories.length)%stories.length;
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
      const chart={workspace:0,forecast:1,vision:2,efficiency:3}[id];
      const repo={transfer:'left_file_sharing',immersive:'vr-survival-crafting-game',decisions:'time-series-process-forecast-optimization',retrieval:'learning-record/blob/main/practice/rag-baseline/closeout-20261222.md'}[id];
      jump.replaceChildren();
      if(chart!==undefined){
        const b=document.createElement('button');
        b.type='button';b.textContent=t('查看交互图解','Explore the diagram')+' ↓';
        b.onclick=()=>{
          const tab=document.querySelector('[data-diagram="'+chart+'"]');
          tab.click();tab.focus({preventScroll:true});
          document.getElementById('project-studies').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
        };
        jump.append(b);
      }else if(repo){
        const link=document.createElement('a');
        link.href='https://github.com/YueranCao2001/'+repo;
        link.target='_blank';link.rel='noopener noreferrer';
      link.textContent=({retrieval:t('查看引文核验实验','Retrieval and citation tests'),decisions:t('查看约束优化实验','Constrained optimization study'),immersive:t('查看 VR 原型','VR prototype'),transfer:t('查看文件传输项目','File transfer project')})[id]+' ↗';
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
    field.show(id,false,stopped);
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
    el.onclick=()=>{if(i===chapter&&!stopped)replay.click();else choose(i)};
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
  area.onpointerdown=e=>{start=[e.clientX,e.clientY];area.setPointerCapture(e.pointerId);field.touch(e)};
  area.onpointerup=e=>{
    if(start){
      const x=e.clientX-start[0],y=e.clientY-start[1];
      if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)choose(chapter+(x<0?1:-1));
    }start=null;
  };
  area.onpointercancel=()=>{start=null;field.leave()};
  area.onpointermove=field.touch;area.onpointerleave=field.leave;
  const change=()=>{halted=null;pause(reduce.matches);choose(chapter,false,true)};
  const visibility=()=>{field.visible(visible&&!document.hidden);schedule()};
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visibility()});
  io.observe(root);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',change);
  pause(stopped);choose(chapter,false,true);
  return ()=>{clearTimeout(timer);field.destroy();io.disconnect();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',change)};
}
