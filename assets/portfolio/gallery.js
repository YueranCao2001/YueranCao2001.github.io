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
   "一处参数改动，连同计算依据、图纸和物料清单一起核对。",
   "Trace a design change through calculations, drawings and the bill of materials."
  ],
  [
   "工程师在浏览器或桌面端打开项目，就能接着上次的会话查资料、调工具、提交建模任务。耗时计算留在后台，重连后仍能查看进度。每次设计变更都保留输入、依据和版本，交付前可以逐项核对。",
   "The web and desktop workspace keeps files, conversations and tool runs together. Engineers can start a modeling job, reconnect later and pick up at the last update. Each revision links back to its inputs and sources for review before handover."
  ],
  [
   "项目上下文",
   "异步执行",
   "版本对照",
   "复核导出"
  ],
  [
   "Context",
   "Queue",
   "Compare",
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
   "技术文稿查引文，代码跑测试，结构化数据逐项核对原文。",
   "Check citations in drafts, run tests on code and trace extracted values to the text."
  ],
  [
   "同一份技术资料可以生成文稿、代码或结构化记录，三种结果各有验收方法。文稿逐条核对引文，代码交给可重复运行的用例，抽取结果则分开统计漏填和误填。原文没有给出数值时，留空也可能是正确答案。",
   "A draft needs citations, generated code needs executable tests and extracted values need evidence in the original text. Tracking omissions separately from invented values matters when the right answer is an empty field."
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
   "从一条引用回到原文和图纸，确认版本与适用条件。",
   "Follow a citation back to the passage or drawing and check which revision applies."
  ],
  [
   "一段文字可能答对了问题，却引用了已经失效的版本。检索实验以 BM25 为基线，对照语义检索与重排。评测分别检查资料是否召回、版本是否适用，以及模型能否在证据不足时拒答。",
   "A passage can match the question and still come from the wrong revision. BM25 provides a baseline for semantic search and reranking. Separate checks cover retrieval, document validity and whether the model declines to answer when evidence is missing."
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
   "为每个视频关键帧排列候选描述，找出最贴切的一条。",
   "Rank descriptions for each video frame and examine the closest matches."
  ],
  [
   "相似画面有时对应不同的操作阶段。图像与文字编码到同一特征空间后，按相似度为候选描述排序。固定候选集比较领域适配前后的排名，再逐帧复查错配，区分整体提升与特定阶段的变化。",
   "Visually similar frames can represent different stages of an operation. A shared embedding space lets the model rank candidate descriptions by similarity. Holding the candidates fixed and inspecting errors frame by frame reveals which stages benefit from adaptation."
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
   "参数更少、文件更小和推理更快，是三项不同的测量。",
   "Compare parameter count, storage and latency on the target hardware."
  ],
  [
   "卷积网络和语言模型实验分别考察架构、剪枝、蒸馏和量化。以一次 CPU 测试为例，剪枝后的 ResNet-18 只量化全连接层，分类准确率维持在 81.6%，单次推理反而多用 0.167 毫秒。",
   "Experiments cover network architecture, pruning, distillation and quantization. In one CPU test, quantizing just the fully connected layer of a pruned ResNet-18 kept accuracy at 81.6% and added 0.167 ms per inference."
  ],
  [
   "建立基线",
   "训练适配",
   "压缩对比",
   "性能测量"
  ],
  [
   "Baseline",
   "Adapt",
   "Compress",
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
   "沿同一条时间轴，区分采样、写入和结果可用的时刻。",
   "Distinguish when a measurement was taken, recorded and available for a decision."
  ],
  [
   "一项化验结果可能在采样数小时后才录入。回放历史时，按当时能看到的数据重建输入，标出缺测、重复和回填记录。这样既能追溯特征来源，也能发现预测中误用未来信息的问题。",
   "A lab result may arrive hours after sampling. Reconstructing each forecast from records available at the time exposes gaps, duplicates and late entries. The same audit trail helps detect features that accidentally include future information."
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
   "把预测与后续实测叠在一起，找出误差开始扩大的位置。",
   "Overlay a forecast on the later readings to see where the paths diverge."
  ],
  [
   "过程时滞和滚动窗口用于构建多步预测。验证时按时间或完整试验留出数据，避免相邻窗口跨过训练与验证的分界。回放按预测跨度和运行状态拆分误差，既看平均表现，也回看偏差最大的片段。",
   "Lagged readings and rolling windows feed a multi-step forecast. Validation holds out later periods or entire trials to keep neighboring windows apart. Error analysis covers each horizon and operating state, including the worst misses behind an average score."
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
   "先检查方案能否满足约束，再比较质量风险、资源消耗和调节代价。",
   "Screen for feasibility before weighing quality risk, resource use and adjustment costs."
  ],
  [
   "水处理调度原型按最新读数更新预测，在水质与设备约束下比较资源消耗。制造质量实验则在多种扰动下筛选候选参数，用帕累托前沿展示质量风险与调整代价。两类方案均通过离线仿真评估。",
   "A water treatment prototype updates its forecast as readings arrive and compares resource use under quality and equipment limits. A separate manufacturing study maps quality risk against adjustment cost on a Pareto frontier. Both comparisons use offline simulation."
  ],
  [
   "目标建模",
   "约束检查",
   "方案比较",
   "异常回退"
  ],
  [
   "Model",
   "Constrain",
   "Compare",
   "Fallback"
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
   "调整一个尺寸，沿着装配关系检查哪些零件、图纸和清单需要更新。",
   "Trace a dimension change through parts, drawings and the bill of materials."
  ],
  [
   "尺寸和装配约束共同驱动几何更新。工程师可以展开模型、剖切局部，检查配合、干涉和间隙。对支持的设计，计算书、工程图和物料清单与三维模型共用修订号，便于在签审前定位差异。",
   "Dimensions and assembly constraints drive the geometry. Engineers can separate parts and inspect cross-sections to check fit and clearance. For supported designs, one revision ties the model to calculations, drawings and the bill of materials."
  ],
  [
   "参数定义",
   "几何生成",
   "装配检查",
   "三维预览"
  ],
  [
   "Define",
   "Generate",
   "Check",
   "Preview"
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
   "在同一个三维视图里评审设备布局、遮挡与空间冲突。",
   "Inspect workshop layouts and clearance issues from a shared 3D view."
  ],
  [
   "车间评审常常需要看清外壳背后的结构。切换图层、剖开局部或改变视角后，设计人员和现场工程师可以对照同一处空间讨论布置。对静态零件合批渲染，减少复杂装配的绘制调用。",
   "A layout review often turns on a detail behind an enclosure. Layers, cutaways and camera controls let designers and site engineers inspect the same space together. Batching static geometry reduces draw calls in dense assemblies."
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
   "软件与数据系统",
   "Software & data systems"
  ],
  [
   "全栈系统",
   "Full stack"
  ],
  [
   "从实时读数追溯到批次记录、更正原因和签核状态。",
   "Trace a reading through batch records, corrections and sign-off."
  ],
  [
   "生产监控界面按时间对照实时读数和操作记录，电子批记录支持分角色录入与跨班签核。数据更正后保留原值和修改原因，受影响的记录重新进入复核流程。并发刷新时合并重复读取，减轻后端负担。",
   "The monitoring view aligns readings with operator actions. Electronic batch records support role-based entry and cross-shift sign-off. A correction preserves the original value and reason, then sends affected records back for review. Concurrent refreshes share duplicate reads."
  ],
  [
   "接口约定",
   "状态管理",
   "断线重试",
   "恢复检查"
  ],
  [
   "Contract",
   "State",
   "Retry",
   "Recover"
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
   "沿操作指令、设备应答和状态回读定位读数偏差。",
   "Find where a command, its acknowledgment and the displayed state diverge."
  ],
  [
   "操作已提交、设备已应答和生产过程已发生变化，可能是三个不同的时刻。联调时把请求、应答和现场读数排到同一条时间轴上，在模拟器中复现偏差，再与现场团队一起复测。",
   "A command can arrive before the equipment responds, and a sensor may register the effect later still. A shared timeline aligns requests, acknowledgments and field readings. The simulator reproduces discrepancies before the site team retests a fix."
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
   "连接中断后从断点续传，核对文件是否完整。",
   "Resume interrupted transfers and verify file integrity."
  ],
  [
   "用 Python 实现多线程 TCP 文件共享协议。接收端重启后读取已保存的偏移量，续传并校验文件。两台 Linux 虚拟机之间的测试覆盖 500 MB 单文件、含 50 个文件的目录，以及传输中途主动断开连接后的恢复。",
   "A multithreaded TCP service written in Python resumes from the last saved byte offset after a receiver restart. Tests between two Linux VMs covered a 500 MB file, a directory of 50 files and integrity checks after forced disconnects."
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
   "按现场条件准备离线安装包，和使用方一起验证部署结果。",
   "Prepare an offline installer for the site and test the deployment with users."
  ],
  [
   "现场网络、硬件与依赖版本决定安装方式。部署包记录模型、索引和软件版本，安装后按约定样例复测。交接时把已验证的结果、尚未解决的问题和复现步骤一并交给使用方。",
   "Site hardware and connectivity determine how inference services are packaged. Installation records identify model, index and software versions. Agreed test cases guide acceptance, and handover notes include verified results and steps to reproduce unresolved issues."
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
   "从手柄输入到头显画面，逐步检查场景如何响应。",
   "Trace a controller action through the scene to the headset display."
  ],
  [
   "游戏开发侧重玩家输入与状态变化。OpenGL 项目用层级建模、纹理映射和视点控制组织场景，Unity 原型则将手柄操作映射到物体交互、合成和导航，并在 VR 头显中检验反馈。",
   "Gameplay logic translates player input into state changes. Two OpenGL projects explored scene hierarchies, textures and camera controls. A Unity prototype brought object manipulation, crafting and navigation into a VR headset for interaction testing."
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
      const repo={transfer:'left_file_sharing',immersive:'vr-survival-crafting-game',decisions:'time-series-process-forecast-optimization',retrieval:'legalbert-kd-ner',systems:'reservation',graphics:'computer_graphics'}[id];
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
        link.textContent=t('相关公开项目','Related public project')+' ↗';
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
