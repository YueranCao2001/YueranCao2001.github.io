import {cloudViewer} from './particles.js?v=prism-100';
import {controlIcon} from './control-icons.js?v=prism-99';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function jump(node){
  node.tabIndex=-1;node.focus({preventScroll:true});
  // Leave the role and institution in view for the first subentry.
  const parent=node.closest('article.experience');
  const destination=parent?.querySelector('.research-role')===node?parent:node;
  destination.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
}
function timeline(main,t){
  const schools=[...main.querySelectorAll('.education-item')],current=main.querySelector('.experience.current');
  const role=field=>main.querySelector('.experience-list>[data-field="'+field+'"]');
  const software=role('development'),games=role('games'),product=role('product');
  const research=role('research').querySelectorAll('.research-role');
  // Each lane has compact labels. The full role and dates remain available on focus.
  const dates=[
    [t('工程与产品','Industry'),[
      [2021,10,2022,5,product,'PM',t('产品经理实习','Product Manager Intern'),'pm'],
      [2023,5,2023,8,games,t('游戏开发','Games'),t('游戏开发实习','Game Development Intern'),'games'],
      [2023,8,2024,8,software,t('软件开发','Software'),t('后端与企业软件开发实习','Software Development Intern'),'software'],
      [2026,8,0,0,current,'FDE',t('前沿部署工程师','Forward Deployed Engineer'),'fde']
    ]],
    [t('研究','Research'),[
      [2021,6,2022,9,research[1],t('金融 NLP','Financial NLP'),t('研究助理 · 金融 NLP','Financial NLP Research'),'finance'],
      [2026,1,2026,6,research[0],t('医疗 AI','Medical AI'),t('研究助理 · 医疗 AI','Medical AI Research'),'medical']
    ]],
    [t('教学','Teaching'),[
      [2025,1,2025,6,main.querySelector('#teaching-nlp'),'NLP',t('自然语言处理助教','NLP Teaching Assistant'),'nlp'],
      [2025,8,2026,1,main.querySelector('#teaching-llms'),'LLM',t('大语言模型助教','LLM Teaching Assistant'),'llm']
    ]],
    [t('教育','Education'),[
      [2019,9,2023,7,schools[1],t('本科','B.S.'),t('本科','Bachelor’s degree'),'bachelors'],
      [2024,8,2026,5,schools[0],t('硕士','M.S.'),t('硕士','Master’s degree'),'masters']
    ]]
  ];
  const chart=document.createElement('nav'),first=2019,last=Math.max(2026,new Date().getFullYear());
  const years=last-first+1,end=Math.max(94,(new Date().getFullYear()-first)*12+new Date().getMonth()+1),span=years*12;
  chart.setAttribute('aria-label',t('按时间跳转到具体经历','Jump to an experience by date'));
  chart.className='career-chart';
  const entries=[];
  const tick=years;
  chart.style.setProperty('--years',tick);
  chart.innerHTML='<div class="career-ticks">'+Array.from({length:tick},(_,i)=>'<span><em>20</em>'+String(first+i).slice(-2)+'</span>').join('')+'</div>';
  // Category labels and the corresponding rails always share one grid row.
  const marks=[
    'M3 7h18v13H3z M8 7V4h8v3 M3 11q9 4 18 0 M12 12v3',
    'M9 3h6 M10 3v6L4 19q-.7 2 1.8 2h12.4q2.5 0 1.8-2L14 9V3 M7.5 13.5q2.5-1 4.5 0t4.5 0',
    'M3 4h18v13H3z M7 21l3-4m7 4-3-4 M7 12l3-3 3 2 4-4',
    'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7'
  ];
  const lanes=[];
  for(const [index,[label,ranges]] of dates.entries()){
    const title=document.createElement('span'),track=document.createElement('div');
    title.className='career-heading';
    title.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+marks[index]+'"/></svg>';
    title.append(label);
    track.className='career-lane';
    for(const el of [title,track]){
      el.style.gridRow=String(index+2);
      el.dataset.lane=String(index);
    }
    chart.append(title,track);
    lanes.push({title,track});
    for(const [a,b,c,d,node,tag,what,id] of ranges){
      if(!node)continue;
      const start=(a-first)*12+b-1,finish=c?(c-first)*12+d:end;
      const btn=document.createElement('button');btn.type='button';
      btn.style.left=100*start/span+'%';btn.style.width=100*(finish-start)/span+'%';
      const stamp=(year,month)=>t(year+'.'+String(month).padStart(2,'0'),new Date(year,month-1).toLocaleDateString('en-US',{month:'short',year:'numeric'}));
      const description=what+' · '+stamp(a,b)+' – '+(c?stamp(c,d):t('至今','Present'));
      btn.setAttribute('aria-label',description);
      btn.style.setProperty('--draw-delay',Math.round(810*start/span)+'ms');
      btn.style.setProperty('--draw-duration',Math.round(460+6*(finish-start))+'ms');
      btn.dataset.kind=id;
      btn.dataset.label=what;btn.dataset.dates=description.slice(what.length+3);
      btn.innerHTML='<i aria-hidden="true"><b></b></i><span class="career-tag"></span>';
      if(!c)btn.classList.add('now');
      btn.lastElementChild.textContent=tag;
      btn.setAttribute('aria-pressed','false');
      entries.push({btn,node,start,finish});
      btn.onclick=()=>{
        pinned=node;
        select(node);
        jump(node);
        resetPin();
      };
      track.append(btn);
    }
  }
  chart.id='timeline';chart.tabIndex=-1;
  // Keep each time interval bound to its original node as the reading order changes.
  current.after(chart,software,games,product);
  entries.sort((a,b)=>a.node.compareDocumentPosition(b.node)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  let active,pinned,frame,timer;
  // The active entry follows reading position. A hover or keyboard preview never changes it.
  const ticks=chart.querySelector('.career-ticks');
  const yearsShown=[...ticks.children];
  yearsShown.forEach((el,i)=>el.style.setProperty('--tick-delay',i*62+'ms'));
  let hovered,focused,shown;
  function highlight(){
    const entry=hovered||focused||entries.find(candidate=>candidate.node===active);
    if(!entry)return;
    const preview=Boolean(hovered||focused);
    chart.toggleAttribute('data-preview',preview);
    if(preview)entry.btn.setAttribute('data-seen','');
    if(entry===shown)return;
    if(shown){
      shown.btn.removeAttribute('data-highlight');
      shown.btn.parentElement.previousElementSibling.removeAttribute('data-row');
    }
    shown=entry;
    const {btn,start,finish}=entry;
    btn.setAttribute('data-highlight','');
    btn.parentElement.previousElementSibling.setAttribute('data-row','');
    chart.style.setProperty('--range-start',btn.style.left);
    chart.style.setProperty('--range-size',btn.style.width);
    chart.style.setProperty('--range-mid',50*(start+finish)/span+'%');
    chart.dataset.tone=btn.parentElement.dataset.lane;
    ticks.dataset.period=btn.getAttribute('aria-label');
    ticks.dataset.role=btn.dataset.label;
    ticks.dataset.dates=btn.dataset.dates;
    yearsShown.forEach((el,i)=>el.toggleAttribute('data-year',i*12<finish&&(i+1)*12>start));
  }
  for(const item of entries){
    const {btn}=item;
    btn.onpointerenter=e=>{if(e.pointerType!=='touch'){hovered=item;highlight()}};
    btn.onpointerleave=btn.onpointercancel=()=>{if(hovered===item){hovered=null;highlight()}};
    btn.onpointerdown=()=>btn.setAttribute('data-seen','');
    btn.onfocus=()=>{if(btn.matches(':focus-visible')){focused=item;hovered=null;highlight()}};
    btn.onblur=()=>{if(focused===item){focused=null;highlight()}};
    btn.onkeydown=e=>{if(e.key==='Escape'){hovered=focused=null;highlight()}};
  }
  // Centre every label above its own interval. When two labels collide, move
  // both just far enough apart, preserving their order and the date scale.
  function fitLabels(){
    const placements=[];
    for(const {title,track} of lanes){
      const bounds=track.getBoundingClientRect();
      if(!bounds.width)continue;
      const inset=Math.max(0,title.getBoundingClientRect().right-bounds.left);
      const items=[...track.children].map(btn=>{
        const box=btn.getBoundingClientRect(),tag=btn.lastElementChild;
        return {tag,centre:box.left+box.width/2-bounds.left,width:tag.getBoundingClientRect().width};
      });
      const room=bounds.width-inset-items.reduce((total,item)=>total+item.width,0);
      const gap=Math.max(2,Math.min(16,bounds.width*.036,room/items.length));
      const left=inset?inset+gap:0;
      const groups=[];
      let cursor=left;
      for(const item of items){
        item.ideal=cursor+item.width/2;
        cursor+=item.width+gap;
        let group={offset:item.centre-item.ideal,items:[item]};
        while(groups.length&&groups.at(-1).offset>group.offset){
          const prior=groups.pop();
          const count=prior.items.length+group.items.length;
          group.offset=(prior.offset*prior.items.length+group.offset*group.items.length)/count;
          group.items=prior.items.concat(group.items);
        }
        groups.push(group);
      }
      const limit=Math.max(0,bounds.width-cursor+gap);
      for(const group of groups){
        const offset=Math.min(limit,Math.max(0,group.offset));
        for(const item of group.items)placements.push([item.tag,item.ideal+offset-item.centre]);
      }
    }
    for(const [tag,dx] of placements)tag.style.setProperty('--shift',dx.toFixed(2)+'px');
  }
  const fit=new ResizeObserver(fitLabels);
  for(const {track,title} of lanes){fit.observe(track);fit.observe(title)}
  for(const {btn} of entries)fit.observe(btn.lastElementChild);
  fitLabels();
  let reveal,revealTimer;
  function endReveal(){
    reveal?.disconnect();clearTimeout(revealTimer);
    chart.classList.remove('timeline-in');
  }
  reduce.addEventListener('change',endReveal);
  if(!reduce.matches&&'IntersectionObserver' in window){
    reveal=new IntersectionObserver(events=>{
      if(!events[events.length-1].isIntersecting)return;
      reveal.disconnect();
      if(!reduce.matches&&!chart.querySelector('button:focus')){
        chart.classList.add('timeline-in');
        revealTimer=setTimeout(endReveal,1550);
      }
    },{rootMargin:'0px 0px -6% 0px'});
    reveal.observe(chart);
  }
  function select(node){
    if(node===active)return;
    active=node;
    highlight();
    for(const entry of entries)entry.btn.setAttribute('aria-pressed',String(entry.node===active));
  }
  function spy(){
    frame=0;
    if(pinned)return;
    const top=Math.max(0,document.querySelector('.site-header').getBoundingClientRect().bottom);
    chart.toggleAttribute('data-below',chart.getBoundingClientRect().top<top+(innerWidth<420?50:30));
    const line=top+(innerHeight-top)*.29;
    let node=entries[0].node;
    for(const entry of entries){
      if(entry.node.getBoundingClientRect().top>line)break;
      node=entry.node;
    }
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)node=entries.at(-1).node;
    select(node);
  }
  function resetPin(){clearTimeout(timer);timer=setTimeout(()=>{pinned=null},180)}
  function update(){
    if(pinned)resetPin();
    else if(!frame)frame=requestAnimationFrame(spy);
  }
  spy();
  const releaseInk=timelineInk(chart,entries);
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  main.addEventListener('toggle',update,true);
  return ()=>{
    releaseInk();fit.disconnect();endReveal();reduce.removeEventListener('change',endReveal);
    clearTimeout(timer);cancelAnimationFrame(frame);
    removeEventListener('scroll',update);
    removeEventListener('resize',update);
    main.removeEventListener('toggle',update,true);
  };
}

// Sample the intervals as small point clouds. Keep hit testing and text in HTML:
// the drawing has no independent time scale, and a static CSS rail is the fallback.
function timelineInk(chart,entries){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx||!globalThis.IntersectionObserver)return ()=>{};
  canvas.className='career-ink';
  canvas.setAttribute('aria-hidden','true');
  chart.append(canvas);
  const tau=2*Math.PI;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const root=document.documentElement,boost=matchMedia('(forced-colors:active)');
  let width=0,height=0,night=false,traces=[],visible=false,frame=0,elapsed=0,last=0;
  let active=null,scan=0,ambient,closed=false;
  const duration=2420;

  function sample({btn},bounds,n){
    const bar=btn.querySelector('b').getBoundingClientRect();
    const x=bar.left-bounds.left,y=(bar.top+bar.bottom)/2-bounds.top,w=bar.width;
    const tone=getComputedStyle(btn).getPropertyValue('--tone').trim();
    const radius=Math.min(width<570?4.4:5.45,Math.max(2.65,w*.24));
    const cap=radius*.33,pad=cap+.72,length=Math.max(.5,w-pad*2);
    const dots=[];
    // Stable seeds prevent the surface from shimmering when it is repainted.
    let seed=19+n*497;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    function point(u,dy,z,r,alpha,accent){
      const phase=rand()*tau;
      const px=x+pad+length*u+cap*z;
      const wait=20+365*(x/width)+Math.min(800,220+w*1.68)*u+rand()*174;
      dots.push({x:px,y:y+dy,z,r,alpha,accent,u,phase,wait,
        drift:5+rand()*Math.min(40,8+w*.22),arc:3+7*rand()});
    }
    const cols=Math.max(1,Math.round(length/(w<28?2.55:3.1)));
    // Trace the silhouette, then wind a second set of points through the volume.
    for(let col=0;col<=cols;col++){
      const u=col/cols;
      if(col&&col<cols){
        point(u,-radius,0,.79,.94,1);
        point(u, radius,0,.76,.86,0);
      }
      const count=w<16?3:6;
      for(let k=0;k<count;k++){
        const angle=tau*(k/count+length*u/145);
        const z=Math.cos(angle),dy=Math.sin(angle)*radius*.83;
        const front=(z+1)*.5;
        point(u,dy,z,.54+.36*front,.24+.68*front,k%3===1?0:1);
      }
      if(w>24){
        const a=tau*(.2-length*u/85);
        point(u,radius*.58*Math.sin(a),Math.cos(a)*.7,.72,.77,1);
      }
    }
    // Circular end faces and a few ribs make the projection readable at small sizes.
    const ribs=Math.max(1,Math.round(length/39));
    for(let rib=0;rib<=ribs;rib++){
      const rim=rib===0||rib===ribs,steps=rim?(w<19?9:15):11;
      for(let k=0;k<steps;k++){
        const a=k*tau/steps;
        point(rib/ribs,radius*Math.sin(a),Math.cos(a),rim ? .77 : .52,rim ? .9 : .52,rim?1:0);
      }
    }
    const palette=[night?'#bad8fb':'#20355a',tone,night?'#57deff':'#2859b2',night?'#f3fdff':'#1979dc'];
    return {btn,x,y,w,radius,dots,palette,now:btn.classList.contains('now')};
  }

  function measure(){
    const b=canvas.getBoundingClientRect();
    if(!b.width||!b.height||closed)return;
    width=b.width;height=b.height;
    const ratio=Math.min(3,Math.max(2,window.devicePixelRatio||1));
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    night=root.dataset.theme==='dark';
    traces=entries.map((e,i)=>sample(e,b,i));
    ambient=ctx.createRadialGradient(0,0,0,0,0,1);
    ambient.addColorStop(0,night?'rgba(61,169,255,.22)':'rgba(57,135,222,.13)');
    ambient.addColorStop(1,'rgba(56,134,221,0)');
    paint();
    chart.classList.add('ink-ready');
  }
  function haze(x,y,w,h,power){
    ctx.save();ctx.translate(x,y);ctx.scale(w,h);ctx.globalAlpha=clamp(power);
    ctx.fillStyle=ambient;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function paint(){
    ctx.clearRect(0,0,width,height);
    const ready=elapsed>=duration;
    for(const t of traces){
      const {btn,x,y,w,radius,dots,palette,now}=t;
      const selected=btn.hasAttribute('data-highlight');
      const progress=ready&&active===btn?scan/1120:1;
      const sweep=progress<1?progress*1.44-.22:-1;
      const glow=ready?1:ease((elapsed-350)/1550);
      haze(x+w/2,y,w*.63+9,radius*3.1,glow*(selected?1.12:.63));
      if(sweep>=0&&sweep<=1)haze(x+sweep*w,y,Math.min(w*.42+7,34),radius*3,1.55);
      let color=-1;
      for(const p of dots){
        let px=p.x,py=p.y,size=p.r,a=p.alpha,ink=p.accent;
        if(!ready){
          const f=ease((elapsed-p.wait)/1080),loose=1-f;
          if(!f&&elapsed<p.wait-125)continue;
          const wave=Math.sin(p.phase+f*3.9);
          px-=loose*p.drift;
          py+=loose*p.arc*wave;
          a*=ease((elapsed-p.wait+125)/360)*(.53+.47*f);
          if(loose>.35&&wave>.56)ink=2;
        }
        if(selected)a*=1.16;
        if(night&&ink===1)size*=1.04;
        if(sweep>-.5){
          const hit=1-ease(Math.abs(p.u-sweep)/.22);
          if(hit>0){
            const lift=hit*(.55+.45*p.z);
            py+=(py-y)*.59*lift;
            size+=.42*lift;a+=hit*.29;
            if(hit>.34)ink=3;
          }
        }
        if(color!==ink){ctx.fillStyle=palette[ink];color=ink}
        ctx.globalAlpha=Math.min(1,a*(night?1.07:1));
        ctx.beginPath();ctx.arc(px,py,size,0,tau);ctx.fill();
      }
      if(now){
        const end=x+w-1;
        haze(end,y,16,16,glow*1.65);
        ctx.globalAlpha=glow;ctx.fillStyle=night?'#101f32':'#f6f6ef';
        ctx.beginPath();ctx.arc(end,y,radius+.6,0,tau);ctx.fill();
        ctx.fillStyle=palette[1];
        for(let k=0;k<20;k++){
          const a=k*tau/20;
          ctx.beginPath();ctx.arc(end+Math.cos(a)*(radius+2.4),y+Math.sin(a)*(radius+2.4),.69,0,tau);ctx.fill()
        }
        ctx.beginPath();ctx.arc(end,y,2.7,0,tau);ctx.fill();
      }
      ctx.globalAlpha=1;
    }
  }
  function queue(){
    if(!frame&&visible&&!document.hidden&&!closed&&!boost.matches)frame=requestAnimationFrame(step);
  }
  function step(now){
    frame=0;
    const dt=last?Math.min(now-last,64):0;last=now;
    elapsed=Math.min(duration,elapsed+dt);
    if(active&&elapsed===duration)scan=Math.min(1120,scan+dt);
    paint();
    if(elapsed<duration||(active&&scan<1120))queue();
    else last=0;
  }
  function syncPlayback(){
    cancelAnimationFrame(frame);frame=last=0;
    if(!visible||document.hidden||boost.matches){
      if(elapsed>0)elapsed=duration;
      if(active)scan=1120;
    }else queue();
  }
  function refresh(){
    if(reduce.matches||boost.matches){elapsed=duration;scan=1120}
    measure();syncPlayback();
  }
  function preview(){
    const next=chart.querySelector('button[data-highlight]');
    if(!next)return;
    if(chart.hasAttribute('data-preview')){
      if(active!==next){active=next;scan=reduce.matches?1120:0}
    }else active=null;
    queue();
  }
  const viewport=new IntersectionObserver(events=>{
    visible=events[events.length-1].isIntersecting;
    syncPlayback();
  },{rootMargin:'0px 0px -6% 0px'});
  const resize=new ResizeObserver(measure);
  const colors=new MutationObserver(refresh);
  colors.observe(root,{attributes:true,attributeFilter:['data-theme']});
  const highlights=new MutationObserver(preview);
  highlights.observe(chart,{subtree:true,attributes:true,attributeFilter:['data-highlight','data-preview']});
  viewport.observe(chart);resize.observe(chart);
  for(const el of chart.querySelectorAll('.career-lane'))resize.observe(el);
  document.addEventListener('visibilitychange',syncPlayback);
  reduce.addEventListener('change',refresh);boost.addEventListener('change',refresh);
  refresh();
  return ()=>{
    closed=true;cancelAnimationFrame(frame);resize.disconnect();viewport.disconnect();
    colors.disconnect();highlights.disconnect();reduce.removeEventListener('change',refresh);
    boost.removeEventListener('change',refresh);document.removeEventListener('visibilitychange',syncPlayback);
    canvas.remove();chart.classList.remove('ink-ready');
  };
}

function results(main,t){
  for(const cell of main.querySelectorAll('#results td:not(:first-child)')){
    const v=parseFloat(cell.textContent);
    if(!Number.isFinite(v)||v<0||v>100)continue;
    cell.style.setProperty('--rate',v+'%');cell.classList.add('score-cell');
  }
  const values=[[2.006,.507],[180.252,1.204]];
  main.querySelectorAll('#results .metrics .metric').forEach((el,i)=>{
    if(!values[i])return;
    const fig=document.createElement('figure');fig.className='size-chart';
    fig.setAttribute('aria-label',i?t('估算向量存储量，单位 MiB','Estimated vector storage in MiB'):t('适配器文件大小，单位 MiB','Adapter file size in MiB'));
    const [a,b]=values[i];
    fig.innerHTML=values[i].map((n,j)=>'<div><span>'+(i?(j?'PQ':t('原始','Raw')):(j?'INT8':'FP32'))+'</span><i style="--bar:'+(100*n/a)+'%"></i><b>'+n.toFixed(3)+' MiB</b></div>').join('');
    el.querySelector('h3').after(fig);
  });
  const menu=document.createElement('nav');menu.className='paper-nav';
  menu.setAttribute('aria-label',t('跳到研究章节','Jump to a section'));
  for(const id of ['overview','method','results','publication']){
    const h=main.querySelector('#'+id+' h2');if(!h)continue;
    const a=document.createElement('a');a.textContent=h.textContent;a.href='#'+id;
    menu.append(a);
  }
  main.querySelector('.project-meta')?.after(menu);
}
function correspondence(main,t){
  const block=main.querySelector('.contact-section');
  const figure=document.createElement('aside');
  figure.className='contact-orbit work-plate';
  figure.innerHTML=`<div class="work-drawing"><div class="artboard" role="img" aria-label="${t('环绕地球的纸飞机','Paper plane orbiting a globe')}"></div>
    <button type="button" class="work-motion"></button>
    <button type="button" class="reform" aria-label="${t('重播','Replay')}">${controlIcon('replay')}</button>
    </div><div class="zone-pair"><span>${t('上海','Shanghai')}<time></time></span><span>${t('华盛顿特区','Washington, DC')}<time></time></span></div>`;
  block.append(figure);
  const board=figure.querySelector('.artboard'),button=figure.querySelector('.work-motion'),replay=figure.querySelector('.reform');
  const field=cloudViewer(board,()=>{button.hidden=true},['contact']);
  const clocks=Array.from(figure.querySelectorAll('time'));
  const formatters=['Asia/Shanghai','America/New_York'].map(timeZone=>new Intl.DateTimeFormat(t('zh-CN','en-GB'),{timeZone,weekday:'short',hourCycle:'h23',hour:'2-digit',minute:'2-digit'}));
  function update(){const now=new Date();clocks.forEach((el,i)=>el.textContent=formatters[i].format(now).replace(/(周.)\s*/, '$1 '))}
  update();const timer=setInterval(update,15000);
  let paused=reduce.matches;
  function set(v){
    paused=v;field.pause(v);button.hidden=replay.hidden=reduce.matches;
    button.innerHTML=controlIcon(v?'play':'pause',16);button.setAttribute('aria-label',v?t('播放','Play'):t('暂停','Pause'));
  }
  function load(event){set(reduce.matches);field.show('contact',event?.type==='click',reduce.matches)}
  button.onclick=()=>set(!paused);replay.onclick=load;
  board.onpointermove=board.onpointerdown=field.touch;board.onpointerleave=field.leave;board.onpointercancel=()=>field.leave();
  let inView=false;
  const visibility=()=>field.visible(inView&&!document.hidden);
  const io=new IntersectionObserver(events=>{inView=events[events.length-1].isIntersecting;visibility()});
  io.observe(board);
  document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',load);
  load();
  return ()=>{clearInterval(timer);io.disconnect();field.destroy();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',load)};
}
export function mountViews(main,view,t){
  let close;
  if(view==='experience')close=timeline(main,t);
  if(view==='surgclip')results(main,t);
  if(view==='contact')close=correspondence(main,t);
  const io=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){
      io.unobserve(e.target);
      if(!reduce.matches&&e.boundingClientRect.top>0&&e.boundingClientRect.top>innerHeight*.65&&!e.target.contains(document.activeElement))e.target.classList.add('enter-section');
    }
  },{rootMargin:'0px 0px 32px 0px'});
  for(const el of main.querySelectorAll('.home-section,.education-item,.experience:not(.current),.method-list li,.metric,.guide-row,.contact-email-row')){
    io.observe(el);
  }
  return ()=>{io.disconnect();close?.()};
}
