// Orthographic point samples of a flanged sleeve and two removable inserts.
// Coordinates are drawing units. The illustrative masses are independent inputs.
function samples() {
  const points=[],tau=2*Math.PI,cutEnd=Math.PI*.68;
  let seed=197;
  function put(x,y,z,edge,front,side=0,cut=false){
    seed=seed*16807%2147483647;
    const p=seed/2147483647;
    points.push({x,y,z,edge,front,side,cut,p,dx:Math.cos(p*tau),dy:Math.sin(p*tau)});
  }
  function tube(a,b,inner,outer,side=0){
    const flange=!side&&outer===68;
    for(const r of [inner,outer]){
      const count=Math.ceil(tau*r/3.7);
      for(let i=0;i<count;i++){
        const angle=tau*i/count,c=Math.cos(angle),s=Math.sin(angle);
        const face=(r===inner?-1:1)*(.38*c+.92*s);
        const cut=!side&&angle<cutEnd;
        for(let x=a+2;x<b-1;x+=3.7)put(x,r*c,r*s,false,face,side,cut);
      }
    }
    for(const x of [a,b]){
      const face=x===b?1:-1;
      const shoulder=flange&&Math.abs(x)===74;
      const start=shoulder?54:inner;
      if(!side&&!flange)continue;
      for(const r of [start,outer]){
        const count=Math.ceil(tau*r/2.1);
        for(let i=0;i<count;i++){
          const angle=tau*i/count;
          put(x,r*Math.cos(angle),r*Math.sin(angle),true,face,side,!side&&angle<cutEnd);
        }
      }
      for(let r=start+3;r<outer-1;r+=3.4){
        const count=Math.ceil(tau*r/3.6);
        for(let i=0;i<count;i++){
          const angle=tau*i/count;
          if(flange&&Math.hypot(r-59,59*(angle%(.25*Math.PI)-.125*Math.PI))<5)continue;
          put(x,r*Math.cos(angle),r*Math.sin(angle),false,face,side,!side&&angle<cutEnd);
        }
      }
      if(flange)for(let i=0;i<8;i++){
        const a=tau*(i+.5)/8;
        for(let j=0;j<16;j++){
          const b=tau*j/16;
          put(x,59*Math.cos(a)+4.6*Math.cos(b),59*Math.sin(a)+4.6*Math.sin(b),true,face,0,a<cutEnd);
        }
      }
    }
    // A narrow row along each cut edge makes the two wall thicknesses legible.
    if(!side)for(const angle of [0,cutEnd]){
      for(const r of [inner,outer])for(let x=a;x<=b;x+=2){
        put(x,r*Math.cos(angle),r*Math.sin(angle),true,1,0,'edge');
      }
    }
  }
  tube(-89,-74,44,68);tube(-74,74,44,54);tube(74,89,44,68);
  for(const side of [-1,1])tube(-14,14,34,44,side);
  return points;
}

function paint(canvas,points,{open,spread,formed}){
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const density=Math.min(3,window.devicePixelRatio||1);
  if(canvas.width!==Math.round(w*density)||canvas.height!==Math.round(h*density)){
    canvas.width=Math.round(w*density);canvas.height=Math.round(h*density);
  }
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const dark=document.documentElement.dataset.theme==='dark';
  const metal=dark?'#9dcaff':'#214e91',core=dark?'#ffb374':'#b94a10';
  const yaw=.66-.16*spread-.12*(1-formed),pitch=.33-.07*spread;
  const cos=Math.cos(yaw),sin=Math.sin(yaw),rise=Math.sin(pitch),drop=Math.cos(pitch);
  const scale=Math.min(canvas.width/(340+74*spread),canvas.height/(190+24*spread));
  ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
  ctx.strokeStyle=metal;ctx.lineWidth=1;ctx.globalAlpha=.4*formed;
  const axis=174+33*spread;
  ctx.setLineDash([10,4,2,4]);
  ctx.beginPath();ctx.moveTo(-axis*cos,-axis*sin*rise);ctx.lineTo(axis*cos,axis*sin*rise);ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle=metal;
  let inserts=false;
  for(const v of points){
    if(v.side&&!open)break;
    if(v.side&&!inserts){inserts=true;ctx.fillStyle=core}
    const visibility=v.side?open:v.cut==='edge'?open:v.cut?1-open:1;
    if(visibility<=0)continue;
    const x=v.x+v.side*(52+123*spread);
    const depth=sin*x+cos*v.z;
    const scatter=1-formed+(v.side?1-open:0);
    const drift=scatter*(17+38*v.p);
    const u=cos*x-sin*v.z+drift*v.dx;
    const y=rise*depth-drop*v.y+drift*v.dy;
    const front=v.front>0;
    const strength=v.edge ? (front ? .98 : .44) : (front ? .58 : .19);
    ctx.globalAlpha=Math.min(1,strength*visibility*(.37+.63*formed)*(.84+.3*v.p)*(v.side?1.3:1));
    const size=(v.edge?2.05:1.63)*(front?1:.84)*(v.side?1.15:1)*(.9+.2*v.p);
    ctx.fillRect(u-size/2,y-size/2,size,size);
  }
}

let lastView=0;

export function mountCadCheck(root,t){
  const body=20,ring=2,total=body+ring*2,g=9.81;
  const weight=kg=>(kg*g).toFixed(1)+' N';
  const views=[
    [t('主体初算','Estimate'),body+' kg × '+g+' m/s² = '+weight(body),
      t('初选时按简化几何估算套筒主体的质量，两只内环还未计入。','The first estimate uses the simplified sleeve geometry alone. It leaves out both inner rings.'),
      t('中空套筒，两端带法兰。','A hollow sleeve with a flange at each end.')],
    [t('展开内环','Exploded'),body+' kg + 2 × '+ring+' kg = '+total+' kg',
      t('重新打开原生 CAD 试装模型，核对零件引用。读回的模型质量包括两只橙色内环。','Reopen the trial assembly in native CAD and check the part references. The model mass includes both orange rings.'),
      t('两只橙色内环沿轴线移到套筒两端外侧。','Two orange rings sit outside the sleeve on its axis.')],
    [t('装配回算','Assembly'),total+' kg × '+g+' m/s² ≈ '+weight(total),
      t('同一工况下，自重比初算增加约 '+weight(total-body)+'。再对照装配图，核对内环的数量和位置。','Under the same load case, self-weight rises by about '+weight(total-body)+'. Check the ring count and positions against the drawing.'),
      t('局部剖开套筒，显示两只内环的安装位置。','A cutaway of the sleeve shows both rings in position.')]
  ];
  root.classList.add('cad-check');
  root.innerHTML='<div class="cad-views" role="group"></div><canvas role="img"></canvas><div class="cad-result" aria-live="polite" aria-atomic="true"></div>';
  const [bar,canvas,result]=root.children;
  bar.setAttribute('aria-label',t('比较自重计算','Compare self-weight calculations'));
  views.forEach(([label,formula,description])=>{
    const button=document.createElement('button');
    button.type='button';button.textContent=label;bar.append(button);
    const pane=document.createElement('div'),value=document.createElement('strong');
    value.textContent=formula;pane.append(value,description);result.append(pane);
  });
  const points=samples(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let current={open:0,spread:0,formed:0},from=current,target;
  let visible=false,frame=0,start=null,selected=-1;
  function draw(now){
    frame=0;
    if(start===null)start=now;
    const k=reduce.matches?1:Math.min(1,(now-start)/780);
    const ease=k*k*(3-2*k);
    current={};
    for(const key in target)current[key]=from[key]+(target[key]-from[key])*ease;
    paint(canvas,points,current);
    if(k<1)frame=requestAnimationFrame(draw);
    else from=target;
  }
  function redraw(){
    cancelAnimationFrame(frame);
    if(visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  const buttons=Array.from(bar.children);
  function select(index){
    if(index===selected)return;
    selected=index;lastView=index;
    buttons.forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(index===i));
      result.children[i].setAttribute('aria-hidden',String(index!==i));
    });
    canvas.setAttribute('aria-label',views[index][3]);
    from=current;start=null;
    target={open:index===0?0:1,spread:index===1?1:0,formed:1};
    redraw();
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>select(i);
    button.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if(next===undefined)return;
      e.preventDefault();e.stopPropagation();buttons[next].focus();select(next);
    };
  });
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
    root.replaceChildren();root.classList.remove('cad-check');
  };
}
