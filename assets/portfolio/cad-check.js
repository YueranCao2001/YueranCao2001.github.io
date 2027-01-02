import {controlIcon} from './control-icons.js?v=prism-99';

// Dimensionless teaching model. The weight ratio uses the same solids as
// the point cloud, including removed material and the holes in the nuts.
const tau=2*Math.PI,bore=.19,hub=.4,neck=.32,plate=.18,pitch=.71,hole=.10;
const shank=.082,hex=.155,thick=.108,tip=.035;
const disk=r=>Math.PI*r*r;
function weight(n){
  const pair=2*((disk(1)-disk(bore)-n*disk(hole))*plate+(disk(hub)-disk(bore))*neck);
  const hexArea=3*Math.sqrt(3)*hex*hex/2;
  return pair+n*(2*hexArea*thick+disk(shank)*(2*plate+tip));
}
function pattern(n){
  return Array.from({length:n},(_,j)=>[pitch*Math.sin(tau*j/n),-pitch*Math.cos(tau*j/n)]);
}
const aligned=([x,y])=>Math.min(Math.abs(x),Math.abs(y))<1e-6;
function samples(n){
  const groups=[],holes=pattern(n);
  let seed=317;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function layer(side,kind){
    const points=[];
    groups.push({points,side,kind});
    function dot(x,y,z,ink,alpha,edge){
      const a=tau*rand(),r=.09+.47*rand();
      points.push({x,y,z,ink,alpha,edge,dx:r*Math.cos(a),dy:r*Math.sin(a)});
    }
    function ring(x,y,z,r,ink,alpha=1,polygon=false,dash=false){
      const m=Math.ceil(tau*r/.016);
      for(let j=0;j<m;j++){
        if(dash&&j%6>2)continue;
        const a=tau*j/m,R=polygon?r*Math.cos(tau/12)/Math.cos(a%(tau/6)-tau/12):r;
        dot(x+R*Math.cos(a),y+R*Math.sin(a),z,ink,alpha,true);
      }
    }
    function wall(x,y,r,start,end,ink,polygon=false){
      const m=Math.ceil(tau*r/.028),l=Math.ceil(Math.abs(end-start)/.032);
      ring(x,y,start,r,ink,.93,polygon);ring(x,y,end,r,ink,.99,polygon);
      for(let i=0;i<m;i++){
        const a=tau*i/m,R=polygon?r*Math.cos(tau/12)/Math.cos(a%(tau/6)-tau/12):r;
        for(let j=1;j<l;j++)dot(x+R*Math.cos(a),y+R*Math.sin(a),start+(end-start)*j/l,ink,.5+.16*Math.cos(a),false);
      }
    }
    function face(cx,cy,z,lo,hi,ink,cutouts=[],polygon=false){
      for(let r=lo+.018;r<hi-.008;r+=.033){
        const m=Math.ceil(tau*r/.033);
        for(let j=0;j<m;j++){
          const a=tau*j/m,x=r*Math.cos(a),y=r*Math.sin(a);
          if(polygon&&r*Math.cos(a%(tau/6)-tau/12)>hi*Math.cos(tau/12))continue;
          if(cutouts.some(([u,v])=>(u-x)**2+(v-y)**2<hole*hole))continue;
          dot(cx+x,cy+y,z,ink,polygon ? .72 : .36,false);
        }
      }
    }
    return {ring,wall,face};
  }
  function flange(side,ports,kind){
    const {ring,wall,face}=layer(side,kind);
    const z=side*plate,end=z+side*neck,front=side>0;
    wall(0,0,1,0,z,0);
    wall(0,0,bore,0,end,0);wall(0,0,hub,z,end,0);
    face(0,0,front?z:0,front?hub:bore,1,0,ports);
    face(0,0,end,bore,hub,0);
    ring(0,0,front?z:0,.965,0,.58);
    for(const [x,y] of ports){
      wall(x,y,hole,0,z,front?1:0);
      ring(x,y,front?z:0,hole+.014,front?1:0,.85);
    }
  }
  flange(-1,pattern(4),'old');
  flange(-1,holes,'new');
  flange(1,holes,'front');
  const head=layer(1,'bolt'),nut=layer(-1,'bolt');
  for(const [x,y] of holes){
    head.wall(x,y,shank,-plate-thick-tip,plate,2);
    for(const side of [-1,1]){
      const {wall,face}=side>0?head:nut;
      wall(x,y,hex,plate*side,(plate+thick)*side,2,true);
      face(x,y,(plate+thick)*side,side<0?shank:0,hex,2,[],true);
    }
  }
  const {ring}=layer(0,'overlay');
  ring(0,0,.6,pitch,0,.6,false,true);
  for(const [x,y] of pattern(4))if(!holes.some(([a,b])=>Math.hypot(a-x,b-y)<.001))ring(x,y,.6,hole,0,1,false,true);
  for(const p of holes){
    const [x,y]=p,ink=aligned(p)?2:1;
    ring(x,y,.6,hole,ink);ring(x,y,.6,hole*.82,ink);
    if(aligned(p))ring(x,y,.6,.028,2);
  }
  const count=groups.reduce((m,g)=>m+g.points.length,0);
  return {n,groups,vertices:new Float32Array(count*3),depth:new Float32Array(0)};
}

const initial={sheet:0,formed:0,split:.8,turn:1.24,link:0,insert:0,overlay:0};
function pose(i){
  return {sheet:+(i===3),formed:1,split:[1,0,.48,0][i],turn:[.98,0,.98,.69][i],
    link:+(i>=2),insert:[0,0,.76,1][i],overlay:+(i===1)};
}


function drawSheet(ctx,w,h,palette,n,progress,updated){
  // Orthographic projection of the bolt circle. The callout remains at four
  // until the drawing is regenerated, even though the geometry has changed.
  const R=Math.min(w*.157,h*.333),cx=w*.734,cy=h*.56;
  const ink=updated?palette[2]:palette[1],unit=Math.max(1,R*.021);
  ctx.save();
  ctx.translate(cx,cy);
  const point=(x,y,r=1)=>ctx.fillRect(x*R-unit*r/2,y*R-unit*r/2,unit*r,unit*r);
  function circle(x,y,r,dash=false){
    const m=Math.ceil(tau*r*R/(unit*1.42));
    for(let i=0;i<m;i++)if(!dash||i%9<5)point(x+r*Math.cos(i*tau/m),y+r*Math.sin(i*tau/m));
  }
  function line(x,y,u,v,dash=false){
    const steps=Math.ceil(Math.hypot(u-x,v-y)*R/(unit*1.25));
    for(let i=0;i<=steps;i++)if(!dash||i%10<6)point(x+(u-x)*i/steps,y+(v-y)*i/steps);
  }
  ctx.fillStyle=palette[0];ctx.globalAlpha=progress*.55;
  circle(0,0,pitch,true);line(-1.12,0,1.12,0,true);line(0,-1.12,0,1.12,true);
  ctx.globalAlpha=progress;
  for(const r of [1,hub,bore])circle(0,0,r);
  for(const [x,y] of pattern(n))circle(x,y,hole);
  ctx.fillStyle=ink;
  const [x,y]=pattern(n)[1];
  circle(x,y,hole+.045);
  line(x,y-hole,1,-1.02);line(1,-1.02,1.48,-1.02);
  ctx.font='600 '+Math.max(w*.042,R*.27)+'px system-ui,sans-serif';
  ctx.textAlign='center';ctx.fillText((updated?n:4)+'×',1.24*R,-1.09*R);
  ctx.restore();
}

function paint(canvas,model,{formed,split,turn,link,insert,overlay,sheet},updated=false){
  const ctx=canvas.getContext('2d');
  if(!ctx||!canvas.clientWidth||!canvas.clientHeight)return;
  const dpr=Math.min(3,window.devicePixelRatio||1);
  const w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.clearRect(0,0,w,h);
  const {groups,vertices}=model;
  const palette=document.documentElement.dataset.theme==='dark'
    ?['#b1d5ff','#ffb570','#66e8cc']:['#1b4783','#b04304','#006e65'];
  const sn=Math.sin(turn),cs=Math.cos(turn),a=Math.sin(turn*.33),b=Math.cos(turn*.33);
  const gap=.99*split;
  const mid=w*(.5-.255*sheet);
  const scale=Math.min(w/(2.28+2*gap*sn+2.66*sheet),h/(2.16+.68*gap+.49*sheet));
  const cell=Math.max(1,scale*.029),cols=Math.ceil(w/cell)+1,rows=Math.ceil(h/cell)+1;
  if(model.depth.length!==cols*rows)model.depth=new Float32Array(cols*rows);
  const depth=model.depth;depth.fill(-Infinity);
  const alpha={front:1-.7*overlay,old:(1-link)*(1-.82*overlay),new:link,bolt:Math.min(1,insert*2),overlay};
  let j=0;
  for(const {points,side,kind} of groups){
    if(!alpha[kind])continue;
    const dz=side*(gap+(kind==='bolt'?(1-insert)*.23:0));
    for(const p of points){
      const z=p.z+dz,r=cs*p.x+sn*z,q=z*cs-p.x*sn;
      const d=q*b-p.y*a;
      let x=mid+scale*r,y=h/2+scale*(p.y*b+q*a);
      if(formed<1){
        const dx=(w/2-3-Math.sign(p.dx)*(x-w/2))/(Math.abs(p.dx)||1e-6);
        const dy=(h/2-3-Math.sign(p.dy)*(y-h/2))/(Math.abs(p.dy)||1e-6);
        const v=Math.max(0,Math.min((1-formed)*scale,.94*dx,.94*dy));
        x+=p.dx*v;y+=p.dy*v;
      }
      vertices[j++]=x;vertices[j++]=y;vertices[j++]=d;
      const k=Math.floor(x/cell)+cols*Math.floor(y/cell);
      if(alpha[kind]>.45&&d>depth[k])depth[k]=d;
    }
  }
  const size=Math.max(1,scale*.016);
  if(split>.02){
    ctx.fillStyle=palette[0];ctx.globalAlpha=.52*split;
    for(let i=-35;i<=35;i++)if(i%5!==0){
      const z=gap*i/35*scale;
      ctx.fillRect(mid+sn*z,h/2+a*cs*z,size,size);
    }
  }
  j=0;let tint=-1;
  for(const {points,kind} of groups){
    if(!alpha[kind])continue;
    for(const p of points){
      const x=vertices[j++],y=vertices[j++],d=vertices[j++];
      const k=Math.floor(x/cell)+cols*Math.floor(y/cell);
      if(d<depth[k]-.064||x<2||y<2||x>w-2||y>h-2)continue;
      if(tint!==p.ink){tint=p.ink;ctx.fillStyle=palette[tint]}
      const r=size*(p.edge?1.28:.90)*(tint?1.16:1);
      ctx.globalAlpha=Math.min(1,p.alpha*alpha[kind]*(.17+formed*.83)*(.92+.11*d));
      ctx.fillRect(x-r/2,y-r/2,r,r);
    }
  }
  ctx.globalAlpha=1;
  if(sheet>.01)drawSheet(ctx,w,h,palette,model.n,sheet,updated);
}

let lastView=0,lastCount=6;
export function mountCadCheck(root,t){
  const tabs=[t('改型','Revise'),t('对孔','Align'),t('自重','Load'),t('图纸','Drawing')];
  const section=root.parentElement;
  section.classList.add('coupling');
  root.classList.add('cad-check');
  root.innerHTML=`<div class="cad-views" role="group"></div>
    <canvas role="img"></canvas>
    <div class="cad-state" aria-hidden="true"></div>
    <div class="cad-actions"><div class="cad-options" role="group"></div><button class="cad-next" type="button"></button></div>`;
  const [bar,canvas,state,actions]=root.children;
  const [options,next]=actions.children;
  const result=document.createElement('div');
  result.className='cad-result';
  result.setAttribute('aria-live','polite');
  result.setAttribute('aria-atomic','true');
  root.after(result);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let count=lastCount,points=samples(count),selected=-1,synced=false;
  let current=initial,from=initial,target;
  let visible=false,frame=0,start=null;
  function draw(now){
    frame=0;
    if(start===null)start=now;
    const k=reduce.matches?1:Math.min(1,(now-start)/780);
    const ease=k*k*(3-2*k);
    current={};
    for(const key in target)current[key]=from[key]+(target[key]-from[key])*ease;
    paint(canvas,points,current,synced);
    if(k<1)frame=requestAnimationFrame(draw);
    else from=target;
  }
  function redraw(){
    cancelAnimationFrame(frame);frame=0;
    if(visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function button(group,label){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;group.append(b);return b;
  }
  bar.setAttribute('aria-label',t('法兰联轴器改型步骤','Coupling design review'));
  options.setAttribute('aria-label',t('新法兰孔数','New flange hole count'));
  const buttons=tabs.map(label=>button(bar,label));
  const counts=[6,8];
  const choices=counts.map(n=>button(options,t(n+' 孔',n+' holes')));
  function describe(){
    const n=count,hits=pattern(n).filter(aligned).length;
    const ratio=(100*weight(n)/weight(4)).toFixed(1);
    const views=[
      [t('调整单侧法兰的孔数','Revise a four-hole flange'),
       t('保留左侧四孔法兰，将右侧改为六孔或八孔。轴孔直径和螺栓分布圆直径均不变，先检查原有孔位能否满足新的装配要求。','Choose six or eight holes for the right flange. Keep the shaft bore and bolt circle fixed. Can the original four-hole flange on the left still mate with it?'),
       t('左侧 4 孔','Left · 4 holes'),t('右侧 '+n+' 孔','Right · '+n+' holes'),
       t('检查孔位','Check fit')],
      [t('有 '+(n-hits)+' 个孔无法穿入螺栓',(n-hits)+' bolts cannot pass through'),
       t('沿轴向叠合两侧孔位。绿色表示孔心重合，橙色表示背面没有对应孔。'+(n===8?'原来的四个孔都能对上，新增的四个孔仍需配套改型。':'即使转动法兰，四等分和六等分的孔位最多也只能对上两处。'),
         'Looking down the shaft, green marks aligned holes. Orange marks holes with no match behind them. '+(n===8?'All four original holes line up, but four new ones still lack a match.':'Even after rotation, the four- and six-hole patterns can share at most two positions.')),
       t('对齐 '+hits+' 孔',hits+' aligned'),t('未匹配 '+(n-hits)+' 孔',(n-hits)+' unmatched'),
       t('同步改型','Update pair')],
      [t('按整套装配复算自重','Recalculate the full assembly load'),
       t('左侧法兰同步改为 '+n+' 孔，清单更新为 '+n+' 套螺栓和螺母。以原装配自重为 100，假设材料密度相同，扣除钻孔去掉的材料、计入新增紧固件后，自重指数为 '+ratio+'。','Match both flanges and list '+n+' bolt-and-nut sets. With the original weight indexed to 100 and equal material density throughout, the new index is '+ratio+' after subtracting the drilled material and adding the fasteners.'),
       t('紧固件 '+n+' 套',n+' bolt sets'),t('自重指数 100 → '+ratio,'Load 100 → '+ratio),
       t('核对图纸','Check drawing')],
      synced
        ?[t('模型、清单和图纸一致','Model, parts list and drawing agree'),
          t('两侧法兰各有 '+n+' 个配对孔，清单列出 '+n+' 套紧固件，图纸孔数与模型一致。出图前还应按同一版装配的自重校核支承载荷。','Each flange has '+n+' matching holes, the list specifies '+n+' bolt sets and the drawing agrees. Before release, use the weight of this revision to check the loads on the supports.'),
          t('模型 '+n+' 孔','Model · '+n+' holes'),t('图纸 '+n+' 孔 ✓','Drawing · '+n+' ✓'),
          t('重新演示','Restart')]
        :[t('图纸仍沿用四孔标注','The drawing still calls out four holes'),
          t('从装配模型读回孔数，与图纸标注和清单数量交叉核对。模型与清单已经一致，图纸却仍指向旧版。更新标注后再复核。','The exported model and parts list agree, but the drawing still references the four-hole revision. Refresh the callout and compare all three again.'),
          t('模型 '+n+' 孔','Model · '+n+' holes'),t('旧图 4 孔','Drawing · 4'),
          t('更新标注','Update drawing')]
    ];
    const [title,body,first,second,action]=views[selected];
    const strong=document.createElement('strong');
    strong.textContent=title;
    result.replaceChildren(strong,document.createTextNode(body));
    state.dataset.tone=selected===2||synced?'ok':selected===0?'base':'warn';
    state.replaceChildren(...[first,second].map(s=>{
      const span=document.createElement('span');span.textContent=s;return span;
    }));
    canvas.setAttribute('aria-label',t('法兰联轴器','Flange coupling')+' · '+first+' · '+second);
    next.innerHTML=action+controlIcon(synced?'replay':'next',15);
  }
  function select(index,n=count){
    if(index===selected&&count===n)return;
    const changed=count!==n;
    if(changed){count=lastCount=n;points=samples(n)}
    synced=false;selected=lastView=index;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(counts[i]===count)));
    describe();
    from=changed?{...current,formed:.54}:current;
    target=pose(index);start=null;redraw();
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const index={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
      if(index===undefined)return;
      e.preventDefault();e.stopPropagation();buttons[index].focus();select(index);
    };
  });
  choices.forEach((b,i)=>b.onclick=()=>select(selected,counts[i]));
  next.onclick=()=>{
    if(selected===3&&!synced){synced=true;describe();redraw()}
    else select((selected+1)%4);
  };
  select(lastView);
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw()});
  const resize=new ResizeObserver(redraw),theme=new MutationObserver(redraw);
  view.observe(canvas);resize.observe(canvas);
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',redraw);
  reduce.addEventListener('change',redraw);
  return ()=>{
    visible=false;cancelAnimationFrame(frame);
    view.disconnect();resize.disconnect();theme.disconnect();
    document.removeEventListener('visibilitychange',redraw);
    reduce.removeEventListener('change',redraw);
    result.remove();section.classList.remove('coupling');
    root.replaceChildren();root.classList.remove('cad-check');
  };
}
