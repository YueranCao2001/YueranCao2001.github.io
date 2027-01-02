// A generic platform built in unitless display space. All geometry is
// procedural. No CAD files, production dimensions or part records are used.
function samples(){
  const points=[];
  let group='frame',seed=31;
  const rng=()=>((seed=seed*16807%2147483647)/2147483647);
  function point(x,y,z,alpha,size){
    const angle=rng()*Math.PI*2,rad=.05+.28*rng();
    points.push({x,y,z,alpha,size,group,dx:rad*Math.cos(angle),dy:rad*Math.sin(angle)});
  }
  function line(a,b,alpha=.87,size=1,step=.012){
    const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/step));
    for(let i=0;i<=n;i++){
      const f=i/n;
      point(...a.map((v,k)=>v+(b[k]-v)*f),alpha,size);
    }
  }
  function box(x,y,z,rx,ry,rz,faint=false){
    for(const s of [-1,1])for(const t of [-1,1]){
      const tone=faint?.42:t>0?.91:.60;
      line([x-rx,y+s*ry,z+t*rz],[x+rx,y+s*ry,z+t*rz],tone);
      line([x+s*rx,y-ry,z+t*rz],[x+s*rx,y+ry,z+t*rz],tone);
      line([x+s*rx,y+t*ry,z-rz],[x+s*rx,y+t*ry,z+rz],tone);
    }
  }
  const span=1.28,depth=.50,level=.60;
  const sides=[-1,1];
  for(const i of sides){
    const x=i*span,z=i*depth;
    for(const j of sides){
      const corner=j*depth;
      box(x,0,corner,.086,.014,.079);
      box(x,.275,corner,.042,.26,.042);
      for(const f of sides){
        line([x+f*.018,.012,corner+.042],[x+f*.018,.54,corner+.042],.48,.85);
        line([x+.042,.012,corner+f*.018],[x+.042,.54,corner+f*.018],.48,.85);
      }
      // Short knee braces between upright and perimeter.
      for(const d of [-.017,.017]){
        line([x,.31+d,corner],[x-i*.27,.54+d,corner],.79);
      }
    }
    box(0,.545,z,span+.05,.049,.04);
    box(0,.591,z,span+.052,.009,.05);
    for(const h of [.518,.54,.562])line([-span,h,z+.04],[span,h,z+.04],.35,.88,.017);
    box(x,.545,0,.04,.049,depth-.04);
    box(x,.102,0,.028,.022,depth-.04);
    for(const t of sides)for(const dy of [-.012,.012]){
      line([x,.124+dy,t*(depth-.04)],[x,.49+dy,-t*(depth-.04)],.69,.95);
    }
  }
  group='guides';
  for(const x of [-span,span])for(const z of [-depth,depth]){
    for(let j=0;j<=24;j++)if(j%4<2)point(x,j/24,z,.51,.95);
  }
  group='deck';
  box(0,level+.019,0,span+.05,.019,depth+.05);
  for(let i=0;i<=60;i++){
    const x=(i/30-1)*(span+.042);
    line([x,level+.038,-depth-.045],[x,level+.038,depth+.045],.44,.89,.017);
  }
  for(let j=-6;j<=6;j++)line([-span-.05,level+.038,j*.08],[span+.05,level+.038,j*.08],.34,.85,.018);
  group='members';
  for(const x of [-span/2,0,span/2]){
    const end=depth-.04;
    for(const y of [.519,.592])box(x,y,0,.04,.008,end);
    for(const d of [-.009,.009])line([x+d,.55,-end],[x+d,.55,end],.8,1.08);
    for(let j=0;j<=35;j++){
      const z=(2*j/35-1)*end;
      line([x,.524,z],[x,.588,z],.58,.88,.014);
    }
  }
  return points;
}
function paint(canvas,points,{formed,spread,filled,compare}){
  const ctx=canvas.getContext('2d');
  if(!ctx||!canvas.clientWidth||!canvas.clientHeight)return;
  const dpr=Math.min(3,window.devicePixelRatio||1);
  const w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
  if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  const dark=document.documentElement.dataset.theme==='dark';
  const metal=dark?'#a5cfff':'#214c87',accent=dark?'#ffb76b':'#ab4507';
  const yaw=.43-.14*spread-.16*(1-formed)-.18*compare;
  const pitch=.32+.12*spread+.35*compare;
  const a=Math.sin(yaw),c=Math.cos(yaw),b=Math.cos(pitch),s=Math.sin(pitch);
  const lift=.43*spread;
  const mid=.31+lift*.5;
  const halfDepth=1.37*a+.59*c;
  const scale=Math.min(w/3.28,h/(2*(mid*b+halfDepth*s+.108)));
  const hw=w/2-2,hh=h/2-2;
  let last;
  for(const p of points){
    const part=p.group;
    if((part==='members'&&filled===0)||(part==='guides'&&spread===0))continue;
    const beam=part==='members';
    if(last!==part){last=part;ctx.fillStyle=beam?accent:metal}
    let y=p.y,opacity=1;
    if(part==='deck'){y+=lift;opacity=1-.24*spread-.83*compare}
    if(part==='guides'){y=.60+y*lift;opacity=spread}
    if(beam){y+=.31*(1-filled);opacity=filled}
    const z=a*p.x+c*p.z;
    const px=scale*(c*p.x-a*p.z),py=scale*(s*z-b*(y-mid));
    let drift=(1-formed)*scale;
    if(drift>0){
      const dx=(hw-Math.sign(p.dx)*px)/(Math.abs(p.dx)||1e-6);
      const dy=(hh-Math.sign(p.dy)*py)/(Math.abs(p.dy)||1e-6);
      drift=Math.max(0,Math.min(drift,dx*.91,dy*.91));
    }
    const size=Math.max(.85,scale*.0104)*p.size*(beam?1.2:1);
    ctx.globalAlpha=Math.min(1,p.alpha*opacity*(.26+.74*formed)*(beam?1.22:.94+z*.22));
    ctx.fillRect(w/2+px+drift*p.dx-size/2,h/2+py+drift*p.dy-size/2,size,size);
  }
  ctx.globalAlpha=1;
}

let lastView=0;
export function mountCadCheck(root,t){
  const views=[
    [t('平台总览','Platform'),t('简化模型','Simplified model'),
      t('主梁、立柱和支撑确定了平台的外形。铺板盖住了内部结构，仅凭外部尺寸无法确认构件是否齐全。','The primary beams, columns and braces define the platform outline. The deck conceals the interior, so external dimensions alone cannot verify the assembly.'),
      t('蓝色点云构成带支撑和格栅铺板的钢结构平台。','A steel platform with columns, bracing and a grated deck.')],
    [t('移开铺板','Lift deck'),t('核对铺板下的支承','Check the deck supports'),
      t('抬起铺板，沿周边主梁核对内部支承。简化模型只保留了外围框架，用它估算自重会漏掉次梁。','Lift the deck to inspect the supporting frame. The simplified model keeps only the perimeter beams, so a weight estimate based on it omits the secondary beams.'),
      t('铺板升起，露出下方的主梁和空出的内部区域。','The deck lifts above the perimeter frame, exposing an empty span.')],
    [t('补入次梁','Add beams'),t('完整装配','Full assembly'),
      t('橙色次梁连接两侧主梁。虽然平台的外形没有改变，新增构件的质量仍要计入自重载荷。','The orange secondary beams span the gap between the main beams. The outline stays the same, but the added members contribute to the dead load.'),
      t('橙色次梁落入框架，横跨两侧主梁之间的区域。','Orange secondary beams fit between the primary beams beneath the raised deck.')],
    [t('清单复核','Reconcile'),t('复核清单与自重','Reconcile the parts list'),
      t('铺板复位后，透视显示新增的次梁。对照同一修订的部件清单，补齐漏项，再按完整装配的质量复算自重。','The transparent deck reveals the added beams. Check the parts list against the same model revision, resolve omissions and recalculate self-weight from the full assembly.'),
      t('从上方透过铺板观察，橙色次梁仍清晰可见。','A higher viewpoint reveals the orange beams through the deck.')]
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
  let current={filled:0,spread:0,formed:0,compare:0},from=current,target;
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
    target={filled:index>=2?1:0,spread:index===1||index===2?1:0,formed:1,compare:index===3?1:0};
    redraw();
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>select(i);
    button.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const next={ArrowLeft:(i+buttons.length-1)%buttons.length,ArrowRight:(i+1)%buttons.length,Home:0,End:buttons.length-1}[e.key];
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
