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
   "工程大模型工作台运行在浏览器和桌面端。项目保存资料和版本，会话保留上下文，独立任务队列负责长时间运行的操作。工程师可以在生成过程中查看进度，完成后核对原文、比较修改并选择导出版本。",
   "I built a web and desktop workspace where project files, conversation history and long-running jobs have separate lifecycles. Engineers can monitor generation, verify a passage against its source and compare revisions before exporting a draft."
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
   "技术写作、代码生成和结构化抽取需要不同的检验方式。我让技术文档保留可核对的引文，用可复现的用例验证生成代码，并在抽取流程里分别统计漏填和误填，避免总分掩盖错误类型。",
   "I use different checks for different outputs. Technical drafts retain verifiable citations, generated code runs against repeatable tests, and extraction is scored separately for omitted values and unsupported additions."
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
   "我把金融文本分析、实体识别和检索问答中的经验用于文档处理。以关键词召回为基线，在同一批查询上比较语义检索与重排，再回到原文核对引用的适用范围。评估时区分检索遗漏、路由错误和生成偏差。",
   "My work in financial NLP, entity recognition and retrieval informs how I process documents. I compare semantic search and reranking against a lexical baseline, verify the scope of citations and distinguish retrieval failures from routing and generation errors."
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
   "我把图像和文字映射到同一特征空间，按相似度排列候选结果。分析误匹配时，重点检查外观相近但含义不同的画面。再固定候选集，分别比较领域适配、量化与向量压缩对排名和运行开销的影响。",
   "I embed images and text in a shared space and rank candidates by similarity. I inspect visually similar frames with different meanings, then keep the candidates fixed to isolate how adaptation, quantization and vector compression affect ranking and cost."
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
   "我从网络结构、剪枝、量化和知识蒸馏四个角度比较模型效率。在卷积网络和语言模型实验中，分别记录参数量、存储体积、任务指标和推理延迟，检验压缩是否真正改善了目标环境的运行表现。",
   "I compare architecture changes, pruning, quantization and knowledge distillation. Across CNN and language model experiments, I track parameter count, storage, task quality and inference latency separately to see which changes benefit the target runtime."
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
   "采样时间、写入时间和业务事件发生时间并不总是一致。我按统一时间基准合并记录，标记重复、缺测与回填，保留从模型输入到原始数据的对应关系，便于复现预测偏差。",
   "Sampling, logging and operational events can follow different clocks. I align streams to a common timeline, flag duplicates, gaps and late arrivals, and preserve a path from each feature back to the source record."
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
   "我根据过程时滞和滚动窗口构建多步预测模型，按时间或独立试验留出验证数据。回放误差较大的片段时，先还原预测当时能够取得的信息，再按预测跨度和运行状态查找偏差。",
   "I model several steps ahead using process lags and rolling windows. I hold out later periods or entire trials, reconstruct what was known at the forecast point and analyze errors by horizon and operating state."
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
   "我把生产目标、操作限制与人工确认条件写进策略评估流程。先用历史回放和仿真对照现行策略，再通过只读评估检查分歧，明确输入失效、约束冲突或超出适用范围时的回退条件。",
   "I evaluate candidate strategies against operating goals, limits and review requirements. Historical replay and simulation establish a baseline. Read-only comparisons show when a recommendation conflicts with a constraint or needs a fallback."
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
   "我将尺寸、相对位置与装配关系写入几何模型，让参数调整同步反映到三维视图。通过分解、剖切与局部预览检查配合和间隙，沿着参数依赖定位偏差。",
   "I encode dimensions and assembly relationships in geometry so a parameter change updates the 3D view. Exploded views, sections and close-ups help reviewers inspect fit and trace discrepancies to the inputs."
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
   "车间布局评审需要不同专业的同事对照同一处空间。我构建可切换图层与视角的三维场景，支持隐藏外壳、局部剖切和空间关系检查，方便团队在讨论时直接定位遮挡与冲突。",
   "I build interactive 3D workshop views for design reviews. Teams can isolate layers, hide enclosures and cut sections through the model to inspect the same obstruction or clearance from different angles."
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
   "我开发业务接口、数据服务和交互界面，用权限控制限定操作范围，用缓存和异步处理承接重复查询与长任务。系统联调时，重点验证重试、重连和并发访问下的数据一致性。",
   "I build APIs, data services and interfaces with role-based access, caching and background jobs. During integration, I test whether retries, reconnects and concurrent requests preserve a consistent state."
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
   "我与现场团队核对信号含义、接口约定和操作反馈。界面状态与现场读数不一致时，按时间还原请求和回读过程，在模拟工具中重现问题，再通过联调与试运行验证修复。",
   "I work with site teams to check signals, interface contracts and operator feedback. When a display and field reading disagree, I reconstruct the request and readback sequence, reproduce it in a simulator and verify the fix in integration tests and trial runs."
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
   "我用 Python 和多线程 TCP 实现文件共享与断点续传。在两台 Linux 虚拟机之间，分别测试 500 MB 文件和包含 50 个文件的目录。主动中断连接，验证恢复传输后文件内容是否完整。",
   "I implemented resumable transfers with Python and multithreaded TCP. Between two Linux virtual machines I tested a 500 MB file and a directory of 50 files, interrupted connections deliberately and checked the recovered files for integrity."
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
   "现场网络、硬件和软件依赖决定了部署方式。我准备本地推理服务与离线安装包，和使用方按共同选定的样例复测。在交接文档中记录版本、操作方法和未关闭的问题，跟进整改与复验。",
   "I package local inference services for the available hardware and connectivity. I test the installation with users, document versions, operating procedures and unresolved issues, and follow up on fixes and retests."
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
   "我参与游戏功能开发，在 OpenGL 中实现层级建模、纹理映射与视点控制。在 Unity 的 VR 原型中，将手柄操作与物品交互、合成和场景导航结合起来，在头显中核验输入与反馈。",
   "My graphics work spans gameplay logic, OpenGL scene hierarchies, texture mapping and camera control. In a Unity VR prototype, I connected controller input to object manipulation, crafting and navigation, then checked the feedback in a headset."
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
