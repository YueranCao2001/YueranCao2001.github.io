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
   "把项目资料、对话和工具放在同一个工作区，便于工程师核对每次修改。",
   "A shared workspace for project files, conversations and tools helps engineers review each change."
  ],
  [
   "我搭建了浏览器和桌面端都能用的大模型工作台。用户可以从已有会话继续工作，在长任务运行时跟踪进度，完成后对照不同版本，核对依据再导出。实现中，任务状态和会话分开维护，方便回看一次执行的完整过程。",
   "I built an LLM workbench for web and desktop. Users can resume a conversation, follow a long-running job, compare revisions and check the sources before export. Keeping job state separate from conversation history lets reviewers reconstruct a run."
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
   "从一份资料生成摘要、代码或结构化结果，再按用途核对。",
   "Turn source material into a summary, code or structured data, then check the result."
  ],
  [
   "我把大模型接入技术写作、代码生成和结构化抽取流程。生成技术文档时，保留能回到原文的引用。生成代码时，用测试样例检查行为。输出结构化记录时，逐字段核对取值，并单独检查模型有没有凭空补齐缺失信息。",
   "I use language models to draft technical documents, generate code and extract structured records. I trace claims back to their sources, test generated code against examples and check whether a model has filled in values that the source never supplied."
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
   "从图文资料中定位证据，核对引用的版本、位置和适用条件。",
   "Trace an answer to the right passage, drawing and document revision."
  ],
  [
   "我做过实体识别、文本分类和检索问答。评估问答系统时，我先用固定样本对照关键词检索与语义检索，再检查引用是否支持结论。个人实验还覆盖难负例、指令微调、偏好优化和证据不足时的拒答。",
   "My work spans entity recognition, text classification and retrieval. I compare lexical and semantic search on fixed examples, then check whether each citation supports the answer. Independent experiments cover hard negatives, instruction tuning, preference optimization and abstention."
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
   "用自然语言从视频中找出匹配的画面。",
   "Find the frames that match a description."
  ],
  [
   "我把视频帧和文字描述映射到同一特征空间，按相似度对候选结果排序。面对画面相近、语义不同的片段，我逐类检查误匹配，分别评估领域适配、量化和向量压缩对检索结果的影响。",
   "I map video frames and text into a shared embedding space and rank matches by similarity. I review errors on visually similar scenes, then isolate the effects of domain adaptation, quantization and vector compression on retrieval."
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
   "压缩模型后，分别评估任务表现、内存占用和推理时间。",
   "Measure the effects of compression on accuracy, memory use and inference latency separately."
  ],
  [
   "我比较过卷积网络的架构取舍、压缩与知识蒸馏，也和同学做过生成模型微调。测量时分别记录任务效果、文件大小、运行延迟和资源占用。模型文件变小，推理耗时仍可能增加。",
   "I compared CNN architectures, compression methods and knowledge distillation, and worked with teammates on generative fine-tuning. I measure quality, file size, latency and resource use separately. A smaller model can still take longer to run."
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
   "对齐不同采样频率的信号，还原每一时刻可用的数据。",
   "Align signals and reconstruct what was available at each point in time."
  ],
  [
   "生产数据来自不同系统，采样频率和记录时间往往不一致。我先统一时间基准，标出缺测、重复与滞后，再按预测时刻重建输入。这样可以区分数据质量问题和真正的模型误差。",
   "Production systems sample and record data at different times. I align the clocks, flag gaps, duplicates and delays, and reconstruct the inputs available at each prediction time. That lets me distinguish a data issue from a model error."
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
   "把时钟拨回预测发生的那一刻，检查模型能用到哪些数据，误差从什么时候开始扩大。",
   "Replay the moment a prediction was made. What could the model know then, and how far ahead did it remain useful?"
  ],
  [
   "我按时间切分数据，比较不同预测跨度下的误差。回放异常片段时，先核对输入的采样时间、缺失和滞后，再检查模型。做表格建模和竞赛实验时，我也会逐组移除特征，判断改进究竟来自哪里。",
   "I validate on later time periods and compare errors across forecast horizons. On difficult segments I check sampling, data gaps and lag before changing the model. In tabular modeling and competition experiments, I remove feature groups to isolate their contribution."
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
   "在运行约束下比较不同策略，理解一次调节对整个系统的影响。",
   "Compare strategies under constraints and examine how a local adjustment affects the whole system."
  ],
  [
   "我把目标、运行限制和必须由人确认的条件分别写清楚。通过仿真、历史回放和只读评估比较基线与候选策略，记录约束冲突或输入失效时系统该如何回退。",
   "I formalize the objective, operational limits and decisions that need human review. Simulation, replay and read-only evaluation let me compare candidate strategies against a baseline and specify a fallback when inputs fail or constraints conflict."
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
   "让尺寸变化可追踪，装配关系可检查。",
   "Check geometry and fit as dimensions change."
  ],
  [
   "我把尺寸和装配关系写成可调整的参数，让几何模型能随输入更新。通过分解视图和交互预览核对零件的相对位置、配合关系与空间约束，再回到参数层定位偏差。",
   "I translate dimensions and assembly relationships into parameters so the geometry updates when an input changes. Exploded views and interactive previews help me check alignment, fit and clearances, then trace a discrepancy back to the parameter that caused it."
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
   "从三维建模到实时渲染，切换视角，观察结构和空间关系。",
   "Explore the structure of a 3D scene through layers, section views and real-time rendering."
  ],
  [
   "我用交互式三维模型展示车间结构、设备布局和空间关系。评审方案时，可以切换图层、隐藏外壳或剖开局部结构，让不同专业的同事对照同一视角检查遮挡和空间冲突。",
   "I build interactive 3D views of workshops and equipment layouts. During design reviews, teams can isolate a layer, hide an enclosure or cut through a structure to inspect clearances and conflicts from the same viewpoint."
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
   "从数据接入到运行看板，关注系统在中断、重试和版本切换后的表现。",
   "From data ingestion to monitoring, I test how software handles interruptions, retries and upgrades."
  ],
  [
   "我开发过服务接口、数据处理流程与交互界面，也在课程和个人实验中研究过文件处理、网络传输、并发访问与统计隐私。做系统集成时，我会重放断线和重复请求，检查状态能否恢复、同一次操作会不会被处理两遍。",
   "I build APIs, data pipelines and interfaces. Coursework and experiments also covered file processing, network transport, concurrency and statistical privacy. In integration tests I replay interruptions and retries to check for stale state and duplicate operations."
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
   "沿接口追踪输入、确认与状态回读。",
   "Trace a request through acknowledgment and state feedback."
  ],
  [
   "我参与生产系统与控制软件的集成测试，和现场团队核对信号含义、接口约定与状态反馈。遇到界面显示和实际状态不一致时，我按时间还原请求和回读记录，在模拟环境中复现后再联调验证。",
   "I work with site teams to test how production systems and control software exchange data. When a display disagrees with the reported state, I trace requests and readbacks in time order, reproduce the discrepancy in simulation and retest the integration."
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
   "在连接中断后从已完成的位置继续。",
   "Resume a transfer after a lost connection."
  ],
  [
   "在网络课程项目中，我用 Python、TCP 和多线程实现文件共享与断点续传。在两台 Linux 虚拟机之间，我分别测试了大文件和多文件目录，主动中断连接，再检查恢复后的文件是否完整。",
   "For a networking course, I implemented file sharing and resumable transfers with Python, TCP and threads. I tested large files and multi-file directories between two Linux virtual machines, deliberately interrupting transfers and checking the recovered files."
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
   "从运行环境到验收复测。",
   "Prepare a build for local deployment and acceptance testing."
  ],
  [
   "我根据现场网络、算力和运行环境安排本地推理与离线打包。交付时，我和使用方按约定样例验证核心流程和异常处理，记录依赖、适用范围和维护方法，并跟进反馈与复测。",
   "I package software for local inference and offline installation around the available hardware and connectivity. During handover, I walk users through agreed test cases and recovery steps, document dependencies and limitations, and follow up on reported issues."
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
   "将输入、场景状态和实时反馈连接起来。",
   "Connect player input, scene state and visual feedback."
  ],
  [
   "我参与过游戏功能开发，也用 OpenGL 实现层次建模、纹理映射和交互动画。在 Unity 的虚拟现实原型中，我把手柄输入与物品交互、资源合成和场景导航联系起来，在头显中检查操作与反馈是否一致。",
   "I have worked on game features and used OpenGL for hierarchical modeling, textures and interactive animation. In a Unity VR prototype, I connected controller input with object interactions, crafting and navigation, then checked the feedback in a headset."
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
