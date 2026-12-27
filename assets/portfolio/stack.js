const areas=[
  [
    "模型与视觉",
    "AI & vision",
    "PyTorch · OpenCLIP",
    "PyTorch · Transformers · OpenCLIP · OpenCV · LoRA · QLoRA · ONNX Runtime",
    "围绕图像、视频与文本开展跨模态检索、领域适配和推理优化。通过检索排名、误差分析与压缩实验，权衡模型精度、存储占用和推理延迟。",
    "Vision–language work spans retrieval across images, video and text, domain adaptation and inference optimization. Ranking tests and compression benchmarks reveal trade-offs between accuracy, storage and latency.",
    "vision",
    "视觉语言检索",
    "Vision–language retrieval"
  ],
  [
    "知识检索",
    "Retrieval",
    "RAG · BM25",
    "OCR · BM25 · Embeddings · Reranking · RAG · LangGraph · Tantivy",
    "结合版面解析、全文检索、向量召回与重排，从技术文档中定位证据。检索范围由用户权限和文档版本决定，生成的回答附有可回查的引文。",
    "Layout analysis, full-text search, vector retrieval and reranking locate evidence in technical documents. Access and revision checks filter sources. Citations link answers to the original passages.",
    "retrieval",
    "知识检索与评测",
    "Retrieval & evaluation"
  ],
  [
    "预测与优化",
    "Forecasting",
    "SciPy · XGBoost",
    "NumPy · pandas · SciPy · scikit-learn · Ridge · ExtraTrees · XGBoost · LightGBM · CatBoost",
    "用回归和树模型预测生产过程的变化，在设备约束下优化调度和调节策略。结合历史回放与仿真，评估预测误差、质量风险、资源消耗和调节成本。",
    "Regression and tree models forecast process changes. Optimization compares operating strategies within equipment limits. Replays and simulations quantify forecast errors, quality risks, resource use and adjustment costs.",
    "forecast",
    "时序预测",
    "Time-series forecasting"
  ],
  [
    "数据与存储",
    "Data systems",
    "SQL · PostgreSQL",
    "SQL · PostgreSQL · MySQL · SQLite · Redis",
    "设计关系型数据模型，管理设计修订、生产批次和时序记录，用缓存加速高频查询。分别记录采样时间与数据可用时间，便于回溯预测依据和复现实验。",
    "Relational databases track design revisions, production batches and time series. Caching speeds up frequent queries. Recording both sample and availability times lets engineers reconstruct forecast inputs.",
    "alignment",
    "多源数据对齐",
    "Data alignment"
  ],
  [
    "应用与服务",
    "Full stack",
    "React · FastAPI",
    "React · Vue · Electron · FastAPI · Streamlit · REST · SSE",
    "为 Web 和桌面应用开发交互界面、业务服务及模型接口。后台队列调度耗时任务，服务端持续推送进度，客户端重连后可继续接收更新。",
    "Web and desktop applications share business services and model APIs. Queues handle long-running jobs while the server streams progress. Clients can reconnect and resume updates without restarting a job.",
    "workspace",
    "大模型工作台",
    "LLM workspace"
  ],
  [
    "交付与测试",
    "Delivery",
    "Docker · Linux",
    "Docker · Linux · pytest · Playwright · GitHub Actions",
    "根据现场硬件与网络条件打包模型、服务和依赖。结合接口测试与浏览器回归测试验证核心流程、异常处理和断线恢复，发布前复核离线安装与回滚步骤。",
    "Models, services and dependencies are packaged for the site’s hardware and network. API and browser tests cover core workflows, errors and reconnection. Release checks include offline setup and rollback.",
    "deployment",
    "部署与交付",
    "On-site deployment"
  ],
  [
    "图形与交互",
    "3D & VR",
    "Three.js · Unity",
    "Three.js · WebGL · OpenGL · Unity · VR · C# · CAD · STEP",
    "结合参数化建模、实时渲染与空间交互，开发装配检查、布局评审和沉浸式应用。剖面与分层视图用于核对空间关系，VR 场景支持导航、抓取与物体操作。",
    "Parametric modeling and real-time rendering support assembly checks, layout reviews and VR. Section views and layers reveal spatial relationships. In VR, users can navigate a scene and manipulate objects.",
    "assembly",
    "参数化装配",
    "Parametric assembly"
  ],
  [
    "编程与系统",
    "Systems",
    "Python · C++",
    "Python · TypeScript · JavaScript · C++ · C# · Java · SQL",
    "开发数据处理工具、模型服务、图形应用和并发网络程序。跨进程或跨设备协作时，重点处理状态同步、错误恢复和数据完整性，让中断的任务能安全继续。",
    "Projects span data pipelines, model services, graphics and concurrent network applications. State synchronization, error recovery and integrity checks help jobs resume safely across processes and devices.",
    "transfer",
    "文件传输与恢复",
    "Resumable transfers"
  ]
];
let choice=0,listView=false,stopped=false;
export function stack(t){
 const label=(a)=>t(a[0],a[1]);
 return `<div class="stack-map">
   <div class="section-heading stack-head"><h2 id="stack-title">${t('技术栈','Tech stack')}</h2>
    <div class="net-controls">
      <button type="button" class="net-motion" hidden></button>
      <div role="group" aria-labelledby="stack-title">
        <button type="button" data-layout="net" aria-pressed="true">${t('图谱','Map')}</button>
        <button type="button" data-layout="list" aria-pressed="false">${t('列表','List')}</button>
      </div>
    </div></div>
   <div class="net-board">
    <div class="net-drawing" role="group" aria-labelledby="stack-title" aria-description="${t('方向键切换技术方向，Tab 键前往对应项目','Use arrow keys to select a field, then Tab to reach the project link')}">
    <canvas aria-hidden="true"></canvas>
    ${areas.map((a,i)=>`<button type="button" class="net-node" data-branch="${i}" aria-pressed="${i===choice}" aria-controls="branch-readout"><i aria-hidden="true"></i><span><strong>${label(a)}</strong><small>${a[2]}</small></span></button>`).join('')}
    </div>
    <div id="branch-readout" aria-live="polite" aria-atomic="true"></div>
   </div>
   <dl class="net-list" hidden>${areas.map(a=>`<div><dt><a href="#projects/${a[6]}">${label(a)} ↗</a></dt><dd>${a[3]}</dd></div>`).join('')}</dl>
  </div>`
}

export function mountStack(root,t){
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),stage=canvas.parentNode,
 nodes=[...root.querySelectorAll('.net-node')],panel=root.querySelector('#branch-readout'),pause=root.querySelector('.net-motion'),
 board=root.querySelector('.net-board'),list=root.querySelector('.net-list'),layouts=[...root.querySelectorAll('[data-layout]')];
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,dpr,r,cx,cy,mobile,positions=[],active=true,ended=false,raf=0,prev=0,elapsed=.1,disabled=motion.matches;
 let hover=-1,angleX=0,angleY=0,tx=0,ty=0,strength=nodes.map((b,i)=>i===choice?1:0);
 const tau=2*Math.PI;
 let seed=73921;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const dust=Array.from({length:165},()=>[rnd(),rnd(),rnd(),rnd()]);
 const filaments=Array.from({length:8},()=>Array.from({length:11},()=>[rnd()*2-1,rnd()*2-1,rnd(),rnd()]));
 const sphere=(count)=>Array.from({length:count},(_,i)=>{
   const v=2*(i+.5)/count-1,b=Math.sqrt(1-v*v),a=2.39996323*i;
   return [Math.cos(a)*b,v,Math.sin(a)*b,rnd()];
 });
 const ico=sphere(995),compact=sphere(535);
 const grains=Array.from({length:80},(_,i)=>[rnd()*tau,Math.sqrt(rnd()),rnd(),rnd()]);
 let theme;
 function palette(){
   theme=document.documentElement.dataset.theme==='dark'?['#81bbff','#c8eeff','#568ec7','#81eee8','#345e86']:['#1f58a6','#0b2d59','#5e86b4','#117693','#a8c0db'];
   invalidate()
 }
 function dot(x,y,size,color,alpha){
   ctx.globalAlpha=Math.max(0,Math.min(1,alpha));ctx.fillStyle=color;
   ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill()
 }
 function glow(x,y,radius,color,alpha){
   const m=ctx.createRadialGradient(x,y,0,x,y,radius);m.addColorStop(0,color);m.addColorStop(1,color+'00');
   ctx.globalAlpha=alpha;ctx.fillStyle=m;ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
 }
 function edge(x0,y0,x1,y1,x2,y2,x3,y3,u){
   const v=1-u,a=v*v*v,b=3*u*v*v,c=3*u*u*v,d=u*u*u;
   return [a*x0+b*x1+c*x2+d*x3,a*y0+b*y1+c*y2+d*y3];
 }
 function draw(clock){
   if(!w||!h||!ctx||!theme)return;
   const [blue,ink,soft,lit,pale]=theme;
   ctx.clearRect(0,0,w,h);
   const current=hover>=0?hover:choice;
   const ox=cx+angleX*r*.094,oy=cy+angleY*r*.094;
   const scale=mobile?.8:1;
   glow(ox,oy,r*2.6,blue,.11);
   for(const [u,v,s,b] of dust){
     const x=(u-.5)*w*(mobile?.5:.77),y=(v-.5)*h*.88;
     dot(ox+x,oy+y+3*Math.sin(clock*.55+u*50),.36+b*.82,soft,.12+s*.36)
   }
   for(let i=0;i<8;i++){
     const [x,y]=positions[i],dx=x-ox,dy=y-oy,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len;
     const bend=(i%2?-1:1)*Math.min(len*.22,64)*scale,hot=strength[i];
     const c=hot>.5?blue:soft;
     for(let j=0;j<filaments[i].length;j++){
       const [p,q,v,u]=filaments[i][j],mid=j===0;
       const off=(mid?0:p*r*.93),last=mid?0:q*r*.2;
       const coords=[ox+px*off,oy+py*off,ox+.38*dx+px*(bend+off),oy+.38*dy+py*(bend+off),
         ox+.62*dx+px*(-bend*.63+last),oy+.62*dy+py*(-bend*.63+last),x+px*last,y+py*last];
       ctx.strokeStyle=c;ctx.lineWidth=mid?1.05:.65;ctx.globalAlpha=(mid?.44:.092)+hot*(mid?.44:.13);
       ctx.beginPath();ctx.moveTo(coords[0],coords[1]);ctx.bezierCurveTo(...coords.slice(2));ctx.stroke();
       const speed=.06+v*.036;
       const count=mid?24:mobile?4:8;
       for(let k=0;k<count;k++){
         const z=(u+clock*speed+(k+.1*Math.sin(k*15))/count)%1;
         const [a,b]=edge(...coords,z);
         dot(a,b,(mid?1.16:.6+v*.29)*scale,mid?blue:c,(.32+.6*hot)*Math.min(1,z*4,(1-z)*8));
       }
       if(mid)for(let k=0;k<2;k++){
         const z=(clock*.155+k/2+.07*i)%1,[a,b]=edge(...coords,z);
         const pulse=Math.min(1,z*5,(1-z)*6)*(.16+hot*.64);
         dot(a,b,scale*(1.7+.8*hot),hot>.4?lit:blue,pulse);
       }
     }
     const size=(13+hot*3.5)*scale;
     glow(x,y,size*2.6,c,.15+hot*.2);
     for(let k=0;k<2;k++){
       ctx.strokeStyle=c;ctx.lineWidth=.8;ctx.globalAlpha=(k===0?.72:.29)+.2*hot;
       ctx.beginPath();ctx.arc(x,y,size*(k?1.33:1),.25*i+clock*.22,clock*.22+.25*i+(k?4.7:tau));ctx.stroke()
     }
     for(let g=0;g<(mobile?42:grains.length);g++){
       const [a,b,d,u]=grains[g];
       const q=a+clock*(.15+d*.29),rr=b*size*.83;
       dot(x+Math.cos(q)*rr,y+Math.sin(q)*rr,scale*(.4+u*.86),d>.62?ink:c,.5+.45*u)
     }
     dot(x,y,scale*(2.8+hot),i===current?lit:ink,1)
   }
   ctx.save();ctx.translate(ox,oy);
   for(let j=0;j<3;j++){
     ctx.strokeStyle=soft;ctx.globalAlpha=.4;ctx.lineWidth=.72;
     ctx.beginPath();ctx.ellipse(0,0,r*(1.23+j*.1),r*(.7+j*.09),j*1.34+clock*.045,0,tau);ctx.stroke()
   }
   const rot=clock*.145+angleX*.27,cr=Math.cos(rot),sr=Math.sin(rot);
   const tilt=.36*Math.cos(clock*.175)+angleY*.3,ct=Math.cos(tilt),st=Math.sin(tilt);
   for(const [x,y,z,s] of mobile?compact:ico){
     const a=x*cr-z*sr,b=z*cr+x*sr,Y=y*ct+b*st,Z=b*ct-y*st;
     const m=1+.04*Math.sin(y*12+clock*1.1+x*4),radius=m*r*(1+.035*Z);
     const depth=(Z+1)*.5;
     dot(a*radius,Y*radius,(.44+depth*.86+s*.5)*scale,s>.87?lit:depth>.62?ink:blue,.19+depth*.68)
   }
   for(let j=0;j<5;j++){
     const phi=j*.88+clock*.14,cos=Math.cos(phi),sin=Math.sin(phi);
     const count=mobile?64:106;
     for(let k=0;k<count;k++){
       const a=k*tau/count+clock*(.12+j*.014),x=r*Math.sin(a)*(j<3?1.15:.97),y=r*.45*Math.cos(a);
       dot(x*cos-y*sin,x*sin+y*cos,scale*(k%15===0?1.68:.85),j%2===0?blue:lit,.55+.36*Math.cos(a))
     }
   }
   ctx.restore();ctx.globalAlpha=1;
 }
 function animate(now){
   raf=0;
   if(ended||board.hidden||!active||document.hidden)return;
   const dt=prev?Math.max(0,Math.min(64,now-prev)):0;
   if(!disabled)elapsed+=dt*.001;
   prev=now;
   const ease=disabled?1:1-Math.exp(-dt/185);
   angleX+=(tx-angleX)*ease;angleY+=(ty-angleY)*ease;
   strength=strength.map((s,i)=>s+((i===(hover<0?choice:hover)?1:0)-s)*ease);
   draw(elapsed)
   if(!disabled)invalidate()
 }
 function invalidate(){
   if(!raf&&!ended&&ctx&&active&&!board.hidden&&!document.hidden)raf=requestAnimationFrame(animate)
 }
 function refresh(){
   if(ended||board.hidden)return;
   const box=stage.getBoundingClientRect();w=box.width;h=box.height;if(!w||!h)return;
   mobile=w<760;dpr=Math.min(2,window.devicePixelRatio||1);
   if(ctx){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
   cx=w*.5;cy=h*.5;r=mobile?Math.min(w*.123,56):Math.min(w*.073,75);
   const layout=mobile?[[.405,.105],[.595,.105],[.67,.341],[.67,.659],[.595,.895],[.405,.895],[.33,.659],[.33,.341]]:[[.299,.225],[.5,.192],[.701,.225],[.771,.5],[.701,.775],[.5,.808],[.299,.775],[.229,.5]];
   positions=layout.map(([a,b],i)=>{
     const x=w*a,y=h*b,node=nodes[i];
     node.dataset.side=!mobile&&(i===1||i===5)?(i===1?'north':'south'):x>cx?'right':'left';
     node.style.left=x+'px';node.style.top=y+'px';
     node.style.setProperty('--space',Math.min(x,w-x)+'px');
     return [x,y]
   });
   invalidate()
 }
 function select(i){
   choice=i;
    // Arrow keys move within the group. Tab takes the selected project link.
    nodes.forEach((b,j)=>{
      b.tabIndex=j===i?0:-1;
      b.setAttribute('aria-pressed',String(j===i));
    });
   const a=areas[i];
   panel.innerHTML=`<div><h3>${t(a[0],a[1])}</h3><p>${t(a[4],a[5])}</p><div class="net-tools">${a[3]}</div></div><a href="#projects/${a[6]}">${t(a[7],a[8])} ↗</a>`;
   invalidate()
 }
 function updateButton(){
   disabled=motion.matches||stopped;
   pause.hidden=motion.matches||board.hidden;
   pause.setAttribute('aria-label',stopped?t('播放粒子动画','Play particles'):t('暂停粒子动画','Pause particles'));
   pause.title=pause.getAttribute('aria-label');
   pause.innerHTML=`<svg viewBox="0 0 18 18" aria-hidden="true" width="16" height="16" fill="currentColor"><path d="${stopped?'M5 2l11 7-11 7Z':'M4 3h3v12H4zM11 3h3v12h-3z'}"/></svg>`;
   prev=0;invalidate()
 }
 function layout(i){
   listView=Boolean(i)||!ctx;
   list.hidden=!listView;board.hidden=listView;
   layouts[0].disabled=!ctx;
   layouts.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===Number(listView))));
   updateButton();refresh();
 }
 nodes.forEach((b,i)=>{
   b.onclick=()=>{hover=-1;select(i)};
   b.onpointerenter=ev=>{if(ev.pointerType==='mouse'){hover=i;invalidate()}};
   b.onpointerleave=()=>{hover=-1;invalidate()};
   b.onfocus=()=>{if(b.matches(':focus-visible'))select(i)};
   b.onkeydown=e=>{
     const j={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:nodes.length-1}[e.key];
     if(j===undefined)return;
     e.preventDefault();hover=-1;const ix=(j+nodes.length)%nodes.length;
     nodes[ix].focus();if(choice!==ix)select(ix)
   }
 });
 stage.onpointermove=e=>{
   if(disabled||e.pointerType!=='mouse')return;
   const box=stage.getBoundingClientRect();
   tx=(e.clientX-box.left)/w*2-1;ty=(e.clientY-box.top)/h*2-1;
 };
 stage.onpointerleave=()=>{tx=0;ty=0;hover=-1;invalidate()};
 layouts.forEach((b,i)=>b.onclick=()=>layout(i));
 pause.onclick=()=>{stopped=!stopped;updateButton()};
 const ro=new ResizeObserver(refresh),io=new IntersectionObserver(([e])=>{active=e.isIntersecting;prev=0;invalidate()}),
 mo=new MutationObserver(palette);
 ro.observe(stage);io.observe(stage);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 motion.addEventListener('change',updateButton);document.addEventListener('visibilitychange',updateButton);
 palette();select(choice);layout(listView);
 return ()=>{ended=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();mo.disconnect();motion.removeEventListener('change',updateButton);document.removeEventListener('visibilitychange',updateButton)};
}
