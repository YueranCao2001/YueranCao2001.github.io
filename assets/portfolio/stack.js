const areas=[
  [
    "工业控制",
    "Controls",
    "SCADA · I/O",
    "SCADA · System identification · PI control · Interlocks · Simulation",
    "一套装置失联时，只暂停依赖其反馈的调节，其他回路继续运行。多回路共用执行器时，用优先级和互锁处理冲突。联调分别核对指令应答、执行器输出与过程响应，验收方案同时考察联合达标率和最长连续越限时长。",
    "When a unit stops reporting, only the adjustments that depend on its readings pause. I use priorities and interlocks when several loops share an actuator. Commissioning checks distinguish command acknowledgments, actuator outputs and process responses. The acceptance plan measures joint compliance and the longest run of violations.",
    "integration/check",
    "多单元联合验收",
    "Joint acceptance"
  ],
  [
    "大模型训练",
    "LLM training",
    "SFT · LoRA · DPO",
    "PyTorch · Transformers · PEFT · LoRA · QLoRA · DPO",
    "用 LoRA 微调文本抽取模型，只对目标答案计算生成损失。用 4 位 QLoRA 训练意图分类模型，分别统计已支持请求的分类表现和超出服务范围的误接率，判断微调收益与风险。",
    "I use LoRA for structured extraction and compute loss only on the target response. For intent routing, I use 4-bit QLoRA and evaluate both in-scope classification and the risk of accepting unsupported requests.",
    "experiments",
    "查看训练与评测",
    "Training and evaluation"
  ],
  [
    "视觉语言模型",
    "Vision and text",
    "PyTorch · OpenCLIP",
    "PyTorch · Transformers · OpenCLIP · OpenCV · LoRA · QLoRA · ONNX Runtime",
    "图文检索用正确描述的排名衡量领域适配效果。视频分析检查目标能否跨帧稳定跟踪，图表问答则把读数与推理分开计分。部署前在目标硬件上复测精度、存储开销和延迟。",
    "Retrieval ranks measure the effect of domain adaptation. Video tests track consistency across frames. Chart QA tests score visual reading and reasoning separately. Hardware benchmarks compare accuracy, storage and latency.",
    "vision",
    "视觉语言检索",
    "Vision–language retrieval"
  ],
  [
    "知识库搭建",
    "Knowledge bases",
    "RAG · BM25",
    "OCR · Vision–language models · Tantivy · BM25 · pgvector · Reranking · RAG",
    "在内网和离线工作站搭建工程知识库。并行识别文本、复核图表，把公式、表头和适用条件与条款一起索引。按权限和版本筛选，融合关键词与向量检索结果，重排后逐条核对引文。",
    "I build shared and offline engineering indexes. OCR and visual checks run in parallel, keeping formulas, headers and conditions with each clause. I filter by permission and revision, rerank combined BM25 and vector matches and verify each citation.",
    "retrieval/check",
    "文档审读与复核",
    "Document review"
  ],
  [
    "预测与优化",
    "Forecasting",
    "SciPy · XGBoost",
    "NumPy · pandas · SciPy · scikit-learn · Ridge · ExtraTrees · XGBoost · LightGBM · CatBoost",
    "结合机理模型、回归与树模型预测过程变化，分析多个输入对同一指标的影响。用历史回放与仿真检验预测偏差如何改变可行方案、资源消耗和调节成本。",
    "I combine process models, regression and tree ensembles to assess how inputs affect a measured variable. Replay and simulation show how forecast errors change feasibility, resource use and adjustment costs.",
    "forecast",
    "时序预测",
    "Time-series forecasting"
  ],
  [
    "数据与存储",
    "Data systems",
    "SQL · PostgreSQL",
    "SQL · PostgreSQL · MySQL · SQLite · Redis",
    "分别保存采样时间和结果可用时间，重建预测时的已知信息。自动采集和人工录入共用一份批记录，写入时复查字段状态和签字版本，避免迟到的读数覆盖已确认的数据。",
    "I store collection and reporting times separately to reconstruct the information available for each forecast. Automated reads and operator edits share a batch record. A fresh check of the field and signature at write time protects confirmed values from late readings.",
    "systems/check",
    "批记录并发写入",
    "Concurrent writes"
  ],
  [
    "应用与服务",
    "Full stack",
    "React · FastAPI",
    "React · Vue · Electron · FastAPI · Streamlit · REST · SSE",
    "Web 与桌面端共用服务接口，权限校验和版本检查在服务端执行。将耗时计算与会话分离，断线后客户端重新订阅任务进度，避免重复提交计算。",
    "Web and desktop clients share APIs. Services enforce permissions and check revisions. Long-running jobs outlive the session so a reconnecting client can resume progress updates without submitting the calculation twice.",
    "workspace",
    "大模型工作台",
    "LLM workspace"
  ],
  [
    "交付与测试",
    "Delivery",
    "Docker · Linux",
    "Docker · Linux · pytest · Playwright · GitHub Actions",
    "按现场条件打包模型、服务和依赖，验证离线安装与回退。将接口测试与浏览器操作对照，检查关键流程、异常输入与重启恢复，交接时提供可复测的验收步骤。",
    "I package models, services and dependencies for offline installation. API and browser tests cover invalid inputs, restart recovery and rollback. The handover includes repeatable acceptance tests for the target environment.",
    "deployment",
    "部署与交付",
    "Offline deployment"
  ],
  [
    "三维工程与交互",
    "CAD & 3D",
    "CAD · Three.js",
    "SOLIDWORKS · COM · STEP · C# · Three.js · WebGL · OpenGL · Unity · VR",
    "用参数化模型追踪装配依赖，独立测量导出件的配合间隙。在原生 CAD 中重开试制装配，核对引用和质量，再将自重带回计算。三维剖切用于检查检修空间，VR 交互测试追踪手柄输入与渲染状态。",
    "I track dependencies in parametric assemblies and measure clearances on exported geometry. In native CAD trials I reopened assemblies, verified part references and fed mass back into load calculations. I use section views to check access and trace VR input to the rendered frame.",
    "assembly/check",
    "装配与自重校核",
    "Assembly weight"
  ],
  [
    "编程与系统",
    "Systems",
    "Python · C++",
    "Python · TypeScript · JavaScript · C++ · C# · Java · SQL",
    "为数据处理、推理服务、实时图形和网络传输开发软件。跨进程任务通过归属与版本检查控制结果写入，跨设备传输依据接收端的写入位置续传，再校验数据完整性。",
    "My software work spans data pipelines, inference services, real-time graphics and networking. Worker results require ownership and revision checks. File transfers resume at the receiver’s confirmed offset and finish with an integrity check.",
    "transfer",
    "文件断点续传",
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
 let hover=-1,angleX=0,angleY=0,tx=0,ty=0;
 const strength=new Float32Array(nodes.length);
 strength[choice]=1;
 const tau=2*Math.PI;
 let seed=73921;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const dust=Array.from({length:165},()=>[rnd(),rnd(),rnd(),rnd()]);
 const filaments=Array.from({length:nodes.length},()=>Array.from({length:11},()=>[rnd()*2-1,rnd()*2-1,rnd(),rnd()]));
 const sphere=(count)=>Array.from({length:count},(_,i)=>{
   const v=2*(i+.5)/count-1,b=Math.sqrt(1-v*v),a=2.39996323*i;
   return [Math.cos(a)*b,v,Math.sin(a)*b,rnd()];
 });
 const ico=sphere(995),compact=sphere(535);
 const grains=Array.from({length:80},(_,i)=>[rnd()*tau,Math.sqrt(rnd()),rnd(),rnd()]);
 // All nine halos share the same two gradients. Keep them on small,
 // detached canvases and repaint only when the palette changes.
 function halo(color){
   const surface=document.createElement('canvas');
   surface.width=surface.height=192;
   const brush=surface.getContext('2d');
   const gradient=brush.createRadialGradient(96,96,0,96,96,96);
   gradient.addColorStop(0,color);gradient.addColorStop(1,color+'00');
   brush.fillStyle=gradient;brush.fillRect(0,0,192,192);
   return surface;
 }
 let theme,activeHalo,idleHalo,shades;
 function fade(a,b,n){
   const channel=k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-n)+parseInt(b.slice(k,k+2),16)*n);
   return 'rgb('+channel(1)+','+channel(3)+','+channel(5)+')';
 }
 function palette(){
   if(!ctx)return;
   theme=document.documentElement.dataset.theme==='dark'?['#81bbff','#c8eeff','#568ec7','#81eee8','#345e86']:['#1f58a6','#0b2d59','#5e86b4','#117693','#a8c0db'];
   activeHalo=halo(theme[0]);idleHalo=halo(theme[2]);
   shades=Array.from({length:65},(_,i)=>[fade(theme[2],theme[0],i/64),fade(theme[0],theme[3],i/64),fade(theme[1],theme[3],i/64)]);
   invalidate()
 }
 function dot(x,y,size,color,alpha){
   ctx.globalAlpha=Math.max(0,Math.min(1,alpha));ctx.fillStyle=color;
   ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill()
 }
 function glow(x,y,radius,sprite,alpha){
   ctx.globalAlpha=alpha;
   ctx.drawImage(sprite,x-radius,y-radius,radius*2,radius*2)
 }
 const curve=new Float32Array(8);
 function particleAt(u,size,color,opacity){
   const v=1-u,a=v*v*v,b=3*u*v*v,c=3*u*u*v,d=u*u*u;
   dot(a*curve[0]+b*curve[2]+c*curve[4]+d*curve[6],
       a*curve[1]+b*curve[3]+c*curve[5]+d*curve[7],size,color,opacity)
 }
 function draw(clock){
   if(!w||!h||!ctx||!theme)return;
   const [blue,ink,soft,lit,pale]=theme;
   ctx.clearRect(0,0,w,h);
   const ox=cx+angleX*r*.094,oy=cy+angleY*r*.094;
   const scale=mobile?.8:1;
   glow(ox,oy,r*2.6,activeHalo,.11);
   for(const [u,v,s,b] of dust){
     const x=(u-.5)*w*(mobile?.5:.77),y=(v-.5)*h*.88;
     dot(ox+x,oy+y+3*Math.sin(clock*.55+u*50),.36+b*.82,soft,.12+s*.36)
   }
   for(let i=0;i<nodes.length;i++){
     const [x,y]=positions[i],dx=x-ox,dy=y-oy,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len;
     const bend=(i%2?-1:1)*Math.min(len*.22,64)*scale,hot=strength[i];
     const [c,pulseColor,core]=shades[Math.round(hot*64)];
     for(let j=0;j<filaments[i].length;j++){
       const [p,q,v,u]=filaments[i][j],mid=j===0;
       const off=(mid?0:p*r*.93),last=mid?0:q*r*.2;
       curve[0]=ox+px*off;curve[1]=oy+py*off;
       curve[2]=ox+.38*dx+px*(bend+off);curve[3]=oy+.38*dy+py*(bend+off);
       curve[4]=ox+.62*dx+px*(-bend*.63+last);curve[5]=oy+.62*dy+py*(-bend*.63+last);
       curve[6]=x+px*last;curve[7]=y+py*last;
       ctx.strokeStyle=c;ctx.lineWidth=mid?1.05:.65;ctx.globalAlpha=(mid?.44:.092)+hot*(mid?.44:.13);
       ctx.beginPath();ctx.moveTo(curve[0],curve[1]);ctx.bezierCurveTo(curve[2],curve[3],curve[4],curve[5],curve[6],curve[7]);ctx.stroke();
       const speed=.06+v*.036;
       const count=mid?24:mobile?4:8;
       for(let k=0;k<count;k++){
         const z=(u+clock*speed+(k+.1*Math.sin(k*15))/count)%1;
         particleAt(z,(mid?1.16:.6+v*.29)*scale,mid?blue:c,(.32+.6*hot)*Math.min(1,z*4,(1-z)*8));
       }
       if(mid)for(let k=0;k<2;k++){
         const z=(clock*.155+k/2+.07*i)%1;
         const pulse=Math.min(1,z*5,(1-z)*6)*(.16+hot*.64);
         particleAt(z,scale*(1.7+.8*hot),pulseColor,pulse);
       }
     }
     const size=(13+hot*3.5)*scale;
     if(hot<1)glow(x,y,size*2.6,idleHalo,(1-hot)*.15);
     if(hot>0)glow(x,y,size*2.6,activeHalo,hot*.35);
     for(let k=0;k<2;k++){
       ctx.strokeStyle=c;ctx.lineWidth=.8;ctx.globalAlpha=(k===0?.72:.29)+.2*hot;
       ctx.beginPath();ctx.arc(x,y,size*(k?1.33:1),.25*i+clock*.22,clock*.22+.25*i+(k?4.7:tau));ctx.stroke()
     }
     for(let g=0;g<(mobile?42:grains.length);g++){
       const [a,b,d,u]=grains[g];
       const q=a+clock*(.15+d*.29),rr=b*size*.83;
       dot(x+Math.cos(q)*rr,y+Math.sin(q)*rr,scale*(.4+u*.86),d>.62?ink:c,.5+.45*u)
     }
     dot(x,y,scale*(2.8+hot),core,1)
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
   if(!disabled){angleX+=(tx-angleX)*ease;angleY+=(ty-angleY)*ease}
   const current=hover<0?choice:hover;
   for(let i=0;i<strength.length;i++)strength[i]+=((i===current?1:0)-strength[i])*ease;
   draw(elapsed)
   if(!disabled)invalidate()
 }
 function invalidate(){
   if(!raf&&!ended&&ctx&&active&&!board.hidden&&!document.hidden)raf=requestAnimationFrame(animate)
 }
 function refresh(){
   if(ended||board.hidden)return;
   const box=stage.getBoundingClientRect();w=box.width;h=box.height;if(!w||!h)return;
   if(mobile!==(w<760)){hover=-1;tx=ty=0}
   mobile=w<760;dpr=Math.min(mobile?1.5:2,window.devicePixelRatio||1);
   const width=Math.round(w*dpr),height=Math.round(h*dpr);
   const resized=ctx&&(canvas.width!==width||canvas.height!==height);
   if(resized){canvas.width=width;canvas.height=height;ctx.setTransform(dpr,0,0,dpr,0,0)}
   cx=w*.5;cy=h*.5;r=mobile?Math.min(w*.123,56):Math.min(w*.073,75);
   const layout=mobile?
     [[.405,.085],[.595,.085],[.645,.284],[.68,.5],[.645,.716],[.595,.915],[.405,.915],[.355,.716],[.32,.5],[.355,.284]]:
     [[.303,.165],[.5,.192],[.697,.165],[.768,.38],[.768,.62],[.697,.835],[.5,.808],[.303,.835],[.232,.62],[.232,.38]];
   positions=layout.map(([a,b],i)=>{
     const x=w*a,y=h*b,node=nodes[i];
     node.dataset.side=!mobile&&(i===1||i===6)?(i===1?'north':'south'):x>cx?'right':'left';
     node.style.left=x+'px';node.style.top=y+'px';
     node.style.setProperty('--space',Math.min(x,w-x)+'px');
     return [x,y]
   });
   if(resized&&active)draw(elapsed);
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
   hover=-1;tx=ty=0;listView=Boolean(i)||!ctx;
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
     if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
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
 const ro=new ResizeObserver(refresh),io=new IntersectionObserver(entries=>{active=entries[entries.length-1].isIntersecting;prev=0;invalidate()}),
 mo=new MutationObserver(palette);
 ro.observe(stage);io.observe(stage);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 motion.addEventListener('change',updateButton);document.addEventListener('visibilitychange',updateButton);
 palette();select(choice);layout(listView);
 return ()=>{ended=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();mo.disconnect();motion.removeEventListener('change',updateButton);document.removeEventListener('visibilitychange',updateButton)};
}
