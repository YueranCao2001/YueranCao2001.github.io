import {controlIcon} from './control-icons.js?v=prism-99';
import {sampleCloud,renderCloud} from './cad-cloud.js?v=prism-112';
import {sheetSVG} from './cad-sheet.js?v=prism-107';

// Dimensionless design sandbox. Geometry is generated here, not read
// from production CAD. A simply supported member has a central point
// load. Length and material factors are normalized to the same reference.
const plate=.095,capacity=.448;
const sections=[];
for(let height=64;height<=124;height+=2){
  for(const [width,thickness,web] of [
    [.44,.055,.035],[.49,.06,.039],[.54,.065,.043],[.55,.065,.044],
    [.59,.071,.042],[.64,.08,.05],[.68,.09,.056],[.72,.1,.064]
  ]){
    const h=height/100,b=width,t=thickness;
    const area=2*b*t+(h-2*t)*web;
    const ends=2*plate*h*(b+.1);
    const I=(b*h**3-(b-web)*(h-2*t)**3)/12;
    sections.push({h,b,t,web,area,ends,I});
  }
}
export function solve({span,load,limit,objective}){
  let best,nearest,count=0;
  const demand=.0093*(load/100)*(span/3.2)**3;
  for(const design of sections){
    const body=span*design.area/capacity;
    const mass=body+design.ends/capacity;
    const flex=demand/design.I;
    const height=design.h/limit;
    const score=[mass,design.h,flex][objective];
    const violation=Math.max(0,flex-1,mass-1,height-1);
    const row={design,body:100*body,mass:100*mass,deflection:100*flex,height:100*height,score,violation};
    if(!nearest||violation<nearest.violation)nearest=row;
    if(violation>0)continue;
    count++;
    if(!best||score<best.score||(score===best.score&&mass*100<best.mass))best=row;
  }
  return {...(best||nearest),count,ok:!!best,span,load,limit};
}


const defaults={span:3.2,limit:1,load:100,objective:0};
const home={yaw:-.64,pitch:.42};
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
export function mountCadCheck(root,t){
  const section=root.parentElement;
  section.classList.add('design-lab');
  root.classList.add('cad-check');
  const fields=[
    ['span',t('跨度','Span'),2.6,4.1,.05],
    ['limit',t('安装限高','Height limit'),.7,1.25,.01],
    ['load',t('载荷指数','Load index'),65,160,1]
  ];
  const goals=[t('减重','Lightest'),t('低截面','Shallowest'),t('高刚度','Stiffest')];
  const views=[t('三维装配','Assembly'),t('挠度对照','Deflection'),t('工程图','Drawing')];
  const group=(items,label,cls)=>'<div role="group" aria-label="'+label+'" class="'+cls+'">'+
    items.map(name=>'<button type="button" aria-pressed="false">'+name+'</button>').join('')+'</div>';
  const config=document.createElement('div');
  config.className='cad-params';
  config.innerHTML=`
    <div class="cad-label"><b>${t('设计目标','Design objective')}</b>
    <button type="button" class="cad-reset">${controlIcon('replay',15)}${t('重置','Reset')}</button></div>
    ${group(goals,t('设计目标','Design objective'),'cad-goals')}
    ${fields.map(([key,label,min,max,step])=>`<label class="cad-field"><span>${label}</span><output for="cad-${key}"></output><input type="range" id="cad-${key}" aria-label="${label}" min="${min}" max="${max}" step="${step}"></label>`).join('')}
    <p>${t('简支构件 · 跨中集中载荷 · 相对量算例','Simply supported member · Midspan point load · Relative units')}</p>`;
  root.before(config);
  root.innerHTML=`
    <div class="cad-head">
      <button type="button" class="cad-replay" aria-label="${t('重播粒子装配','Replay assembly')}" title="${t('重播粒子装配','Replay assembly')}">${controlIcon('replay',17)}</button>
      ${group(views,t('查看模型和图纸','Model and drawing views'),'cad-views')}
      <span class="cad-hint"></span>
      <button type="button" class="cad-camera" aria-label="${t('复位视角','Reset view')}" title="${t('复位视角','Reset view')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10"/></svg></button>
    </div>
    <div class="cad-stage"><canvas tabindex="0" role="img"></canvas><div class="cad-sheet" hidden></div>
    </div>
    <div class="cad-tools">
      <label class="cad-split">${t('分解装配','Explode')}<input type="range" aria-label="${t('端板分解距离','End plate separation')}" min="0" max="100" step="1" value="0"></label>
      <span class="cad-note"></span>
      <button type="button" class="cad-expand" hidden>${t('放大图纸','Enlarge drawing')} ↗</button>
      <button type="button" class="cad-download" hidden>${t('下载 SVG','Save SVG')}${controlIcon('down',15)}</button>
    </div>
    <div class="cad-metrics">${[t('可行方案','Feasible'),t('截面高度','Depth'),t('自重占限值','Weight / limit'),t('挠度占限值','Deflection / limit')].map(item=>'<div><span>'+item+'</span><strong></strong></div>').join('')}</div>
    <p class="cad-feedback" role="status" aria-live="polite"></p>
    <dialog class="cad-modal" aria-label="${t('工程图预览','Drawing preview')}">
      <button type="button">${controlIcon('close',19)}${t('关闭','Close')}</button><div tabindex="0"></div>
    </dialog>`;
  const guide=document.createElement('nav');
  guide.className='cad-guide';
  guide.setAttribute('aria-label',t('工作台操作引导','Workspace tour'));
  guide.innerHTML='<span aria-live="polite"></span><button type="button" class="cad-prev">'+controlIcon('previous',16)+'</button><button type="button" class="cad-next"></button>';
  const [progress,prev,next]=guide.children;
  prev.setAttribute('aria-label',t('上一步','Previous step'));
  prev.title=t('上一步','Previous step');
  root.after(guide);
  const get=sel=>root.querySelector(sel);
  const canvas=get('canvas'),replay=get('.cad-replay'),sheet=get('.cad-sheet'),camera=get('.cad-camera'),split=get('.cad-split'),slider=split.querySelector('input');
  const notice=get('.cad-feedback'),download=get('.cad-download'),enlarge=get('.cad-expand'),modal=get('dialog');
  const tabButtons=[...root.querySelectorAll('.cad-views button')];
  const options=[...config.querySelectorAll('.cad-goals button')];
  const controls=[...config.querySelectorAll('.cad-field input')];
  const values=[...config.querySelectorAll('output')];
  const metrics=[...root.querySelectorAll('.cad-metrics strong')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const cloud=sampleCloud(),request={...defaults};
  let angle={...home},mode=0,solved=solve(request),frame=0,visible=false,last=0,pointer=null;
  let target,pose,formed=reduce.matches?1:0,signal=1,interactive=false;
  const focus={x:0,y:0,weight:0};
  let hover=0;
  const dark=()=>document.documentElement.dataset.theme==='dark';
  const modelState=()=>({
    ...angle,span:request.span,limit:request.limit,force:request.load/100,
    height:solved.design.h,b:solved.design.b,t:solved.design.t,web:solved.design.web,
    explode:mode===0?+slider.value/100:0,deflect:+(mode===1),
    bend:mode===1?Math.min(.62,solved.deflection*.0026):0,
    warning:+!solved.ok
  });
  function draw(now){
    frame=0;
    if(!visible||document.hidden||mode===2)return;
    const dt=last?clamp(now-last,1,64):16;
    last=now;
    let changing=false;
    for(const key in target){
      const delta=target[key]-pose[key];
      if(reduce.matches||Math.abs(delta)<.00035)pose[key]=target[key];
      else{
        const speed=key==='explode'?115:key==='bend'||key==='deflect'?128:74;
        pose[key]+=delta*(1-Math.exp(-dt/speed));changing=true;
      }
    }
    // A direct edit takes over from the entrance without replaying it
    // on every slider tick. Stop the frame loop once everything settles.
    formed=reduce.matches?1:Math.min(1,formed+dt/(interactive?320:4500));
    signal=reduce.matches?1:Math.min(1,signal+dt/1080);
    if(reduce.matches)hover=focus.weight=0;
    focus.weight+=(hover-focus.weight)*(1-Math.exp(-dt/90));
    if(Math.abs(hover-focus.weight)<.01)focus.weight=hover;
    const seating=clamp((formed-.78)/.22,0,1);
    const stress=seating*seating*(3-2*seating);
    renderCloud(canvas,cloud,{...pose,formed,signal,focus,bend:pose.bend*stress,deflect:pose.deflect*stress});
    if(changing||formed<1||signal<1||hover!==focus.weight)frame=requestAnimationFrame(draw);
    else last=0;
  }
  function redraw(){
    if(visible&&!document.hidden&&mode!==2&&!frame)frame=requestAnimationFrame(draw);
  }
  function updateScene(pulse=true){
    target=modelState();
    if(!pose)pose={...target};
    else{
      interactive=true;
      // Rotating through the seam should never unwind several turns.
      pose.yaw+=2*Math.PI*Math.round((target.yaw-pose.yaw)/(2*Math.PI));
      if(pulse&&mode!==2)signal=0;
    }
    if(mode===2){
      cancelAnimationFrame(frame);frame=last=0;
      formed=signal=1;hover=focus.weight=0;
    }
    redraw();
  }
  replay.onclick=()=>{
    interactive=false;formed=0;signal=1;last=0;
    hover=focus.weight=0;redraw();
  };
  const pressed=(list,index)=>list.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  function track(input){
    input.style.setProperty('--fill',100*(+input.value-input.min)/(input.max-input.min)+'%');
  }
  const pct=v=>(v>100?Math.max(100.1,+v.toFixed(1)):v).toFixed(1)+'%';
  function updateDrawing(){
    const svg=sheetSVG({...solved,t,dark:dark()});
    sheet.innerHTML=svg;
    if(modal.open)modal.lastElementChild.innerHTML=svg;
  }
  function update(){
    solved=solve(request);
    const {design,count,mass,deflection,height,ok}=solved;
    controls.forEach((c,i)=>{
      const [key]=fields[i];c.value=request[key];track(c);
      values[i].textContent=request[key].toFixed(key==='load'?0:2);
    });
    pressed(options,request.objective);
    const numbers=[count+' / '+sections.length,design.h.toFixed(2),pct(mass),pct(deflection)];
    const tests=[ok,height<=100,mass<=100,deflection<=100];
    metrics.forEach((v,i)=>{v.textContent=numbers[i];v.classList.toggle('failed',!tests[i])});
    const failed=[t('安装高度','height'),t('装配自重','weight'),t('挠度','deflection')].filter((_,i)=>!tests[i+1]);
    const name=t('截面高 × 宽 ','Depth × width ')+design.h.toFixed(2)+' × '+design.b.toFixed(2);
    const reason=failed.join(t('、',', '));
    const note=ok?
      name+t(' · 端板占装配自重的 ',' · Plates account for ')+pct((1-solved.body/mass)*100)+t('',' of total weight'):
      t('无可行方案。当前预览中，'+reason+'超限，已暂停出图。','No feasible design. This preview exceeds the limits for '+reason+'. Export paused.');
    notice.textContent=note;notice.classList.toggle('failed',!ok);
    download.disabled=!ok;
    canvas.setAttribute('aria-label',views[mode]+' · '+name+t('。左右拖动或按方向键旋转，双击复位。','. Drag or use arrow keys to rotate. Double-click to reset.'));
    if(mode===2)updateDrawing();
    updateScene();
  }

  const stages=[t('需求与选型','Select'),t('分解装配','Explode'),t('挠度核对','Deflection'),t('图纸复核','Drawing')];
  let step=0;
  function markStep(index){
    step=index;
    progress.innerHTML='<small>0'+(step+1)+' / 04</small>'+stages[step];
    prev.hidden=step===0;
    next.innerHTML=(step===3?t('返回调整','Edit inputs'):t('下一步','Next'))+controlIcon(step===3?'replay':'next',16);
    next.title=step===3?t('保留当前输入，返回选型','Return without clearing inputs'):stages[step+1];
  }
  function tour(index){
    if(index<0)return;
    const editing=step===3&&index===0;
    if(index<2){
      slider.value=index===1?100:0;track(slider);
    }
    changeMode(Math.max(0,index-1));
    // Follow the result, not the top of the card. On small screens the
    // inputs sit below the model and may be entirely outside the viewport.
    if(editing)controls[0].focus({preventScroll:true});
    else if(!index)next.focus({preventScroll:true});
    const edge=Math.max(0,document.querySelector('.site-header')?.getBoundingClientRect().bottom||0)+10;
    const end=innerHeight-10;
    const target=(editing?config:get('.cad-stage')).getBoundingClientRect();
    const nav=guide.getBoundingClientRect();
    let top=Math.min(target.top,nav.top),bottom=Math.max(target.bottom,nav.bottom);
    const cardTop=root.getBoundingClientRect().top;
    if(!editing&&bottom-cardTop<=end-edge)top=Math.min(top,cardTop);
    if(bottom-top>end-edge){top=target.top;bottom=target.bottom}
    const delta=top<edge?top-edge:bottom>end?Math.min(bottom-end,top-edge):0;
    if(Math.abs(delta)>1)scrollBy({top:delta,behavior:reduce.matches?'instant':'smooth'});
  }
  prev.onclick=()=>tour(step-1);
  next.onclick=()=>tour((step+1)%4);
  function changeMode(i){
    mode=i;pressed(tabButtons,i);markStep(i?i+1:+(+slider.value>0));
    sheet.hidden=i!==2;canvas.hidden=camera.hidden=replay.hidden=i===2;
    split.hidden=i!==0;enlarge.hidden=download.hidden=i!==2;
    const note=get('.cad-note');note.hidden=i===2;
    const hint=get('.cad-hint');hint.hidden=i===2;
    hint.textContent=note.textContent=i===0?t('拖动旋转 · 虚线为限高','Drag to rotate · Dashed height limit'):t('虚线为原轮廓，变形已放大','Dashed reference · Deflection exaggerated');
    angle=i===1?{yaw:-.085,pitch:.075}:{...home};
    root.dataset.view=String(i);update();
  }
  function wireGroup(list,fn){
    list.forEach((b,i)=>{
      b.onclick=()=>fn(i);
      b.onkeydown=e=>{
        if(e.altKey||e.metaKey||e.ctrlKey)return;
        const j={ArrowLeft:(i+list.length-1)%list.length,ArrowRight:(i+1)%list.length,Home:0,End:list.length-1}[e.key];
        if(j===undefined)return;
        e.stopPropagation();e.preventDefault();list[j].focus();fn(j);
      };
    });
  }
  wireGroup(tabButtons,changeMode);
  wireGroup(options,i=>{request.objective=i;update()});
  controls.forEach((c,i)=>{
    c.oninput=()=>{request[fields[i][0]]=+c.value;update()};
    c.onkeydown=e=>e.stopPropagation();
  });
  slider.oninput=()=>{track(slider);const i=+(+slider.value>0);if(step!==i)markStep(i);updateScene()};
  slider.onkeydown=e=>e.stopPropagation();
  config.querySelector('.cad-reset').onclick=()=>{
    Object.assign(request,defaults);
    slider.value=0;track(slider);changeMode(0);
  };
  function rotate(yaw,pitch){
    angle={yaw,pitch:clamp(pitch,-.65,1.04)};
    pose.yaw=yaw;pose.pitch=angle.pitch;
    updateScene(false);
  }
  camera.onclick=canvas.ondblclick=()=>{
    angle=mode===1?{yaw:-.085,pitch:.075}:{...home};
    // Choose the closest equivalent orientation.
    angle.yaw+=2*Math.PI*Math.round((pose.yaw-angle.yaw)/(2*Math.PI));
    updateScene();
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    hover=0;interactive=true;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:pose.yaw,pitch:pose.pitch};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!pointer&&e.pointerType==='mouse'&&!reduce.matches){
      const rect=canvas.getBoundingClientRect();
      focus.x=(e.clientX-rect.left)/rect.width;
      focus.y=(e.clientY-rect.top)/rect.height;
      hover=1;redraw();return;
    }
    if(pointer?.id!==e.pointerId)return;
    rotate(pointer.yaw+(e.clientX-pointer.x)*4/canvas.clientWidth,
      pointer.pitch+(e.clientY-pointer.y)*2/canvas.clientHeight);
  };
  canvas.onpointerleave=()=>{hover=0;redraw()};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{pointer=null};
  canvas.onkeydown=e=>{
    const shift={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1],Home:[0,0]}[e.key];
    if(!shift)return;
    e.preventDefault();e.stopPropagation();
    if(e.key==='Home')camera.click();
    else rotate(angle.yaw+shift[0],angle.pitch+shift[1]);
  };
  enlarge.onclick=()=>{
    modal.lastElementChild.innerHTML=sheet.innerHTML;modal.showModal();
    modal.lastElementChild.scrollLeft=0;
  };
  modal.querySelector('button').onclick=()=>modal.close();
  modal.onclick=e=>{if(e.target===modal)modal.close()};
  download.onclick=()=>{
    if(!solved.ok)return;
    const blob=new Blob([sheetSVG({...solved,t,dark:false})],{type:'image/svg+xml;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download='section-'+request.span.toFixed(2)+'-'+request.load+'.svg';
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),15000);
  };
  track(slider);changeMode(0);
  const visibility=()=>{
    if(!visible||document.hidden){cancelAnimationFrame(frame);frame=last=0}
    else redraw();
  };
  const view=new IntersectionObserver(entries=>{
    const entry=entries[entries.length-1];
    visible=entry.isIntersecting&&(formed>0||entry.intersectionRatio>=.2);
    visibility();
  },{threshold:[0,.2]});
  const resize=new ResizeObserver(redraw);
  const theme=new MutationObserver(()=>{if(mode===2)updateDrawing();redraw()});
  view.observe(get('.cad-stage'));resize.observe(canvas);
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',visibility);
  reduce.addEventListener('change',redraw);
  return ()=>{
    visible=false;cancelAnimationFrame(frame);
    view.disconnect();resize.disconnect();theme.disconnect();
    document.removeEventListener('visibilitychange',visibility);
    reduce.removeEventListener('change',redraw);
    if(modal.open)modal.close();
    config.remove();guide.remove();section.classList.remove('design-lab');
    root.replaceChildren();root.classList.remove('cad-check');delete root.dataset.view;
  };
}
