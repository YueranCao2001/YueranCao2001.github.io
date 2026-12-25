// Project families, grouped by method to avoid identifying client work.
export const stories=[
  [
    "workspace",
    [
      "大模型工作平台",
      "LLM workspace"
    ],
    [
      "平台开发",
      "Platform"
    ],
    [
      "把项目文件、连续对话和后台任务放进同一个工作区，结果可以回查、对照和复核。",
      "A shared workspace for files, conversations and background tasks, with a record of how each result was produced."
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
      "语言模型与检索",
      "Language & retrieval"
    ],
    [
      "应用与实验",
      "Applications"
    ],
    [
      "一次错误回答，可能是没有找到证据，也可能是模型读错了。两者需要分开测。",
      "A wrong answer can start with a missed passage or a model misreading it. I test the two separately."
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
      "时序预测与验证",
      "Forecasting"
    ],
    [
      "建模与评估",
      "Modeling"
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
      "决策系统",
      "Decision systems"
    ],
    [
      "比较候选方案时，先排除不可行的选择，再看剩下的方案各自付出了什么代价。",
      "I rule out infeasible options first, then compare the costs and trade-offs of the remaining choices."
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
      "SurgClip"
    ],
    [
      "第一作者 · CSCWD 2026",
      "First author · CSCWD 2026"
    ],
    [
      "把一帧画面和阶段描述映射到同一空间，研究轻量适配器如何改变匹配结果。",
      "Image frames and phase descriptions share an embedding space. A lightweight adapter changes how they match."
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
      "模型效率与生成",
      "Model efficiency"
    ],
    [
      "研究与课程实验",
      "Research & coursework"
    ],
    [
      "测量模型缩小后，哪些能力保留下来，哪些开销真正降了下来。",
      "When a model gets smaller, which capabilities survive and which costs actually fall?"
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
      "Software systems"
    ],
    [
      "软件工程",
      "Software engineering"
    ],
    [
      "请求重试、连接中断、版本切换之后，使用者看到的结果还可靠吗？",
      "What happens to the result when a request is retried, a connection drops or a version changes?"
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
      "图形、游戏与交互",
      "Graphics & interaction"
    ],
    [
      "开发与团队原型",
      "Development & prototypes"
    ],
    [
      "从实时渲染到空间交互，用画面和反馈让使用者看懂每次操作带来的变化。",
      "From real-time rendering to spatial interaction, I use visual feedback to make the effects of user input legible."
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

export function gallery(t){
  return `<figure class="work-plate" translate="no" aria-label="${t('按技术方向浏览项目','Browse work by topic')}" aria-roledescription="${t('轮播图','carousel')}">
    <div class="work-drawing">
      <canvas width="640" height="354" aria-hidden="true"></canvas>
      <div class="plate-heading"><span class="work-number"></span><span class="work-type"></span></div>
      <button class="work-motion" type="button"></button>
    </div>
    <div class="work-control">
      <button class="previous-work" type="button" aria-label="${t('上一组','Previous topic')}">←</button>
      <label class="work-title"><select aria-label="${t('选择项目方向','Select a topic')}">${stories.map((x,i)=>`<option value="${i}">${t(...x[1])}</option>`).join('')}</select><span aria-hidden="true">⌄</span></label>
      <button class="next-work" type="button" aria-label="${t('下一组','Next topic')}">→</button>
    </div>
    <figcaption aria-live="polite" aria-atomic="true"><p></p><a href="#projects">${t('阅读详情','Details')} ↗</a></figcaption>
    <div class="work-index">${stories.map((x,i)=>`<button type="button" data-work="${i}" aria-label="${t(...x[1])}" title="${t(...x[1])}"></button>`).join('')}</div>
  </figure>`;
}

function field(kind,mobile){
  // Procedural illustrations only. No project, customer, or telemetry data.
  const nx=mobile?100:144,ny=mobile?45:62,N=nx*ny;
  const points=new Float32Array(N*4),{sin,cos,PI,sqrt,abs}=Math,tau=2*PI;
  let seed=1139;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const noise=()=>rnd()+rnd()+rnd()-1.5;
  for(let i=0;i<N;i++){
    const u=(i%nx)/(nx-1),v=Math.floor(i/nx)/(ny-1),a=tau*u,b=tau*v;
    let x=0,y=0,z=0,hue=0;
    if(kind===0){
      // A luminous inference core and bundles of parallel input and output streams.
      if(i%5<2){
        const m=i*2.399963,h=1-2*i/N,r=sqrt(1-h*h),skin=1+.085*sin(6*m+9*h);
        x=94*r*cos(m)*skin;y=96*h*skin;z=r*sin(m);
        hue=(h<-.54||z>.68)?2:1;
      }else{
        const side=i%2?-1:1, lane=Math.floor(v*6)%6,span=32+264*u;
        const edge=v*6-lane-.5;
        x=side*span; y=(lane-2.5)*34*(.12+u)+sin(u*7+lane*.75+side)*21*u+edge*(12+18*u);
        z=.5*cos(a+lane)+edge*.7;
        hue=side===1?(lane===2||lane===3?2:1):0;
        if(i%13===0){x*=.78;y*=1.15;hue=2;}
      }
    }else if(kind===1){
      const k=i%6,m=i*2.39996,r=45*sqrt(rnd()),cx=[-209,-111,-108,75,109,216][k],cy=[1,-73,80,-72,80,-10][k];
      x=cx+r*1.2*cos(m);y=cy+r*sin(m);z=sin(5*a+2*b);hue=k===3||k===5?2:0;
      if(i%4===0){x=-209+425*u;y=sin(u*PI)*(-70+v*130)+noise()*3;hue=i%8?2:1;}
    }else if(kind===2){
      x=(u-.5)*565;y=96*(v-.5)+sin(12*u+v*2)*43-49*cos(22*u-2*v)+cos(48*u+v*3)*13;
      z=sin(4*b+u*3);hue=u>.64?2:(i%9===0?1:0);
      if(u>.64)y+=120*(v-.5)*(u-.64);
    }else if(kind===3){
      x=(u-.5)*403+137*(v-.5);y=(v-.5)*172+21*sin(a)*cos(b)-60*cos(1.4*a)*sin(v*3);
      z=.5*cos(a)+.4*sin(b);hue=abs(v-(.46+.21*cos(a*1.24)))<.04?2:0;
    }else if(kind===4){
      const ring=26+v*96,ang=a+v*.75,which=i%2?1:-1;
      x=which*112+ring*cos(ang)*.97;y=ring*.88*sin(ang);z=cos(4*ang+8*v);
      hue=which>0?2:0;
      if(i%7===0){x=(u-.5)*222;y=34*sin(u*PI)*(v-.5);hue=1;}
    }else if(kind===5){
      const group=i%5,taper=[1,.76,.47,.66,.88][group];
      x=(group-2)*113+(u-.5)*79*taper;y=(v-.5)*216*taper-(u-.5)*48;z=sin(a*4)+cos(b);
      hue=group===2?2:group%2;
      if(i%6===0){x=(v-.5)*450;y=(u-.5)*(80+250*abs(v-.5));z*=.35;}
    }else if(kind===6){
      const k=i%4;x=(u-v)*181;y=(u+v-1)*68+(k-1.5)*45;z=sin(4*a+2*b);hue=k===3?2:k===1?1:0;
      if(i%13===0){x=180*(i%2?1:-1);y=(u-.5)*137;hue=2;}
    }else{
      const r=134+51*cos(3*a)+31*cos(b+2*a);
      x=1.31*r*cos(2*a+.35);y=.64*r*sin(2*a+.35)+52*sin(3*a)+24*sin(b+2*a);
      z=cos(b+2*a);hue=sin(3*a)>.5?2:sin(b)>.6?1:0;
    }
    const q=i*4;
    points[q]=x;points[q+1]=y;points[q+2]=Math.max(-1,Math.min(1,z));points[q+3]=hue;
  }
  return points;
}

let chapter=0,halted=null;
export function mountGallery(root,t){
  const $=sel=>root.querySelector(sel),canvas=$('canvas'),ctx=canvas.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width: 700px)').matches;
  const fields=new Map(),get=i=>{if(!fields.has(i))fields.set(i,field(i,mobile));return fields.get(i);};
  let target=get(chapter),state=target.slice(),from=state.slice();
  let stopped=halted??reduce.matches,visible=true,raf=0,last=0,phase=0,progress=1;
  let px=0,py=0,force=0,active=false,start=null;
  const hues=['#66d8c5','#e6fff4','#ffab6c'];
  function paint(){
    if(!ctx)return;
    ctx.clearRect(0,0,640,354);
    const ease=progress*progress*(3-2*progress);
    let tone=-1;
    const sway=Math.sin(phase*.6)*7,dy=Math.cos(phase*.74)*4;
    const drag=force*.42;
    for(let n=0;n<target.length;n+=4){
      if(progress<1){
        const f=Math.min(1,Math.max(0,1.15*ease-(n%61)*.00245));
        for(let k=0;k<3;k++)state[n+k]=from[n+k]+(target[n+k]-from[n+k])*f;
        state[n+3]=f<.5?from[n+3]:target[n+3];
      }
      const depth=state[n+2],col=state[n+3];
      let x=320+state[n]+depth*sway,y=180+state[n+1]+dy*depth;
      if(force>.01){
        const vx=x-px,vy=y-py,d=vx*vx+vy*vy;
        if(d<9100){const f=(1-d/9100)**3*drag;x+=vx*f;y+=vy*f;}
      }
      if(col!==tone){ctx.fillStyle=hues[col];tone=col;}
      ctx.globalAlpha=.53+.27*depth+(col===2?.12:0);
      const size=(mobile?2.05:1.64)+depth*.51+(n%29===0?.85:0);
      ctx.fillRect(x,y,size,size);
    }
    ctx.globalAlpha=1;
  }
  function tick(now){
    raf=0;
    if(!visible||document.hidden||stopped||!ctx)return;
    if(now-last>=(progress<1?16:40)){
      const dt=Math.min(64,now-last);last=now;phase+=dt*.001;
      force+=((active?1:0)-force)*.22;
      if(progress<1){progress=Math.min(1,progress+dt/760);if(progress===1)state.set(target);}
      paint();
    }
    raf=requestAnimationFrame(tick);
  }
  function schedule(){
    cancelAnimationFrame(raf);
    if(!stopped&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick);}
  }
  const select=$('select'),steps=[...root.querySelectorAll('[data-work]')];
  function choose(n){
    chapter=(n+stories.length)%stories.length;
    const entry=stories[chapter];
    select.value=String(chapter);
    $('.work-type').textContent=t(...entry[2]);
    $('.work-number').textContent=String(chapter+1).padStart(2,'0')+' / '+String(stories.length).padStart(2,'0');
    $('figcaption p').textContent=t(...entry[3]);
    $('figcaption a').href=entry[0]==='vision'?'#surgclip':'#projects/'+entry[0];
    steps.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(chapter===i)));
    if(target!==get(chapter)){
      from.set(state);target=get(chapter);progress=stopped?1:0;
      if(stopped){state.set(target);paint();}
    }
  }
  function pause(value){
    stopped=value;
    if(stopped){force=0;progress=1;state.set(target);paint();}
    const btn=$('.work-motion');
    btn.title=stopped?t('播放动效','Play motion'):t('暂停动效','Pause motion');
    btn.setAttribute('aria-label',btn.title);
    btn.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${stopped?'M4 2L14 8 4 14Z':'M4 3h2.5v10H4zM9.5 3H12v10H9.5z'}"/></svg>`;
    schedule();
  }
  select.onchange=()=>choose(Number(select.value));
  steps.forEach((btn,i)=>btn.onclick=()=>choose(i));
  $('.next-work').onclick=()=>choose(chapter+1);
  $('.previous-work').onclick=()=>choose(chapter-1);
  $('.work-motion').onclick=()=>{halted=!stopped;pause(halted);};
  root.onkeydown=e=>{
    if(e.target===select||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();choose(chapter+(e.key==='ArrowRight'?1:-1));
  };
  canvas.onpointerdown=e=>{start=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};
  canvas.onpointerup=e=>{
    if(start){
      const x=e.clientX-start[0],y=e.clientY-start[1];
      if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)choose(chapter+(x<0?1:-1));
    }
    start=null;
  };
  canvas.onpointercancel=()=>{start=null;};
  canvas.onpointermove=e=>{
    if(stopped||e.pointerType==='touch')return;
    const r=canvas.getBoundingClientRect();px=(e.clientX-r.left)*640/r.width;py=(e.clientY-r.top)*354/r.height;active=true;
  };
  canvas.onpointerleave=()=>{active=false;};
  function fit(){
    if(!ctx)return;
    const w=Math.max(640,Math.min(1440,Math.round(canvas.clientWidth*(devicePixelRatio||1))));
    canvas.width=w;canvas.height=Math.round(w*354/640);ctx.setTransform(w/640,0,0,canvas.height/354,0,0);paint();
  }
  const change=()=>{halted=null;pause(reduce.matches);};
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
  const ro=new ResizeObserver(fit);ro.observe(canvas);io.observe(root);
  document.addEventListener('visibilitychange',schedule);
  reduce.addEventListener('change',change);
  choose(chapter);fit();pause(stopped);
  return ()=>{visible=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',schedule);reduce.removeEventListener('change',change);};
}
