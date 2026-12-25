import {cloudViewer} from './particles.js?v=studio-4b';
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
      "大模型能读对两个数字，却仍然算错差值。在图表问答实验中，我把读数和计算分开测，定位错误发生在哪一步。生成文本时，我检查结论有没有原文支持。生成结构化数据时，我逐字段核对取值与缺失项。对生成的代码，则用测试样例验证行为。",
      "A model can read two numbers correctly and still get their difference wrong. In my chart experiments, I tested reading and arithmetic separately to locate the error. I check generated claims against sources, validate structured fields and missing values, and test generated code against examples."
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
      "Retrieval"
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
    "forecast",
    [
      "多源时序预测",
      "Time-series forecasting"
    ],
    [
      "时序预测",
      "Forecasts"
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
      "控制优化",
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
    "vision",
    [
      "SurgClip · 视觉语言检索",
      "SurgClip · Vision & language"
    ],
    [
      "视觉语言",
      "Vision"
    ],
    [
      "让视频关键帧匹配对应的阶段描述，研究相邻阶段为何容易混淆。",
      "Match video frames to phase descriptions and examine why adjacent phases are confused."
    ],
    [
      "我在手术视频上研究视觉与语言的对齐，分别检验领域适配、量化和向量压缩的影响。",
      "I studied vision–language alignment in surgical video and tested adaptation, quantization and vector compression separately."
    ],
    [
      "视频抽帧",
      "表征对齐",
      "阶段检索",
      "误差分析"
    ],
    [
      "Sample",
      "Align",
      "Retrieve",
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
    "systems",
    [
      "软件与数据系统",
      "Software & data systems"
    ],
    [
      "系统工程",
      "Systems"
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
    "graphics",
    [
      "三维图形与交互",
      "3D graphics & interaction"
    ],
    [
      "三维交互",
      "3D & XR"
    ],
    [
      "从三维建模到实时渲染，切换视角，观察结构和空间关系。",
      "Explore the structure of a 3D scene through layers, section views and real-time rendering."
    ],
    [
      "我用三维可视化展示工业车间的空间布局。切换图层或剖开局部结构，可以从整体视图看到被遮挡的细节。此前参与过游戏开发，也在课程和团队项目中做过 OpenGL 渲染、Unity 交互与 VR 原型。",
      "I use 3D visualization to explore shop floor layouts. Layers and section views reveal details hidden in an overview. Earlier work includes game development, OpenGL rendering and interactive prototypes in Unity and VR."
    ],
    [
      "输入处理",
      "状态更新",
      "实时渲染",
      "反馈验证"
    ],
    [
      "Input",
      "State",
      "Render",
      "Feedback"
    ]
  ]
];

// The drawings are conceptual illustrations, never client diagrams.
const descriptions=[
 ['工作台中的文件列表、模型预览与任务进度','Workspace with a file list, model preview and task progress'],
 ['资料通过分层模型，生成代码与文本','A document passes through model layers to produce code and text'],
 ['文档高亮段落连接到立体装配图中的零件','A highlighted passage links to an exploded assembly'],
 ['圆形水池的运行趋势与预测区间','Circular basins with a time series and forecast band'],
 ['相连的过程单元与调节面板','Linked process units and controls'],
 ['视频关键帧与候选描述的匹配','A keyframe matched to a candidate description'],
 ['分层展开的计算模块','Exploded layers of a compute module'],
 ['本地服务器与操作终端','Local servers and operator terminal'],
 ['三维厂房的剖切面与线框','Cutaway and wireframe of a 3D structure']
];
const captions=[
 ['文件、模型预览与任务进度','Files, model preview and task progress'],
 ['输入文档、模型层与生成结果','Source document, model layers and output'],
 ['从引文定位装配图中的零件','Tracing a reference to an assembly part'],
 ['水处理池组与预测区间','Water basins with a forecast interval'],
 ['过程单元与控制回路','Process equipment and control loops'],
 ['视频帧与候选描述匹配','Matching a frame to a caption'],
 ['计算模块分层示意','Exploded view of a compute module'],
 ['服务器集群与运行监控','Server racks and a monitoring terminal'],
 ['车间结构剖视图','Cutaway of a workshop']
];
export function gallery(t,detail=false){
  const tabs=stories.map((x,i)=>`<button type="button" data-work="${i}" title="${t(...x[1])}"><span>0${i+1}</span>${t(...x[2])}</button>`).join('');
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
  <div class="topic-strip" role="group" aria-label="${t('切换场景','Change scene')}">${tabs}</div>`;
}
let homeChapter=0,halted=null;
export function mountGallery(root,t,initial='',detail=false){
  const requested=stories.findIndex(s=>s[0]===initial);
  let chapter=requested!==-1?requested:detail?0:homeChapter;
  const $=s=>root.querySelector(s),area=$('.artboard'),motion=$('.work-motion'),replay=$('.reform');
  const parent=root.parentElement,buttons=Array.from(parent.querySelectorAll('[data-work]'));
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
      const deep=article.querySelector('a');
      deep.hidden=id!=='vision';
      $('.scene-title').textContent=t(...captions[chapter]);
    }else{
      const link=$('.piece-title');
      link.textContent=t(...entry[1])+' ↗';
      link.href=id==='vision'?'#surgclip':'#projects/'+id;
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
