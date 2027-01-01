import {cloudViewer} from './particles.js?v=prism-100';
import {cloud} from './workshop.js?v=prism-100';

const keys=['aisle','survey','generation','retrieval','decisions','graphics','fleet','development','games','product','research','teaching','practice','honors','education'];
// A few reusable contexts are shared across the whole page, regardless of
// how many chapters were opened or which language is selected.
const renderers=[];
// Short, subject-specific silhouettes between emission and convergence.
function chapterBridge(group,u,v,r,angle){
  const tau=Math.PI*2;
  if(group===8){
    // Reticle and scan line: inspect the constraints before routing a decision.
    if(u<.44){
      const sx=r>.5?1:-1,sy=Math.floor(4*r)%2?1:-1;
      return v<.5?[sx*(140-v*95),sy*98,0,0]:[sx*140,sy*(98-(v-.5)*112),0,0]
    }
    if(u<.78)return [(v-.5)*246,(r-.5)*4,0,72];
    const radius=r<.6?56:39;
    return [radius*Math.cos(angle),radius*Math.sin(angle),0,0]
  }
  if(group===9){
    // A rising edge propagates through a series of input samples.
    const x=v*364-182;
    if(u<.67){
      const row=Math.floor(3*r)-1,edge=(x+236-row*30)%104;
      const y=edge<36?-19:edge<42?(edge-36)*38/6-19:edge<98?19:19-(edge-98)*38/6;
      return [x,y+row*61,8,0]
    }
    const i=Math.floor(r*7)-3;
    return [i*53,(v-.5)*192,0,0]
  }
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
  aisle:1,survey:8,development:2,games:9,product:4,research:7,practice:7,honors:6,education:5,teaching:0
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
    t('多套装置接入统一中控','Independent units on one console')
  ];
  const headings=[...root.querySelectorAll('.current .fde-details')];
  const slots=new Map();
  const main=root.querySelector('[data-figure="aisle"]');
  const rail=main.closest('.role-heading'),role=main.closest('.current');
  let inlineScenes=narrow.matches;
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
    if(cleanup.signal.aborted)return;
    for(const e of entries)slots.get(e.target).inView=e.isIntersecting;
    if(entries.some(e=>e.target===main&&e.isIntersecting))refresh();
    for(const rec of slots.values())if(!rec.inView)sync(rec);
    for(const rec of slots.values())if(rec.inView)sync(rec);
  },{rootMargin:'12px 0px'});
  for(const el of root.querySelectorAll('[data-figure]')){
    const board=el.querySelector('.cloud-surface'),btn=el.querySelector('button');
    const rec={el,board,id:el.dataset.figure,inView:false,art:null,ready:false};
    const name=el.closest('details')?.querySelector('summary')||el.parentElement.querySelector('h2,h3');
    if(name)btn.setAttribute('aria-label',btn.getAttribute('aria-label')+' · '+name.textContent.trim());
    slots.set(el,rec);io.observe(el);
    listen(board,'pointermove',e=>rec.art?.touch(e));
    listen(board,'pointerleave',e=>rec.art?.leave(e));
    listen(board,'pointercancel',e=>rec.art?.leave(e));
    listen(btn,'click',()=>{if(!reduce.matches)rec.art?.show(rec.id,true)});
  }
  function select(i){
    const rec=slots.get(main);
    if(inlineScenes)i=0;
    main.setAttribute('aria-label',labels[i]);
    if(rec.id===keys[i])return;
    rec.id=keys[i];rec.ready=false;
    rec.art?.show(rec.id,false,reduce.matches);
  }
  // A direct selection takes priority while that chapter remains in view.
  // Restored detail states and scroll anchoring must not override that click.
  let pinned=null,scrollFrame=0,lastScroll=scrollY;
  function current(){
    if(inlineScenes)return 0;
    const top=Math.max(0,root.ownerDocument.querySelector('header')?.getBoundingClientRect().bottom||0)+12;
    const bottom=innerHeight-8,anchor=top+.33*(bottom-top);
    const open=headings.filter(el=>el.open);
    if(!open.length){pinned=null;return 0}
    const visible=open.map(el=>({el,box:el.getBoundingClientRect()}))
      .filter(({box})=>box.bottom>top&&box.top<bottom);
    if(pinned){
      const manual=visible.find(row=>row.el===pinned);
      if(manual)return headings.indexOf(pinned)+1;
      pinned=null;
    }
    if(!visible.length)return 0;
    let best=Infinity,selection=0;
    for(const {el,box} of visible){
      const distance=Math.max(0,box.top-anchor,anchor-box.bottom);
      if(distance<best){best=distance;selection=headings.indexOf(el)+1}
    }
    return selection;
  }
  function refresh(){
    cancelAnimationFrame(scrollFrame);scrollFrame=0;
    select(current());
  }
  function track(){
    if(scrollFrame||inlineScenes||!slots.get(main)?.inView||!headings.some(el=>el.open))return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;
      // Ignore sub-pixel scroll corrections caused by accordion layout.
      if(Math.abs(scrollY-lastScroll)<3)return;
      lastScroll=scrollY;select(current());
    });
  }
  headings.forEach((el,i)=>listen(el,'toggle',()=>{
    cancelAnimationFrame(scrollFrame);scrollFrame=0;lastScroll=scrollY;
    if(el.open){
      pinned=el;select(i+1);
    }else if(el===pinned||!pinned){
      pinned=null;select(current());
    }
  }));
  listen(window,'scroll',track);
  listen(document,'visibilitychange',()=>{if(!document.hidden)refresh();slots.forEach(sync)});
  listen(reduce,'change',()=>slots.forEach(r=>r.art?.show(r.id,true,reduce.matches)));
  // Only pin a column if its complete content fits below the navigation bar.
  const rails=[...root.querySelectorAll('.role-heading,.career-extra>.section-mark,#education-section>.section-mark')];
  function fitRails(){
    const h=window.visualViewport?.height||innerHeight;
    for(const el of rails)el.toggleAttribute('data-unpinned',el.offsetHeight+114>h);
    // When the whole heading cannot fit, let the identity block scroll out
    // of view and keep just the illustration below the navigation bar.
    const navBottom=Math.ceil(root.ownerDocument.querySelector('header')?.getBoundingClientRect().bottom||0)+14;
    const graphicOnly=!narrow.matches && rail.hasAttribute('data-unpinned') && main.offsetHeight>0 && main.offsetHeight+navBottom+12<=h;
    rail.toggleAttribute('data-graphic-only',graphicOnly);
    if(graphicOnly){
      const offset=main.getBoundingClientRect().top-rail.getBoundingClientRect().top;
      rail.style.setProperty('--graphic-top',Math.round(navBottom-offset)+'px');
    }else rail.style.removeProperty('--graphic-top');
    const short=!narrow.matches&&getComputedStyle(rail).position!=='sticky';
    role.toggleAttribute('data-inline-scenes',short);
    inlineScenes=short||narrow.matches;
    refresh();
  }
  const ro=new ResizeObserver(fitRails);
  rails.forEach(el=>ro.observe(el));
  listen(window,'resize',fitRails);
  if(window.visualViewport)listen(window.visualViewport,'resize',fitRails);
  fitRails();
  return ()=>{ro.disconnect();io.disconnect();cleanup.abort();cancelAnimationFrame(scrollFrame);slots.forEach(r=>r.art?.destroy());slots.clear()};
}

// Projected point sets. Positive depth is towards the viewer; every edge
// references the actual points that assemble, including the desk display.
const models = new Map();
function careerModel(id){
  if(models.has(id))return models.get(id);
  if(['generation','retrieval','decisions','graphics','fleet'].includes(id))return cloud(id);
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
    // A field checklist branches into acceptance and a separate review path.
    // All connectors terminate at the exact front-plane anchors of the icons.
    const z=12;
    const stage=(p,c=1)=>path(p.map(([x,y])=>[x,y,z]),c);
    const arrow=(x,y)=>stage([[x-10,y-7],[x,y],[x-10,y+7]],2);
    // Rigid backplate, inset paper and a sprung clip.
    rim(-211,-117,168,236,0,11,1);
    path([[-211,-108,0],[-219,-99,-14],[-219,113,-14],[-207,127,-14],[-55,127,-14],[-46,117,0]],1);
    for(let y=-96;y<113;y+=5)line([-218,y,-12],[-211,y-6,0],0);
    for(let x=-205;x<-54;x+=5)line([x,127,-12],[x+5,119,0],0);
    stage([[-163,-103],[-197,-103],[-197,103],[-57,103],[-57,-103],[-91,-103]]);
    occlude((x,y)=>x>-166&&x<-88&&y<-92);
    path([[-166,-95,16],[-166,-118,16],[-158,-126,16],[-141,-126,16],[-138,-134,16],[-130,-139,16],[-123,-139,16],[-116,-134,16],[-113,-126,16],[-96,-126,16],[-88,-118,16],[-88,-95,16],[-166,-95,16]],1);
    loop(-127,-127,17,5,5,2);
    for(let y=-112;y<-99;y+=4)line([-162,y,16],[-92,y,16],0);
    line([-161,-100,17],[-93,-100,17],2);
    for(let i=0;i<3;i++){
      const y=i*55-53;
      rim(-181,y-12,25,25,z,4,1);check(-168,y,z,9);
      stage([[-142,y-8],[-74-i%2*17,y-8]]);
      stage([[-142,y+3],[-73,y+3]],3);stage([[-142,y+12],[-94-i*5,y+12]],0);
      if(i<2)stage([[-182,y+28],[-74,y+28]],0)
    }
    // The decision node is centered on the split. No line passes behind a node.
    stage([[-43,0],[-7,0]],2);
    stage([[-7,0],[23,-30],[53,0],[23,30],[-7,0]]);
    loop(23,0,z,9,9,2);loop(23,0,z,4,4,1);
    stage([[23,-30],[23,-60],[31,-68],[102,-68]],2);arrow(102,-68);
    stage([[23,30],[23,60],[31,68],[102,68]],1);arrow(102,68);
    // Approved.
    loop(148,-68,z,46,46,1);loop(148,-68,z+1,39,39,3);
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18;line([148+42*Math.cos(a),-68+42*Math.sin(a),z],[148+45*Math.cos(a),-68+45*Math.sin(a),z],0)
    }
    check(148,-68,z+2,23);
    // Needs review: a raised inspection lens over three evidence lines.
    loop(141,68,z,39,39,1);loop(141,68,z+1,33,33,2);
    for(let i=0;i<3;i++)stage([[123,57+i*11],[159-8*(i===2),57+i*11]],i===1?2:1);
    stage([[171,92],[183,102],[177,109],[165,98]]);
    stage([[185,99],[216,122],[218,130],[211,137],[204,136],[174,112],[185,99]]);
    for(let k=1;k<7;k++)stage([[185+k*4,102+k*3],[178+k*4,111+k*3]],0);
  }
  if(id==='development'){
    // Application and persistence are separate objects: an IDE, an access
    // control shield and a two-way connection to the record store.
    display(-235,-129,289,194);
    line([-168,-95,5],[-168,58,5],3);
    for(let i=0;i<6;i++){
      const y=-76+i*21;
      if(i===2)rim(-223,y-8,49,17,5,3,2);
      line([-217,y,5],[-183-(i%2)*8,y,5],i===2?2:3);
    }
    path([[-74,-70,8],[-103,-48,8],[-74,-26,8]],2);
    path([[-30,-70,8],[-1,-48,8],[-30,-26,8]],2);
    line([-42,-77,9],[-62,-19,9],1);
    for(let i=0;i<4;i++){
      const y=-1+i*13;
      line([-144,y,7],[-138,y,7],2);
      const l=-123+(i===1||i===2?13:0);
      line([l,y,7],[l+29+7*(i%2),y,7],i===2?2:1);
      line([l+43,y,7],[i===3?-42:15-(i%2)*21,y,7],3)
    }
    const link=(x,X,y)=>{const d=X>x?1:-1;
      line([x,y,3],[X,y,3],2);path([[X-d*9,y-7,3],[X,y,3],[X-d*9,y+7,3]],2)
    };
    link(54,120,-45);link(120,54,-10);
    for(let j=0;j<3;j++){
      const cy=-77+j*52;
      for(let k=0;k<4;k++){
        const curve=[];
        for(let i=0;i<=40;i++){
          const a=i*Math.PI/40;
          const x=178+58*Math.cos(a),y=cy+17*Math.sin(a);
          curve.push([x,y+[0,6,39,45][k],38*Math.sin(a)]);
          if(!k&&i%2===0)line([x,y+6,38*Math.sin(a)],[x,y+39,38*Math.sin(a)],i%40?0:1);
        }
        path(curve,k===0||k===3?1:3)
      }
      for(const x of [120,236])line([x,cy,0],[x,cy+45,0]);
      if(j!==2)for(const x of [123,233])line([x,cy+49,0],[x,cy+57,0],3);
      loop(207,cy+23,35,4,4,2);loop(220,cy+20,28,3,3,1);
    }
    loop(178,-77,0,58,17);loop(178,-77,1,48,12,3);
    for(let r=8;r<=40;r+=8)loop(178,-77,2,r,r*.24,0);
    // An authorization check sits on the screen edge, masking the bezel behind it.
    occlude((x,y)=>x>6&&x<91&&y>23+Math.abs(x-49)*.35);
    for(const k of [1,.84]){
      const edge=[[0,-44],[43,-29],[41,8],[34,21],[20,34],[0,46],[-20,34],[-34,21],[-41,8],[-43,-29],[0,-44]];
      path(edge.map(([x,y])=>[49+k*x,67+k*y,54]),k===1?1:3)
    }
    check(49,65,58,19);
  }
  if(id==='games'){
    // Continuous bezier grips and an offset rear shell. The sticks, triggers,
    // thumb buttons and pad stay on distinct depth planes during formation.
    function profile(s,z,dy=0){
      let last=[0,-85];const a=[];
      function arc(x1,y1,x2,y2,x3,y3){
        const [x0,y0]=last;
        for(let i=0;i<10;i++){
          const t=i/10,b=1-t;
          a.push([s*(b*b*b*x0+3*b*b*t*x1+3*b*t*t*x2+t*t*t*x3),dy+b*b*b*y0+3*b*b*t*y1+3*b*t*t*y2+t*t*t*y3,z])
        }
        last=[x3,y3]
      }
      arc(49,-85,77,-101,121,-97);arc(166,-94,179,-59,193,-12);
      arc(211,51,223,101,195,113);arc(161,129,135,74,111,58);
      arc(87,43,56,62,34,47);arc(20,39,13,40,0,40);
      a.push([0,40+dy,z]);return a;
    }
    for(let s of [-1,1]){
      const face=profile(s,21),back=profile(s,-17,-10);
      path(face);path(back,3);
      for(let i=1;i<30;i+=2)line(face[i],back[i],0);
      path([[s*80,-106,-17],[s*89,-117,-19],[s*132,-118,-19],[s*149,-109,-17],[s*153,-96,-17]],1);
      line([s*91,-112,-20],[s*130,-112,-20],2);
      // Knurled grips and a seam following each handle.
      path([[s*171,-5,22],[s*180,20,22],[s*186,57,22],[s*180,85,22],[s*149,51,22],[s*130,39,22]],3);
      for(let j=0;j<13;j++)for(let i=0;i<9;i++){
        let y=j*5+8,x=139+i*5+(j%2)*2;
        if(x>140+y*.48&&x<173+y*.17)point(s*x,y,24,0)
      }
      // The cap is raised above a recessed gimbal.
      const x=s*59;
      for(const [y,z,r,c] of [[13,24,33,1],[13,25,28,3],[11,32,23,1],[6,47,23,2],[6,47,17,1]])loop(x,y,z,r,r,c);
      for(let k=0;k<24;k++){
        const a=k*Math.PI/12;
        if(k<=12)line([x+23*Math.cos(a),11+23*Math.sin(a),32],[x+23*Math.cos(a),6+23*Math.sin(a),47],0)
      }
      for(let r=5;r<=14;r+=4)loop(x,6,48,r,r,0);
      rim(s*64-11,-64,22,9,25,4,3);
      for(let j=0;j<5;j++)for(let k=0;k<3;k++)point(s*(5+j*4),12+k*5,24,0)
    }
    // Direction pad and four face buttons.
    loop(-124,-34,23,47,47,3);
    const cross=[[-11,-33],[11,-33],[11,-11],[33,-11],[33,11],[11,11],[11,33],[-11,33],[-11,11],[-33,11],[-33,-11],[-11,-11],[-11,-33]];
    path(cross.map(([x,y])=>[x-124,y-34,41]),2);
    for(const s of [-1,1]){
      line([-135,-34+s*22,41],[-113,-34+s*22,41],0);
      line([-124+s*22,-45,41],[-124+s*22,-23,41],0);
    }
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2,x=124+31*Math.cos(a),y=-34+31*Math.sin(a);
      loop(x,y,24,15,15,1);loop(x,y-3,38,12,12,2);loop(x,y-3,39,7,7,0)
    }
    // Short signal trace connects the two halves of the input device.
    rim(-36,-72,72,35,25,7,3);
    path([[-28,-54],[-16,-54],[-11,-62],[-4,-44],[3,-67],[11,-54],[28,-54]].map(([x,y])=>[x,y,26]),2);
    loop(0,-14,27,11,11);loop(0,-14,27,5,5,2);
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
  // The open paper arcs outward in the last part of the practice sequence.
  const k=(id==='practice' ? .95 : 1)*Math.min(646/(hi[0]-lo[0]),372/(hi[1]-lo[1]));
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
