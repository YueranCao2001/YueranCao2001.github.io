import {cloudViewer} from './particles.js?v=prism-76';
import {cloud} from './workshop.js?v=prism-66';

const keys=['aisle','survey','generation','retrieval','decisions','graphics','integration','development','product','research','teaching','practice','honors','education'];
// A few reusable contexts are shared across the whole page, regardless of
// how many chapters were opened or which language is selected.
const renderers=[];
// Short, subject-specific silhouettes between emission and convergence.
function chapterBridge(group,u,v,r,angle){
  const tau=Math.PI*2;
  if(group===4){
    // A speech bubble and three asynchronous typing indicators.
    if(u<.36){
      const k=Math.floor(3*v)-1;
      return [k*70+12*Math.cos(angle),-13+12*Math.sin(angle),0,(k===0?1:-1)*7]
    }
    const shell=[[-140,-85],[140,-85],[154,-71],[154,48],[140,62],[-37,62],[-88,102],[-88,62],[-140,62],[-154,48],[-154,-71],[-140,-85]];
    const n=Math.floor(v*11),[x,y]=shell[n],[a,b]=shell[n+1];
    return [x+(a-x)*r,y+(b-y)*r,0,0];
  }
  if(group===5){
    // A spread of pages with a shared spine.
    const s=r<.5?-1:1,layer=Math.floor(u*4);
    return [s*166*v,49+layer*12-(77+layer*9)*Math.sin(v*2.18),0,v*(layer+1)*3];
  }
  if(group===6){
    const a=Math.floor(v*10),from=a*tau/10-Math.PI/2,to=from+tau/10;
    const d=a%2?43:97,e=a%2?97:43;
    return u<.57?[Math.cos(from)*d*(1-r)+Math.cos(to)*e*r,Math.sin(from)*d*(1-r)+Math.sin(to)*e*r,0,0]:
      [Math.cos(angle)*122,Math.sin(angle)*122,5*Math.cos(angle),5*Math.sin(angle)];
  }
  // Three signals, with aligned samples along a common time axis.
  const x=(v-.5)*395,j=Math.floor(u*3)-1;
  const s=Math.sin(4*tau*v+.47*j)*Math.exp(-((v-.49)**2)/.045);
  return [x,56*j+34*s,0,9*s]
}
const compact={pool:renderers,model:careerModel,bridge:chapterBridge,flows:{
  aisle:1,survey:4,development:2,product:4,research:7,practice:7,honors:6,education:5,teaching:0
}};
export function mountCareer(root,t){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width:960px)');
  const labels=[
    t('工程工作台 · 通道净宽比对','AI workspace · Aisle clearances'),
    t('现场调研与需求核验','Field requirements'),
    t('设计约束与工具调用','Design constraints and tools'),
    t('检索证据与引用核验','Retrieval and citation checks'),
    t('多回路控制与工况优化','Process control and optimization'),
    t('三维场景与空间布局','3D layout review'),
    t('现场集成与信号回读','Integration and readback')
  ];
  const headings=[...root.querySelectorAll('.current .fde-details')];
  const slots=new Map();
  const main=root.querySelector('[data-figure="aisle"]');
  const cleanup=new AbortController(),listen=(el,type,cb)=>el.addEventListener(type,cb,{passive:true,signal:cleanup.signal});
  function sync(rec){
    const active=rec.inView&&!document.hidden;
    if(!active){
      if(rec.art){
        rec.art.visible(false);
        rec.ready=!!rec.board.querySelector('canvas[data-ready],svg');
        rec.art.destroy();rec.art=null;
      }
      return;
    }
    if(rec.art)return;
    rec.art=cloudViewer(rec.board,()=>{},keys,compact);
    rec.art.show(rec.id,false,reduce.matches||rec.ready);
    rec.art.visible(true);
  }
  const io=new IntersectionObserver(entries=>{
    for(const e of entries)slots.get(e.target).inView=e.isIntersecting;
    for(const rec of slots.values())if(!rec.inView)sync(rec);
    for(const rec of slots.values())if(rec.inView)sync(rec);
  },{rootMargin:'12px 0px'});
  for(const el of root.querySelectorAll('[data-figure]')){
    const board=el.querySelector('.cloud-surface'),btn=el.querySelector('button');
    const rec={el,board,id:el.dataset.figure,inView:false,art:null,ready:false};
    slots.set(el,rec);io.observe(el);
    listen(board,'pointermove',e=>rec.art?.touch(e));
    listen(board,'pointerleave',e=>rec.art?.leave(e));
    listen(board,'pointercancel',e=>rec.art?.leave(e));
    listen(btn,'click',()=>{if(!reduce.matches)rec.art?.show(rec.id,true)});
  }
  function select(i){
    const rec=slots.get(main);
    if(narrow.matches)i=0;
    main.setAttribute('aria-label',labels[i]);
    if(rec.id===keys[i])return;
    rec.id=keys[i];rec.ready=false;
    rec.art?.show(rec.id,false,reduce.matches);
  }
  function current(){
    const open=headings.filter(el=>el.open);
    if(!open.length)return 0;
    const top=Math.min(270,innerHeight*.42);
    const selected=open.find(el=>el.getBoundingClientRect().bottom>top)||open.at(-1);
    return headings.indexOf(selected)+1;
  }
  let scrollFrame=0;
  function track(){
    if(scrollFrame||narrow.matches||!slots.get(main).inView||headings.filter(el=>el.open).length<2)return;
    scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;select(current())});
  }
  headings.forEach((el,i)=>listen(el,'toggle',()=>select(el.open?i+1:current())));
  listen(window,'scroll',track);listen(narrow,'change',()=>select(current()));
  listen(document,'visibilitychange',()=>slots.forEach(sync));
  listen(reduce,'change',()=>slots.forEach(r=>r.art?.show(r.id,true,reduce.matches)));
  // Only pin a column if its complete content fits below the navigation bar.
  const rails=[...root.querySelectorAll('.role-heading,.career-extra>.section-mark,#education-section>.section-mark')];
  function fitRails(){
    const h=window.visualViewport?.height||innerHeight;
    for(const el of rails)el.toggleAttribute('data-unpinned',el.offsetHeight+114>h);
  }
  const ro=new ResizeObserver(fitRails);
  rails.forEach(el=>ro.observe(el));
  listen(window,'resize',fitRails);
  if(window.visualViewport)listen(window.visualViewport,'resize',fitRails);
  fitRails();
  select(current());
  return ()=>{ro.disconnect();io.disconnect();cleanup.abort();cancelAnimationFrame(scrollFrame);slots.forEach(r=>r.art?.destroy());slots.clear()};
}

// Projected point sets. Positive depth is towards the viewer; every edge
// references the actual points that assemble, including the desk display.
const models = new Map();
function careerModel(id){
  if(models.has(id))return models.get(id);
  if(['generation','retrieval','decisions','graphics','integration'].includes(id))return cloud(id);
  const pts=[],edges=[];
  const point=(x,y,z=0,c=1)=>pts.push([x,y,z,c]);
  function line(a,b,c=1){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=(b[2]||0)-(a[2]||0);
    const n=Math.max(1,Math.ceil(Math.hypot(dx,dy,dz*.45)/(c===0?6:c===2?3.35:4.15)));
    for(let k=0;k<=n;k++){
      if(k&&c)edges.push([pts.length-1,pts.length,c===2]);
      point(a[0]+dx*k/n,a[1]+dy*k/n,(a[2]||0)+dz*k/n,c);
    }
  }
  const path=(p,c=1)=>{for(let i=1;i<p.length;i++)line(p[i-1],p[i],c)};
  function loop(x,y,z,w,h,c=1){
    const n=Math.max(12,Math.ceil(Math.PI*(w+h)/4));
    for(let k=0;k<n;k++){
      const a=k*2*Math.PI/n;
      if(c)edges.push([pts.length,k===n-1?pts.length-n+1:pts.length+1,c===2]);
      point(x+w*Math.cos(a),y+h*Math.sin(a),z,c)
    }
  }
  function rim(x,y,w,h,z=0,r=0,c=1){
    const p=[];
    for(let i=0;i<4;i++){
      const u=x+(i===0||i===3?w-r:r),v=y+(i<2?h-r:r);
      for(let j=0;j<=(r?4:0);j++){
        const a=(i+j/4)*Math.PI/2;
        p.push([u+r*Math.cos(a),v+r*Math.sin(a),z])
      }
    }
    path([...p,p[0]],c);
  }
  const check=(x,y,z,r=8)=>path([[x-r,y,z],[x-r*.24,y+r*.61,z],[x+r,y-r*.75,z]],2);
  // Remove hidden samples AND their edges under foreground silhouettes.
  function occlude(inside){
    const map=new Int32Array(pts.length);map.fill(-1);
    let n=0;
    for(let i=0;i<pts.length;i++)if(!inside(...pts[i])){map[i]=n;pts[n++]=pts[i]}
    pts.length=n;n=0;
    for(const [a,b,c] of edges)if(map[a]>=0&&map[b]>=0)edges[n++]=[map[a],map[b],c];
    edges.length=n;
  }
  function display(x,y,w,h){
    const m=x+w*.5,f=y+h;
    rim(x,y,w,h,0,13);rim(x+7,y+7,w-14,h-14,4,9,3);
    path([[x+2,f-5,-2],[x-5,f-14,-9],[x-5,y+10,-9],[x+5,y-5,-9],[x+w-10,y-5,-9],[x+w-4,y+1,0]],3);
    path([[m-27,f,0],[m-33,f+26,3],[m-80,f+34,13],[m+80,f+34,13],[m+33,f+26,3],[m+27,f,0]]);
    for(let a=-23;a<=23;a+=5)line([m+a,f+3,0],[m+a*1.2,f+25,5],0);
    line([m-74,f+38,12],[m+74,f+38,12],3);
    line([x+7,y+34,4],[x+w-7,y+34,4],3);
    for(let i=0;i<3;i++)loop(x+23+i*14,y+21,6,3.1,3.1,i===0?2:1);
  }
  if(id==='aisle'){
    display(-312,-167,624,319);
    line([-106,-132,3],[-106,144,3],1);
    line([-88,-146,4],[50,-146,4],2);
    for(let i=0;i<3;i++)line([181+36*i,-146,6],[205+36*i,-146,6],i?3:2);
    // Prompt, then two completed steps and the measurement in progress.
    rim(-287,-104,159,79,6,9,1);
    path([[-269,-25,7],[-269,-12,7],[-250,-25,7]]);
    path([[-262,-88,8],[-258,-76,8],[-246,-72,8],[-258,-68,8],[-262,-56,8],[-266,-68,8],[-278,-72,8],[-266,-76,8],[-262,-88,8]],2);
    for(let i=0;i<3;i++)line([-233,-83+15*i,8],[-142-i*16,-83+15*i,8],i===1?2:1);
    for(let i=0;i<3;i++){
      let y=17+43*i;loop(-267,y,8,12,12,i===2?2:1);
      if(i<2)check(-267,y,9,7);else loop(-267,y,10,3,3,2);
      line([-239,y-3,8],[-144-i*12,y-3,8],i===2?2:1);line([-239,y+6,8],[-167-i*13,y+6,8],0);
    }
    // Axonometric equipment deck, risers, fan housings, pipe connections.
    const deck=(x,z,h=0)=>[-8+x*.958-z*.496,-10+x*.148+z*.486-h,10+z*.44+h*.3];
    function slab(x,z,w,d,y,h,c=1){
      const P=(u,v,b=0)=>deck(x+u,z+v,y+b);
      const corners=[P(0,0,h),P(w,0,h),P(w,d,h),P(0,d,h)];
      path([...corners,corners[0]],c);
      path([P(w,0,h),P(w,0),P(w,d),P(0,d),P(0,d,h)],c);
      line(P(w,d),P(w,d,h),c);
      for(let n=6;n<w;n+=7)line(P(n,d),P(n,d,h),0);
      for(let n=6;n<d;n+=7)line(P(w,n),P(w,n,h),0);
    }
    function vessel(x,z,r,h){
      let ring=(y,rr,c)=>path(Array.from({length:27},(_,i)=>deck(x+Math.cos(i*Math.PI/13)*rr,z+Math.sin(i*Math.PI/13)*rr,y)),c);
      for(let i=0;i<22;i++){
        let a=i*Math.PI/11,px=x+r*Math.cos(a),pz=z+r*Math.sin(a);
        if(Math.sin(a+.46)>-.08)line(deck(px,pz,8),deck(px,pz,h),i%5?0:1);
      }
      ring(8,r,3);ring(h-6,r,1);ring(h,r,1);ring(h+5,r*.74,3);ring(h+8,r*.35,2);
    }
    slab(-5,-6,309,148,0,6,3);
    for(const x of [0,112,252]){
      slab(x,0,47,129,6,3,1);vessel(x+23,24,18,65);
      if(x===112){vessel(x+23,88,19,58);line(deck(x+23,24,73),deck(x+23,88,66),3)}
      else{
        slab(x+2,70,42,52,9,32);
        for(let y=15;y<40;y+=7)line(deck(x+8,122,y),deck(x+36,122,y),1);
        for(const a of [13,33])for(const b of [83,108])loop(...deck(x+a,b,42),8,4,3);
      }
    }
    for(let x of [24,135,275]){
      path([deck(x+16,23,43),deck(x+26,23,43),deck(x+26,57,43),deck(x+26,57,11)],3);
    }
    for(const [x,w] of [[47,65],[159,93]]){
      for(let i=14;i<105;i+=9)line(deck(x+7,i,7),deck(x+w-7,i,7),0);
      for(let a of [x,x+w])line(deck(a,0,9),deck(a,133,9),2);
      const z=112;
      line(deck(x+4,z,11),deck(x+w-4,z,11),2);
      for(const sign of [1,-1]){
        const k=sign===1?x+4:x+w-4;
        path([deck(k+sign*10,z-9,11),deck(k,z,11),deck(k+sign*10,z+9,11)],2)
      }
    }
  }
  if(id==='survey'){
    // Field requirements are checked against a process diagram.
    path([[-203,-100,-1],[-211,-95,-14],[-211,106,-14],[-200,118,-14],[-58,118,-14],[-54,109,6]],1);
    for(let i=-98;i<104;i+=6)line([-211,i,-14],[-203,i-4,6],0);
    for(let i=-197;i<-56;i+=5)line([i,117,-10],[i+3,110,6],0);
    rim(-203,-109,149,219,6,10);rim(-193,-99,129,197,7,6,3);
    rim(-163,-119,69,31,15,6,2);loop(-129,-119,19,10,10);
    for(let i=0;i<4;i++){
      let y=i*42-56;line([-146,y+12,10],[-98+4*i,y+12,10],0);
      rim(-178,y-10,20,20,9,3);if(i<3)check(-168,y,10);
      line([-146,y-4,10],[-80,y-4,10],1);line([-146,y+6,10],[-100,y+6,10],0)
    }
    path([[-55,0],[-12,0],[22,-40],[54,-40]],2);
    path([[-12,0],[22,52],[54,52]],3);
    for(let i=0;i<2;i++){
      const y=i*92-40;
      path([[56,y+26,18],[65,y+36,7],[122,y+36,7],[127,y+30,7],[127,y-18,7],[118,y-26,18]],3);
      rim(54,y-30,66,60,20,8);loop(87,y,21,18,18,3);if(!i)check(87,y,24,11);else path([[87,y-11],[87,y+3]],2);
      if(i)loop(87,y+10,0,2,2,2);
      path([[120,y,20],[158,y,12],[158,6,10],[174,6,10]],1)
    }
    loop(194,6,10,19,19,2);check(194,6,10,9);
  }
  if(id==='development'){
    display(-170,-115,306,189);
    path([[-91,-49,5],[-124,-25,5],[-91,-1,5]],2);
    path([[-46,-49,5],[-13,-25,5],[-46,-1,5]],2);
    line([-56,-56,6],[-82,7,6],1);
    for(let i=0;i<5;i++)line([19,-54+i*14,6],[110-i%3*21,-54+i*14,6],i===2?2:3);
    occlude((x,y)=>(x< -119&&y>23-13*Math.sqrt(Math.max(0,1-((x+169)/50)**2)))||
      (y>11&&x>55&&x<162&&y<90)||(x>33+(105-y)*.34&&x<73&&y>=34&&y<133-x*.5));
    // Data store next to the application, controller in the foreground.
    for(let i=0;i<3;i++){
      let y=24+i*29;
      loop(-169,y,39,50,13,1);
      for(let j=0;j<32;j++){
        let a=j*Math.PI/31,x=-169+50*Math.cos(a),d=y+13*Math.sin(a);
        line([x,d,42],[x,d+24,42],j%6?0:1);
      }
      loop(-169,y+24,39,50,13,3);loop(-136,y+21,44,3,3,2);
    }
    const curve=[[115,19],[144,16],[166,23],[181,43],[197,102],[191,117],[177,117],[145,87],[84,87],[54,117],[38,117],[32,102],[46,43],[63,23],[84,16],[115,19]];
    const body=curve.map(([x,y])=>[x,y,78]);
    for(let a=50;a<180;a+=5){
      const d=Math.abs(115-a),y0=23+Math.max(0,d-37)*.7;
      for(let y=y0;y<(d<34?83:88+(d-34)*.74);y+=5){
        if(Math.hypot(a-72,y-51)>23&&Math.hypot(a-156,y-51)>21&&Math.hypot(a-114,y-69)>26)point(a,y,76,0)
      }
    }
    path(body);path(body.map(([x,y])=>[x+5,y-7,63]),3);
    for(let i=1;i<15;i+=2)line(body[i],[body[i][0]+5,body[i][1]-7,63],0);
    path([[66,36],[77,36],[77,46],[87,46],[87,57],[77,57],[77,67],[66,67],[66,57],[56,57],[56,46],[66,46],[66,36]].map(([x,y])=>[x,y,82]),2);
    for(let i=0;i<4;i++)loop(156+14*Math.cos(i*1.571),51+14*Math.sin(i*1.571),84,5,5,2);
    for(let x of [102,127]){loop(x,68,84,9,9);loop(x,68,86,5,5,3)}
    line([107,40,84],[123,40,84],3);
  }
  if(id==='product'){
    path([[-197,-111,-20],[-216,-104,-35],[-216,6,-35],[-200,20,-35],[-184,20,-35]],3);
    for(let i=-95;i<=-5;i+=6)line([-216,i,-35],[-208,i-5,-20],0);
    rim(-208,-113,228,126,-20,16);path([[-183,13],[-183,44],[-145,13]]);
    loop(-161,-60,-9,33,33);loop(-161,-69,-4,11,11,2);
    path(Array.from({length:18},(_,i)=>[-161+22*Math.cos(i*Math.PI/17),-41-13*Math.sin(i*Math.PI/17),-3]),2);
    for(let y of [-87,-70,-53])line([-113,y,-12],[-1-(y+87)*1.1,y,-12],y===-70?2:1);
    for(let x of [-110,-91,-72])loop(x,-22,-8,4,4,2);
    occlude((x,y)=>x>=-36&&y>=-26);
    path([[-32,-22,26],[-45,-9,8],[-45,81,8],[-30,101,8],[139,101,8]],1);
    for(let i=-9;i<=82;i+=5)line([-45,i,8],[-36,i-5,27],0);
    for(let i=-20;i<122;i+=6)line([i,101,8],[i+6,92,27],0);
    rim(-36,-27,236,119,27,17);path([[133,92,27],[174,123,27],[174,92,27]]);
    loop(80,32,31,42,42);loop(80,32,31,35,35,0);check(80,32,36,23);
    for(let x of [-7,166])for(let v=0;v<5;v++)line([x-13+v*6,32-(v<3?8+7*v:36-7*v),29],[x-13+v*6,32+(v<3?8+7*v:36-7*v),29],3);
    path([[-112,14],[-112,69],[-45,69]],2);path([[-58,59],[-45,69],[-58,79]],2);
    loop(-112,69,0,9,9);loop(-112,69,0,4,4,2);
  }
  if(id==='research'){
    // Aligned frames, annotated track and an error curve share the same horizontal coordinate.
    for(let i=0;i<3;i++){
      const x=i*148-219,z=(i-1)*28,cy=-31-Math.sin(i*1.72)*24;
      rim(x,-113,138,144,z,4);for(let j=0;j<8;j++)for(let y of [-106,19])rim(x+8+j*16,y,8,5,z+1,0,3);
      for(let y of [-94,9])line([x,y,z],[x+138,y,z],3);
      const cx=x+47+i*21;
      for(let h=0;h<6;h++){
        let curve=[];for(let j=0;j<=24;j++){const a=j*Math.PI/12;curve.push([cx+Math.cos(a)*(36-h*4)*(1+.16*Math.sin(3*a)),cy+Math.sin(a)*(26-h*3)+Math.cos(a*2)*4,z+h*3])}
        path(curve,h?0:1)
      }
      for(let a of [-1,1])for(let b of [-1,1])path([[cx+a*27,cy+34*b,z+22],[cx+a*43,cy+34*b,z+22],[cx+a*43,cy+18*b,z+22]],2);
      loop(cx,cy,z+27,5,5,2);
      line([cx,39,z],[cx,103,z],0);
    }
    path([[-216,48],[-216,112],[216,112]],1);
    const trace=Array.from({length:110},(_,i)=>[i*3.8-209,99-43*Math.exp(-((i-62)**2)/97)+6*Math.sin(i*.21),14]);
    path(trace,2);for(let i of [10,55,99])loop(trace[i][0],trace[i][1],16,5,5);
  }
  if(id==='practice'){
    // Paper, plot and image-to-text retrieval candidates.
    for(let i=2;i>=0;i--){
      const u=-175+11*i,v=-88-11*i,z=-18*i;
      path([[u,v,z],[u+131,v,z],[u+177,v+46,z],[u+177,v+211,z],[u,v+211,z],[u,v,z]],i?0:1);
      if(i===0){
        path([[u+131,v],[u+131,v+46],[u+177,v+46]],3);
        for(let j=0;j<3;j++)line([u+22,v+23+13*j],[u+107-11*j,v+23+13*j],j===0?2:1);
        for(let j=0;j<5;j++){let h=[22,38,28,54,72][j];rim(u+23+j*27,62-h,15,h,7,0,j===4?2:1)}
        for(let j=0;j<3;j++)line([u+22,78+12*j],[u+140-j*13,78+12*j],3);
      }
    }
    for(let i=0;i<3;i++){
      let y=-82+72*i;rim(58,y,138,55,24,5,i===1?2:1);
      loop(83,y+27,25,11,11,3);if(i===1)check(83,y+27,28,7);
      line([106,y+20],[181,y+20],1);line([106,y+32],[156,y+32],0);
      path([[2,19,12],[31,19,17],[31,y+27,21],[58,y+27,24]],i===1?2:3);
    }
  }
  academicModels(id,{point,line,path});
  const axes=[0,1,2].map(i=>pts.map(p=>p[i]));
  const lo=axes.map(v=>Math.min(...v)),hi=axes.map(v=>Math.max(...v));
  const k=Math.min(646/(hi[0]-lo[0]),372/(hi[1]-lo[1]));
  for(const p of pts)for(let i=0;i<3;i++)p[i]=(p[i]-(lo[i]+hi[i])*.5)*k;
  const model={pts,edges};models.set(id,model);return model;
}

function academicModels(id,g){
  const {point,line,path}=g,{PI,sin,cos}=Math;
  const trace=(fn,steps,ink=1)=>path(Array.from({length:steps+1},(_,i)=>fn(i/steps)),ink);
  const arc=(x,y,z,rx,ry,rz,c=1,a=0,b=2*PI,n=24)=>trace(t=>{
    const u=a+(b-a)*t;
    return [x+rx*cos(u),y+ry*sin(u),z+rz*sin(u)];
  },n,c);
  const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
  if(id==='honors'){
    // The rim, bowl, foot and neck are turned on the same axis.
    const bowl=t=>[83-15*t-51*t**3,-121+129*t];
    const at=(t,a)=>{
      const [r,y]=bowl(t);
      return [r*cos(a),y+.156*r*sin(a),r*sin(a)];
    };
    arc(0,-130,0,86,13,86,1,0,2*PI,64);
    arc(0,-130,0,79,11,79,3,0,2*PI,55);
    arc(0,-123,0,86,13,86,2,0,PI,38);
    for(let i=0;i<=24;i++){
      const a=i*PI/24;
      line([86*cos(a),-130+13*sin(a),86*sin(a)],at(0,a),i%6===0?1:0);
      trace(t=>at(t,a),12,(i===0||i===24)?1:(i===3||i===21)?3:0);
    }
    for(const t of [.069,.79,.83,1])trace(v=>at(t,v*PI),31,t===.83?2:1);
    for(let i=0;i<10;i++){
      const ray=j=>{const a=j*PI/5,r=j%2?16:35;return [r*sin(a),-56-r*cos(a),76-7*sin(a)**2]};
      line(ray(i),ray(i+1),2);
      if(i%2===0)line(ray(i),[0,-56,85],3);
    }
    for(const s of [-1,1]){
      line([s*19,8,0],[s*19,18,0]);
      for(const k of [0,1]){
        const a=[s*80,-96+k*11,0],b=[s*(168-20*k),-123+17*k,-14],c=[s*(130-9*k),-18-k*4,-4],d=[s*(45+4*k),-18-k*9,4];
        trace(t=>mix(mix(mix(a,b,t),mix(b,c,t),t),mix(mix(b,c,t),mix(c,d,t),t),t),25,k?3:1);
      }
      for(const k of [0,6]){
        trace(t=>[s*(86+125*t-38*t*t+k*(2*t-1)),133-65*t-115*t*t,-23+51*t],25,k?0:3);
      }
      // Each pair of leaves turns with the tangent of the branch.
      for(let j=0;j<8;j++){
        const t=j/7.8,X=86+125*t-38*t*t,Y=133-65*t-115*t*t,Z=-23+51*t;
        const heading=Math.atan2(-65-230*t,125-76*t);
        for(const side of [-1,1]){
          const a=heading+.71*side,rx=cos(a),ry=sin(a),length=37-5*t;
          const leaf=(u,v)=>[s*(X+rx*u*length-ry*v),Y+ry*u*length+rx*v,Z+side*12*u+v*.4];
          for(const k of [-1,1])trace(u=>leaf(u,(k*6+1.6*side)*sin(u*PI)),5,k===side?1:3);
          for(let i=1;i<6;i++)point(...leaf(i/7,0),0);
        }
      }
      trace(t=>[s*(16-8*sin(t*PI)+10*t**5),19+t*47,0],12);
      path([[s*26,66,1],[s*44,77,1],[s*44,84,1],[s*64,91,1],[s*64,126,1],[s*72,130,1],[s*72,141,1]]);
    }
    for(const [y,r] of [[8,19],[18,19],[66,27],[71,28],[78,44],[85,44],[91,64],[126,64],[130,72],[141,72]])arc(0,y,0,r,r*.105,r,y===18||y===130?2:1,0,PI,20);
    for(let i=0;i<=30;i++){
      const a=i*PI/30;
      if(Math.abs(cos(a))>.59)line([64*cos(a),91+6.72*sin(a),64*sin(a)],[64*cos(a),126+6.72*sin(a),64*sin(a)],0);
    }
    path([[-37,102,56],[37,102,56],[37,126,56],[-37,126,56],[-37,102,56]],3);
    line([-23,114,65],[23,114,65],2);
  }
  if(id==='education'){
    // Oblique bindings. Only the visible fore-edge and spine are sampled.
    function volume(y,shift,offset){
      const front=[-38+shift,y,108],right=[157+shift,y-44+offset,6],left=[-161+shift,y-48,-9];
      const up=(p,d)=>[p[0],p[1]-d,p[2]];
      for(const h of [0,6,36,42])path([up(left,h),up(front,h),up(right,h)],h===6?2:1);
      for(const p of [front,left,right])line(up(p,0),up(p,42));
      for(const h of [11,17,23,29])line(up(front,h),up(right,h),h===17?3:0);
      for(let j=0;j<21;j++){
        const spine=mix(front,left,j/21);
        trace(t=>[spine[0]-4*sin(PI*t),spine[1]-6-30*t,spine[2]+4*sin(PI*t)],6,j===4||j===16?2:0);
      }
      for(const t of [.15,.23,.75,.83])line(up(mix(front,left,t),7),up(mix(front,left,t),35),3);
    }
    volume(147,-4,1);
    volume(101,10,-3);
    path([[-151,11,-9],[-68,-21,-83]],1);
    path([[167,14,6],[79,-20,-78]],1);
    path([[51,43,75],[51,121,75],[65,107,66],[79,114,62],[79,37,62]],2);
    for(let j=0;j<4;j++)line([56+6*j,44-j,72-2*j],[56+6*j,108-j,72-2*j],0);
    const cap=(a,t)=>[(106-9*t)*cos(a),(-31-106*59/188*Math.abs(cos(a)))*(1-t)+(-35+51*sin(a))*t,95*sin(a)];
    for(let j=0;j<=42;j++){
      const a=j*PI/42;
      line(cap(a,0),cap(a,1),j===0||j===42?1:j%7===0?3:0);
    }
    for(const t of [.85,1])trace(u=>cap(u*PI,t),38,t===1?1:2);
    const brim=d=>[[-188,-98+d,0],[0,-39+d,133],[188,-98+d,0],[0,-155+d,-133],[-188,-98+d,0]];
    path(brim(0));path(brim(8).slice(0,3),3);
    const [l,f,r,b]=brim(0);
    for(const [p,q] of [[l,f],[f,r],[r,b],[b,l]])line(mix(p,[0,-98,0],.10),mix(q,[0,-98,0],.10),3);
    for(let j=1;j<38;j++){
      const t=j/38;
      for(let k=1;k<28;k++){
        const s=k/28;
        point(...mix(mix(l,f,t),mix(b,r,t),s),0);
      }
    }
    arc(0,-102,0,11,4,9,2);
    path([[5,-102,2],[148,-84,32],[148,-26,35]],2);
    arc(148,-23,35,6,6,0,1);
    for(let j=-3;j<=3;j++)line([148+j,-18,35],[148+j*3,13,39],j%3===0?2:3);
  }
  if(id==='teaching'){
    // A shallow curved spread of paper beneath the network diagram.
    for(const s of [-1,1]){
      function sheet(t,v,h){
        return [s*t*(158+46*v),60+61*v-26*sin(t*PI*.815)-t*(12+4*v)+h,105*v-18*t-h*.4];
      }
      for(const h of [0,6,13,19]){
        trace(u=>sheet(u,1,h),31,h===19?2:h===6?0:1);
        line(sheet(1,0,h),sheet(1,1,h),h===19?2:1);
      }
      trace(t=>sheet(t,0,0),27);
      for(const v of [.18,.36,.54,.72]){
        trace(t=>sheet(.12+t*.74,v,0),22,v===.18?3:0);
      }
      for(let j=0;j<=24;j++){
        const a=j/24;
        line(sheet(a,1,0),sheet(a,1,19),j%24===0?1:0);
      }
    }
    line([0,60,0],[0,121,105],2);
    path([[-140,9,-32],[-140,-132,-32],[136,-132,-32],[136,9,-32],[-140,9,-32]]);
    path([[-140,-132,-32],[-132,-139,-46],[144,-139,-46],[144,2,-46],[136,9,-32]],3);
    line([136,-132,-32],[144,-139,-46]);
    line([-140,-112,-32],[136,-112,-32],1);
    for(const x of [-127,-116,-105])arc(x,-122,-32,2,2,0,2,0,2*PI,6);
    line([74,-122,-32],[122,-122,-32],0);
    const layers=[3,4,3,2].map((n,i)=>Array.from({length:n},(_,k)=>[-107+70*i,-52+(k-(n-1)/2)*29,-25+10*i]));
    layers.forEach((layer,i)=>{
      for(const [j,p] of layer.entries()){
        arc(...p,8,8,0,i===3?2:1,0,2*PI,13);
        arc(...p,3,3,0,2,0,2*PI,7);
        if(i<3)for(const [k,q] of layers[i+1].entries()){
          const gap=9/Math.hypot(p[0]-q[0],p[1]-q[1]);
          if(Math.abs(j-k)<=1)line(mix(p,q,gap),mix(q,p,gap),k===1&&j===1?2:0);
        }
      }
    });
  }
}
