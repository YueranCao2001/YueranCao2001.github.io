import {controlIcon} from './control-icons.js?v=prism-99';

// Original dimensionless teaching example. Each index is relative to its
// own limit. Section stiffness is compared at the same span, material and
// imposed load. Weight includes both plates, with equal material density.
const designs=[
  {id:'A',h:.96,b:.54,t:.065,web:.043},
  {id:'B',h:.72,b:.59,t:.071,web:.042},
  {id:'C',h:1.18,b:.55,t:.065,web:.044}
];
const span=3.2,cap=.095,budget=.448;
function metrics({h,b,t,web}){
  const I=(b*h**3-(b-web)*(h-2*t)**3)/12;
  const body=span*(2*b*t+web*(h-2*t)),ends=2*cap*h*(b+.1);
  return {heightOK:h<=1,massOK:body+ends<=budget,flexOK:I>=.0093,
    height:Math.round(100*h),flex:Math.round(100*.0093/I),bare:Math.round(100*body/budget),full:Math.round(100*(body+ends)/budget)};
}
const scores=designs.map(metrics);

function samples({h,b,t,web}){
  const dots=[];
  let seed=439;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function solid(left,right,bottom,top,side=0){
    // Store the longitudinal coordinate of the web and flanges as a
    // fraction of their displayed length so the end view stays legible.
    const len=side?cap:span;
    function face(origin,U,V,front){
      const count=axis=>Math.max(2,Math.ceil(Math.hypot(...axis)/.024));
      const N=count(U),M=count(V);
      for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
        const edge=!i||!j||i===N||j===M;
        const x=origin[0]+U[0]*i/N+V[0]*j/M;
        const y=origin[1]+U[1]*i/N+V[1]*j/M;
        const z=origin[2]+U[2]*i/N+V[2]*j/M;
        const phi=2*Math.PI*rand(),r=.05+.38*rand();
        dots.push({x,y,z:side?z:z/span,side,edge,front,alpha:edge ? .98 : front ? .64 : .39,dx:r*Math.cos(phi),dy:r*Math.sin(phi)});
      }
    }
    const X=[right-left,0,0],Y=[0,top-bottom,0],Z=[0,0,len];
    face([left,bottom,-len/2],X,Y,true);
    face([right,bottom,-len/2],Z,Y,false);
    face([left,top,-len/2],X,Z,false);
    face([left,bottom,len/2],X,Y,true);
  }
  solid(-b/2,b/2,0,t);solid(-web/2,web/2,t,h-t);solid(-b/2,b/2,h-t,h);
  for(const side of [-1,1])solid(-b/2-.05,b/2+.05,0,h,side);
  return {h,dots,xyz:new Float32Array(dots.length*3),depth:new Float32Array(0)};
}

const initial={formed:0,turn:.86,pitch:.35,length:1.2,single:0,limit:0,insert:0,sheet:0};
function pose(i){
  return {formed:1,turn:[.51,0,1,.84][i],pitch:[.28,0,.25,.23][i],
    length:i<2?1.4:span,single:+(i>=2),limit:+(i===1),insert:+(i>=2),sheet:+(i===3)};
}

function paint(canvas,models,frame,active=0,synced=false,t=(zh)=>zh){
  const ctx=canvas.getContext('2d');
  if(!ctx||!canvas.clientWidth||!canvas.clientHeight)return;
  const ratio=Math.min(3,window.devicePixelRatio||1);
  const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.clearRect(0,0,w,h);
  const dark=document.documentElement.dataset.theme==='dark';
  const [ink,blue,ok,hot,dim]=dark?['#b9d3f0','#89c7ff','#69e3cc','#ffb87d','#7798b7']:['#345886','#175bad','#00786c','#ac4409','#7d99b5'];
  const {formed,turn,pitch,length,single,limit,insert,sheet}=frame;
  const cs=Math.cos(turn),sn=Math.sin(turn),up=Math.cos(pitch),tilt=Math.sin(pitch);
  const mixed=(a,b,k)=>a+(b-a)*k;
  const scale=mixed(.205+.065*limit,.207-.086*sheet,single)*w;
  const line=(x,y,u,v,c,dashed=false)=>{
    const total=Math.ceil(Math.hypot(u-x,v-y)/(w*.005)),dot=Math.max(1,w*.0025);
    ctx.fillStyle=c;
    for(let k=0;k<=total;k++)if(!dashed||k%7<4)ctx.fillRect(mixed(x,u,k/total),mixed(y,v,k/total),dot,dot);
  };
  const label=(x,y,str,c,sz=.038,align='center')=>{
    ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=c;
    ctx.font='560 '+Math.max(11*ratio,w*sz)+'px system-ui,sans-serif';
    ctx.fillText(str,x,y);
  };
  const base=h*(.76+.11*limit);
  if(limit>.02){
    ctx.globalAlpha=limit;
    line(w*.02,base,w*.98,base,dim);
    line(w*.02,base-scale,w*.98,base-scale,hot,true);
    label(w*.035,base-scale-w*.037,t('限高 100','Height limit 100'),hot,.031,'left');
  }
  for(const i of [0,1,2].filter(k=>k!==active).concat(active)){
    const main=i===active;
    const opacity=main?1:Math.max(0,1-single*2.7)*(.75+.2*limit);
    if(opacity<=0)continue;
    const model=models[i],{dots,xyz}=model;
    const center=mixed(w*(i+.5)/3,w*(.50-.25*sheet),single);
    const y0=mixed(base,h*.5+scale*model.h*up/2,single);
    const cell=Math.max(1,scale*.024),cols=Math.ceil(w/cell)+1,rows=Math.ceil(h/cell)+1;
    if(model.depth.length!==cols*rows)model.depth=new Float32Array(cols*rows);
    const depth=model.depth;depth.fill(-Infinity);
    const gap=.34*(1-insert)+.16*(1-sheet);
    // Wait until the selected section clears its neighbours before
    // bringing the plates in from either side of the assembly.
    const plates=main?Math.max(0,(insert-.23)/.77):0;
    let j=0;
    for(const p of dots){
      if(p.side&&!plates)continue;
      const z=p.side?p.side*(length/2+cap/2+gap)+p.z:p.z*length;
      const q=p.x*sn-z*cs,d=q*up+p.y*tilt;
      let x=center+scale*(p.x*cs+z*sn),y=y0+scale*(q*tilt-p.y*up);
      if(formed<1){
        const dx=(w/2-4-Math.sign(p.dx)*(x-w/2))/(Math.abs(p.dx)||1e-6);
        const dy=(h/2-4-Math.sign(p.dy)*(y-h/2))/(Math.abs(p.dy)||1e-6);
        const travel=Math.max(0,Math.min((1-formed)*scale,.92*dx,.92*dy));
        x+=p.dx*travel;y+=p.dy*travel;
      }
      xyz[j++]=x;xyz[j++]=y;xyz[j++]=d;
      const k=Math.floor(x/cell)+cols*Math.floor(y/cell);
      if((!p.side||plates>.55)&&d>depth[k])depth[k]=d;
    }
    j=0;let last='';
    const body=main?blue:ink;
    const endColor=scores[i].massOK?ok:hot;
    for(const p of dots){
      if(p.side&&!plates)continue;
      const x=xyz[j++],y=xyz[j++],d=xyz[j++];
      const k=Math.floor(x/cell)+cols*Math.floor(y/cell);
      if(d<depth[k]-.039||x<2||x>w-2||y<2||y>h-2)continue;
      const c=p.side?endColor:limit>.5&&p.y>1?hot:body;
      if(last!==c){ctx.fillStyle=c;last=c}
      const r=Math.max(1,w*.0029)*(p.edge?1.32:.94);
      ctx.globalAlpha=Math.min(1,p.alpha*opacity*(.22+.78*formed)*(p.side?plates:p.front?1:.88)*(1-.72*limit*Number(!p.front)));
      ctx.fillRect(x-r/2,y-r/2,r,r);
    }
  }
  if(sheet>.05){
    const pass=scores[active].heightOK&&scores[active].massOK&&scores[active].flexOK;
    const current=designs[active].id;
    const id=pass&&synced?current:'A';
    ctx.globalAlpha=sheet;
    const x=w*.53,x2=w*.97;
    const entries=[[t('装配模型','Assembly'),current],[t('计算书','Calculation'),current],[t('图纸','Drawing'),id],[t('物料清单','Parts list'),id]];
    entries.forEach(([key,ref],i)=>{
      const y=h*(.208+i*.192);
      line(x,y+h*.095,x2,y+h*.095,dim);
      label(x+.012*w,y,key,ink,.032,'left');
      label(x2-.017*w,y,ref,ref===current?(pass?ok:ink):hot,.037,'right');
    });
  }
  ctx.globalAlpha=1;
}

let lastView=0,lastDesign=0;
export function mountCadCheck(root,t){
  const tabs=[t('比选','Options'),t('限高','Height'),t('自重','Weight'),t('复核','Review')];
  const section=root.parentElement;
  section.classList.add('section-review');
  root.classList.add('cad-check');
  root.innerHTML=`<div class="cad-views" role="group"></div>
    <canvas role="img"></canvas>
    <div class="cad-actions"><div class="cad-options" role="group"></div>
      <div class="cad-nav"><div class="cad-state" aria-hidden="true"></div>
        <button class="cad-prev" type="button"></button><button class="cad-next" type="button"></button>
      </div>
    </div>`;
  const [bar,canvas,actions]=root.children;
  const [options,nav]=actions.children;
  const [state,prev,next]=nav.children;
  prev.innerHTML=controlIcon('previous',16);
  prev.setAttribute('aria-label',t('上一步','Previous step'));
  prev.onclick=()=>select(selected-1);
  const result=document.createElement('div');
  result.className='cad-result';
  result.setAttribute('aria-live','polite');
  result.setAttribute('aria-atomic','true');
  root.after(result);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const models=designs.map(samples);
  let active=lastDesign,selected=-1,synced=false;
  let current=initial,from=initial,target;
  let visible=false,frame=0,start=null;
  function draw(now){
    frame=0;
    if(start===null)start=now;
    const k=reduce.matches?1:Math.min(1,(now-start)/850);
    const ease=k*k*(3-2*k);
    current={};
    for(const key in target)current[key]=from[key]+(target[key]-from[key])*ease;
    paint(canvas,models,current,active,synced,t);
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

  bar.setAttribute('aria-label',t('设计变更复核步骤','Design review steps'));
  options.setAttribute('aria-label',t('方案选择','Design options'));
  const buttons=tabs.map(label=>button(bar,label));
  const names=[t('轻量','Light'),t('低截面','Shallow'),t('高刚度','Stiff')];
  const choices=names.map((name,i)=>button(options,designs[i].id+' · '+name));
  function describe(){
    const m=scores[active],id=designs[active].id;
    const pass=m.heightOK&&m.flexOK&&m.massOK;
    const weight=t('自重指数 ','Weight ')+m.full;
    const remaining=t('余量 ','Margin ')+(100-m.full)+'%';
    const views=[
      [t('减重、限高与刚度如何取舍？','Which design best meets the constraints?'),
       t('我把设计要求转成求解器可校验的约束。在材料、跨度和外载相同的条件下，分别求解轻量、低截面和高刚度方案。切换 A、B、C，比较自重与挠度。各项指数均以对应限值为 100。','I translated design requirements into constraints for the solver. With material, span and load held constant, compare the lightest, shallowest and stiffest sections. Each index shows the percentage of its limit used.'),
       t('限值 100','Limit 100'),t('方案 ','Option ')+id,t('检查限高','Check height')],
      [t('用安装高度筛选可行截面','Screen for installation height'),
       t('将三个截面放在同一安装基准上。C 的外载挠度最小，但高度超限 18%。保留 A 和 B，继续核对完整装配的自重。','Align all three sections on the same datum. C deflects the least but exceeds the height limit by 18%. A and B fit. Compare their weights with the connection plates installed.'),
       t('高度 ','Height ')+m.height,m.heightOK?t('通过','Fits'):t('超限','Over'),
       m.heightOK?t('计入端板','Add plates'):t('复核方案 A','Check A')],
      [t('按完整装配复核自重','The end plates reverse the ranking'),
       !m.heightOK?t('C 同时超过安装高度和自重限值。保留两项超限记录，返回可安装的候选方案，比较连接件对装配自重的影响。','C exceeds both limits. Keep both findings and compare the two options that fit the available height.'):
       t('试制后，工作台重新打开原生 CAD 装配，校验零件引用，读取完整质量并复算自重。本例中，A 的主体最轻，但所需端板更高，装配后自重超限 2%。B 的端板较轻，装配后仍有 2% 余量。','The workspace reopens the native CAD assembly, checks part references and recalculates self-weight from its full mass. A has the lighter member, but its taller plates put it 2% over budget. B finishes 2% under.'),
       t('自重 ','Weight ')+m.full,pass?remaining:t('超限 ','Over ')+(m.full-100)+'%',pass?t('核对文件','Check files'):t('比较方案 B','Compare B')],
      !pass?
      [t('保留超限记录，暂缓出图','Hold the drawing for review'),
       t('即使文件标注一致，超限方案也不能直接进入出图流程。保留试算记录和超限原因，改用满足本例约束的 B 方案复核。','Matching documents alone cannot clear a failed design. Keep the trial and its findings, then check the documents for B, which meets the example limits.'),
       weight,t('暂缓出图','On hold'),t('切换至 B','Switch to B')]:
      synced?
      [t('四份文件已对应同一方案','All four records now refer to B'),
       t('按同一修订重新生成图纸和物料清单，核对端板规格、数量和图签质量。文件一致后可提交工程师审签，原发布版仍保留。','Regenerate the drawing and parts list for the revised model. Verify plate sizes, quantities and title-block mass before submitting for engineering approval. The previous release remains intact.'),
       remaining,t('待审签','For review'),t('重新比选','Restart')]:
      [t('模型改为 B，图纸仍指向 A','The drawing still references A'),
       t('装配模型与计算书已经切换到 B，图纸和物料清单仍沿用 A 的端板。先核对文件引用，再按 B 的装配结果更新图纸和清单。','The assembly and calculation use B, but the drawing and parts list still call for the taller plates from A. Check their references and regenerate both documents from B.'),
       weight,t('待更新','Outdated'),t('更新并复核','Update files')]
    ];
    if(selected===0&&active===1)views[0].splice(0,2,
      t('截面更矮，挠度余量还剩多少？','How much margin does a shallower section leave?'),
      t('B 通过加宽翼缘来降低截面高度。相同外载下，挠度已达允许值的 98%。求解器保留这一约束，比较安装高度时仍能看到降低截面的代价。','B uses wider flanges and a shallower section. Under the same applied load, deflection reaches 98% of its limit. The solver keeps that constraint visible while comparing the space saved.'));
    if(selected===0&&active===2)views[0].splice(0,2,
      t('刚度最高，能否装入现有空间？','Will the stiffest design fit?'),
      t('C 的截面更高。在材料、跨度和外载相同的条件下，挠度仅为允许值的 35%。下一步将三个截面放到同一基准上，检查这部分刚度余量占用了多少安装空间。','C is deeper, reducing deflection to 35% of the limit under the same load. Check all three against one installation datum to see whether there is enough room for the added depth.'));
    if(selected===1&&active!==2)views[1].splice(0,2,
      active===0?t('A 满足限高，主体也最轻','A fits and has the lightest member'):t('B 留出了更多安装空间','B leaves the most headroom'),
      active===0?t('A 的截面高度占可用空间的 96%，低于限高。初算只计入主体，仍需把连接件纳入试制装配，确认它是否保留重量优势。','A takes up 96% of the available height. Its initial weight excludes the connection plates. Include them in the trial assembly to check whether A still has an advantage.'):
        t('B 的高度余量为 28%，但外载挠度余量只有 2%。两项约束均满足，接下来用完整装配复算自重，检查连接件带来的增量。','B leaves 28% of the height allowance and only 2% of the deflection allowance. Both checks pass. Include the connection plates to evaluate the full weight.'));
    const [title,body,first,second,action]=views[selected];
    const strong=document.createElement('strong');
    strong.textContent=title;
    result.replaceChildren(strong,document.createTextNode(body));
    state.dataset.tone=selected===0?'base':(selected===1?m.heightOK:selected===2?pass:synced)?'ok':'warn';
    state.replaceChildren(...[first,second].map(s=>{
      const span=document.createElement('span');span.textContent=s;return span;
    }));
    canvas.setAttribute('aria-label',[tabs[selected],id,names[active],first,second].join(' · '));
    root.dataset.phase=String(selected);
    choices.forEach(b=>b.classList.remove("preview"));
    prev.hidden=selected===0;
    choices.forEach((b,i)=>{
      const s=scores[i],diff=100-s.height;
      const rows=[
        [[t('自重','Weight'),s.bare],[t('挠度','Deflection'),s.flex]],
        [[t('高度','Height'),s.height],[diff<0?t('超限','Over'):t('余量','Margin'),Math.abs(diff)+'%']],
        [[t('主体','Body'),s.bare],[t('装配','Total'),s.full]],
        [[t('高度','Height'),s.height],[t('自重','Weight'),s.full]]
      ][selected];
      const name=document.createElement('b');
      name.textContent=designs[i].id+' · '+names[i];
      b.replaceChildren(name);
      rows.forEach(([key,val],j)=>{
        const row=document.createElement('span'),value=document.createElement('strong');
        value.textContent=val;
        row.append(key,' ',value);
        if((selected===1&&j===1)||(selected>=2&&j===1)||(selected===3&&j===0)){
          row.className=(selected===1||!j?s.heightOK:s.massOK)?'meets':'exceeds';
        }
        b.append(row);
      });
    });
    next.innerHTML=action+controlIcon(synced&&selected===3?'replay':'next',15);
  }
  function select(index,n=active){
    if(index===selected&&active===n)return;
    const changed=active!==n;
    if(changed){active=lastDesign=n;synced=false}
    selected=lastView=index;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    describe();
    from=changed&&index>=2?{...current,formed:.55}:current;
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
  choices.forEach((b,i)=>b.onclick=()=>select(selected,i));
  const hitIndex=e=>{
    const box=canvas.getBoundingClientRect();
    return Math.min(2,Math.max(0,Math.floor(3*(e.clientX-box.left)/box.width)));
  };
  canvas.onclick=e=>{if(selected<2)select(selected,hitIndex(e))};
  canvas.onpointermove=e=>{
    if(selected>1||e.pointerType!=='mouse')return;
    const index=hitIndex(e);
    choices.forEach((b,i)=>b.classList.toggle('preview',i===index));
  };
  canvas.onpointerleave=()=>choices.forEach(b=>b.classList.remove('preview'));
  next.onclick=()=>{
    if(selected===0)select(1);
    else if(selected===1)scores[active].heightOK?select(2):select(1,0);
    else if(!scores[active].massOK||!scores[active].heightOK||!scores[active].flexOK)select(selected,1);
    else if(selected===2)select(3);
    else if(!synced){synced=true;describe();redraw()}
    else select(0,0);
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
    result.remove();section.classList.remove('section-review');
    root.replaceChildren();root.classList.remove('cad-check');
  };
}
