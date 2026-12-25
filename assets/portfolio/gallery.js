import {miniature} from './workshop.js?v=foundry-3';
export const stories=[
  [
    "workspace",
    [
      "工程大模型工作台",
      "Engineering LLM workspace"
    ],
    [
      "工程平台",
      "LLM tools"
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
      "约束优化与决策",
      "Constrained decisions"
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
      "模型压缩与生成",
      "Efficiency & generation"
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
      "在游戏开发实习中，我参与交互逻辑开发与调试。课程和团队原型涉及 OpenGL 渲染、Unity 交互与 VR，也做过基于模拟数据的可视化界面。我在这些工作中关注同一件事，画面反馈能否准确反映程序状态。",
      "I implemented and debugged interactions during a game development internship. Course and team projects included OpenGL rendering, Unity and VR prototypes, and dashboards built on simulated data. In each case I checked whether the screen reflected the underlying state."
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
 ['装配单元旁的工作台显示资料和执行进度','A workbench shows source documents and job progress beside an assembly cell'],
 ['文档高亮段落连接到立体装配图中的零件','A highlighted passage links to an exploded assembly'],
 ['圆形水池的运行趋势与预测区间','Circular basins with a time series and forecast band'],
 ['相连的过程单元与调节面板','Linked process units and controls'],
 ['视频关键帧与候选描述的匹配','A keyframe matched to a candidate description'],
 ['分层展开的计算模块','Exploded layers of a compute module'],
 ['本地服务器与操作终端','Local servers and operator terminal'],
 ['三维厂房的剖切面与线框','Cutaway and wireframe of a 3D structure']
];
export function gallery(t){
 return `<figure class="work-plate" translate="no" aria-label="${t('按技术方向浏览作品','Browse work by topic')}" aria-roledescription="${t('轮播图','carousel')}">
    <div class="work-drawing">
      <div class="artboard" role="img"></div>
      <div class="plate-heading"><span class="work-number"></span></div>
      <button class="work-motion" type="button"></button>
    </div>
    <figcaption aria-live="polite" aria-atomic="true">
      <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">←</button>
      <a class="piece-title" href="#projects"></a>
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">→</button></div>
      <p></p>
    </figcaption>
  </figure>
  <div class="topic-strip" role="group" aria-label="${t('切换场景','Change scene')}">${stories.map((x,i)=>`<button type="button" data-work="${i}" title="${t(...x[1])}"><span>0${i+1}</span>${t(...x[2])}</button>`).join('')}</div>`;
}
let chapter=0,halted=null;
export function mountGallery(root,t){
  const $=s=>root.querySelector(s),area=$('.artboard'),motion=$('.work-motion');
  const buttons=Array.from(root.parentElement.querySelectorAll('[data-work]'));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let stopped=halted??reduce.matches,start=null;
  function choose(n){
    chapter=(n+stories.length)%stories.length;
    const entry=stories[chapter],link=$('.piece-title');
    $('.work-number').textContent='0'+(chapter+1)+' / 08';
    link.textContent=t(...entry[1])+' ↗';
    link.href=entry[0]==='vision'?'#surgclip':'#projects/'+entry[0];
    $('figcaption p').textContent=t(...entry[3]);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chapter)));
    area.setAttribute('aria-label',t(...descriptions[chapter])+t('，概念插图',', conceptual illustration'));
    area.innerHTML=miniature(chapter);
  }
  function reset(){area.style.removeProperty('transform')}
  function pause(value){
    stopped=value;reset();root.classList.toggle('paused',value);
    motion.title=value?t('播放动效','Play motion'):t('暂停动效','Pause motion');
    motion.setAttribute('aria-label',motion.title);
    motion.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${value?'M4 2L14 8 4 14Z':'M4 3h2.5v10H4zM9.5 3H12v10H9.5z'}"/></svg>`;
  }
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
  motion.onclick=()=>{halted=!stopped;pause(halted);};
  root.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();choose(chapter+(e.key==='ArrowRight'?1:-1));
  };
  area.onpointerdown=e=>{start=[e.clientX,e.clientY];area.setPointerCapture(e.pointerId)};
  area.onpointerup=e=>{
    if(start){
      const x=e.clientX-start[0],y=e.clientY-start[1];
      if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)choose(chapter+(x<0?1:-1));
    }start=null;
  };
  area.onpointercancel=()=>{start=null;reset()};
  area.onpointermove=e=>{
    if(stopped||e.pointerType!=='mouse')return;
    const b=root.getBoundingClientRect();
    const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/area.clientHeight-.5;
    area.style.transform='perspective(1000px) rotateX('+(-6*y)+'deg) rotateY('+(9*x)+'deg) scale(1.025)';
  };
  area.onpointerleave=reset;
  const change=()=>{halted=null;pause(reduce.matches)};
  const io=new IntersectionObserver(([e])=>root.classList.toggle('offstage',!e.isIntersecting));
  io.observe(root);reduce.addEventListener('change',change);pause(stopped);choose(chapter);
  return ()=>{io.disconnect();reduce.removeEventListener('change',change)};
}
