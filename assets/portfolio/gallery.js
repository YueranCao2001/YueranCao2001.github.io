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
   "工程师可以在同一工作区查看资料、对话和工具输出，核对每次修改。",
   "Review each change alongside the source files, conversation and tool output."
  ],
  [
   "我开发的工程大模型工作台可以在浏览器和桌面端使用。资料和版本按项目保存，会话保留上下文，耗时任务在后台排队执行。工程师能随时查看进度，完成后对照原文和历史版本，选定要导出的文稿。",
   "I built a web and desktop workspace that keeps project files and revisions together. Conversations retain their context while long tasks run in a separate queue. Engineers can monitor progress, compare drafts with the sources and earlier versions, then choose what to export."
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
   "用同一份资料生成摘要、代码或结构化数据，按用途分别验证。",
   "Generate summaries, code or structured data from the same source and check each output on its own terms."
  ],
  [
   "我为三类生成任务设计了不同的检查方法。技术文稿保留引文，方便逐段核对。生成的代码用可重复运行的测试用例验证。抽取结构化数据时，我把漏填和误填分开统计，便于判断下一步该改什么。",
   "For technical drafts, I keep citations with the text so reviewers can verify each claim. I check generated code with repeatable tests. For structured data, I count missing and incorrect values separately to see where the extraction process needs work."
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
   "从回答追溯到原文与图纸，核对版本、位置和适用条件。",
   "Trace an answer to a passage or drawing and check which revision and conditions apply."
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
   "为视频关键帧匹配最贴切的文字描述。",
   "Rank candidate descriptions for each video frame."
  ],
  [
   "我把图像和文字映射到同一特征空间，按相似度为候选描述排序。复查错例时，我重点看哪些画面外观相近、含义却不同。比较领域适配前后的排名时保持候选集不变，另行评估量化和向量压缩的效果与开销。",
   "I embed images and text in a shared space and rank descriptions by similarity. I review errors on frames that look alike but have different meanings. I keep the candidates fixed when comparing rankings before and after adaptation, then evaluate quantization and vector compression separately."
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
   "我在卷积网络和语言模型实验中比较网络结构、剪枝、量化与知识蒸馏。除了参数量和文件大小，我还记录任务表现和推理延迟，判断压缩后的模型在目标设备上是否更实用。",
   "I compare network architectures, pruning, quantization and distillation across CNN and language model experiments. Alongside parameter counts and file sizes, I measure accuracy and inference latency on the target hardware."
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
   "对齐采样频率不同的信号，重建每个时刻实际可用的输入。",
   "Align signals sampled at different rates to reconstruct the inputs available at each point in time."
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
   "回到预测时刻，检查当时有哪些数据可用，误差又从何时开始扩大。",
   "Replay a forecast to see which inputs were available and when the error began to grow."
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
   "我用历史回放和仿真比较候选策略与现行做法，检查每种方案能否满足生产目标、操作限制和人工审批要求。再以只读方式并行评估，确定输入失效、约束冲突或超出适用范围时如何回退。",
   "I replay past runs and simulate proposed strategies against current practice, checking production targets, operating limits and approval requirements. Shadow runs help define when to fall back if inputs fail, constraints conflict or conditions exceed the model’s scope."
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
   "调整零件尺寸，在三维模型里检查配合和间隙。",
   "Adjust part dimensions and check fit and clearances in 3D."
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
   "切换视角或剖开模型，检查车间里的设备布局和空间关系。",
   "Switch viewpoints and inspect cross-sections to see how equipment fits into a workshop."
  ],
  [
   "我搭建了实时渲染的三维车间模型。评审时，不同专业的同事可以在同一视图中切换图层、隐藏外壳或局部剖切，直接查看哪里存在遮挡或空间冲突。",
   "I built a real-time 3D workshop model for design reviews. Engineers from different disciplines can isolate layers, hide enclosures and cut sections through the model to examine the same obstruction or clearance issue from several angles."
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
   "从操作指令追踪到设备确认和状态回读，定位读数偏差。",
   "Trace a command through acknowledgment and readback to locate conflicting readings."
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
   "连接中断后从断点续传，核对文件是否完整。",
   "Resume interrupted transfers and verify file integrity."
  ],
  [
   "我用 Python 开发了支持断点续传的多线程 TCP 文件共享服务。在两台 Linux 虚拟机之间分别传输一个 500 MB 的文件和一个含 50 个文件的目录，主动断开连接，恢复传输后检查文件完整性。",
   "I built a multithreaded TCP file-sharing service in Python. I tested a 500 MB file and a directory of 50 files between two Linux virtual machines, deliberately interrupted the transfers and checked file integrity after resuming."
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
   "跟随玩家的操作，检查虚拟场景中的动作和反馈。",
   "Follow controller input through a scene and check how virtual objects respond."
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
