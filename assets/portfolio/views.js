import {cloudViewer} from './particles.js?v=prism-50';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function jump(node){
  node.tabIndex=-1;node.focus({preventScroll:true});
  // Leave the role and institution in view for the first subentry.
  const parent=node.closest('article.experience');
  const destination=parent?.querySelector('.research-role')===node?parent:node;
  destination.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
}
function timeline(main,t){
  const [current,research,teaching,software,product]=main.querySelectorAll('.experience-list>.experience');
  const [enterprise,backend,games]=software.querySelectorAll('.research-role');
  const [vision,finance]=research.querySelectorAll('.research-role');
  const [masters,bachelors]=main.querySelectorAll('.education-item');
  const university=research.querySelector('.organization').textContent;
  const georgetown=teaching.querySelector('.organization').textContent;
  const groups=[
    ['work',t('工作与实习','Work & internships'),[
      [current,t('前线部署工程师（FDE）','Forward Deployed Engineer'),t('金珵科技 · 工业 AI 与工程软件','Jincheng Technology · Industrial AI & engineering software')],
      [enterprise,t('企业软件开发实习','Enterprise Software Development Intern'),t('业务系统与权限管理','Business applications and access control')],
      [backend,t('后端开发实习','Backend Development Intern'),t('接口开发与数据缓存','Service APIs and caching')],
      [games,t('游戏开发实习','Game Development Intern'),t('玩家交互与游戏状态管理','Input handling and game state management')],
      [product,t('产品经理实习','Product Manager Intern'),t('智能客服产品设计','AI customer support')]
    ]],
    ['research',t('研究','Research'),[
      [vision,t('研究助理 · 手术视频分析','Research Assistant · Surgical Video Analysis'),university],
      [finance,t('研究助理 · 金融文本分析','Research Assistant · Financial Text Analysis'),university]
    ]],
    ['teaching',t('教学','Teaching'),[
      [main.querySelector('#teaching-llms'),t('课程助教 · 大语言模型','Teaching Assistant · Large Language Models'),georgetown],
      [main.querySelector('#teaching-nlp'),t('课程助教 · 自然语言处理','Teaching Assistant · Natural Language Processing'),georgetown]
    ]],
    ['education',t('教育','Education'),[
      [masters,t('计算机科学硕士','M.S. in Computer Science'),masters.querySelector('h3').textContent],
      [bachelors,t('信息与计算科学学士','B.S. in Information and Computing Science'),bachelors.querySelector('h3').textContent]
    ]]
  ];
  // Use the same localized month ranges as the linked entries, including overlaps.
  const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const today=new Date(),now=today.getFullYear()*12+today.getMonth();
  function monthIndex(value){
    const parts=value.match(/^(\d{4})\.(\d{2})$|^([A-Z][a-z]{2}) (\d{4})$/);
    if(!parts||parts[3]&&!months.includes(parts[3]))return NaN;
    return parts[1]?+parts[1]*12+Number(parts[2])-1:+parts[4]*12+months.indexOf(parts[3]);
  }
  const entries=[];
  for(const [group,,items] of groups){
    for(const [node,role,detail] of items){
      if(!node)continue;
      const [from,to]=node.querySelector('.date').textContent.trim().split(/\s*[–—]\s*/);
      const start=monthIndex(from),open=node===current;
      const finish=1+(open?Math.max(start,now):monthIndex(to));
      if(!Number.isFinite(start+finish)||finish<=start)continue;
      entries.push({group,node,role,detail,from,to,start,finish,open});
    }
  }
  current.after(software,product);
  if(!entries.length)return;
  const first=Math.floor(Math.min(...entries.map(e=>e.start))/12);
  const years=Math.ceil(Math.max(...entries.map(e=>e.finish))/12)-first;
  const span=years*12;
  const chart=document.createElement('nav');
  chart.id='timeline';chart.tabIndex=-1;
  chart.setAttribute('aria-labelledby','career-heading');
  chart.className='career-chart';
  chart.style.setProperty('--years',years);
  chart.innerHTML='<div class="career-caption"><h3 id="career-heading">'+t('经历时间轴','Career timeline')+'</h3>'+
    '<div class="career-key">'+groups.map(([key,name])=>'<span data-group="'+key+'">'+name+'</span>').join('')+'</div></div>'+
    '<div class="career-axis" aria-hidden="true"><span>'+t('经历与方向','Role or degree')+'</span><span class="career-date-label">'+t('起止时间','Dates')+'</span>'+
    '<div class="career-ticks">'+Array.from({length:years},(_,i)=>'<span style="--tick-delay:'+i*52+'ms">'+(first+i)+'</span>').join('')+'</div></div>';
  for(const [index,item] of entries.entries()){
    const {node,role,detail,from,to,start,finish,group,open}=item;
    const btn=item.btn=document.createElement('button');
    btn.type='button';btn.className='career-item';btn.dataset.group=group;
    if(open)btn.classList.add('now');
    const period=from+' – '+to;
    btn.dataset.label=role;btn.dataset.dates=period;
    btn.setAttribute('aria-label',role+' · '+detail+' · '+period);
    btn.style.setProperty('--start',100*(start-first*12)/span+'%');
    btn.style.setProperty('--span',100*(finish-start)/span+'%');
    btn.style.setProperty('--draw-delay',index*49+'ms');
    btn.style.setProperty('--draw-duration',Math.round(475+5*(finish-start))+'ms');
    btn.innerHTML='<span class="career-label"><span class="career-role"></span><span class="career-detail"></span></span>'+
      '<span class="career-period"></span><span class="career-lane" aria-hidden="true"><i></i></span>'+
      '<svg class="career-link" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M3 9l5 5 5-5"/></svg>';
    btn.querySelector('.career-role').textContent=role;
    btn.querySelector('.career-detail').textContent=detail;
    btn.querySelector('.career-period').textContent=period;
    btn.onclick=()=>{
      pinned=node;select(node);jump(node);resetPin();
    };
    chart.append(btn);
  }
  current.after(chart);
  let active,pinned,frame,timer;
  const yearsShown=[...chart.querySelectorAll('.career-ticks span')];
  let hovered,focused,shown;
  function highlight(){
    const entry=hovered||focused||entries.find(candidate=>candidate.node===active);
    if(!entry)return;
    const preview=Boolean(hovered||focused);
    chart.toggleAttribute('data-preview',preview);
    if(preview)entry.btn.setAttribute('data-seen','');
    if(entry===shown)return;
    shown?.btn.removeAttribute('data-highlight');
    shown=entry;
    const {btn,start,finish}=entry;
    btn.setAttribute('data-highlight','');
    chart.style.setProperty('--range-start',btn.style.getPropertyValue('--start'));
    chart.style.setProperty('--range-size',btn.style.getPropertyValue('--span'));
    yearsShown.forEach((el,i)=>el.toggleAttribute('data-year',(first+i)*12<finish&&(first+i+1)*12>start));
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
  let reveal,revealTimer;
  function endReveal(){
    reveal?.disconnect();clearTimeout(revealTimer);
    chart.classList.remove('timeline-in');
  }
  reduce.addEventListener('change',endReveal);
  if(!reduce.matches&&'IntersectionObserver' in window){
    reveal=new IntersectionObserver(([event])=>{
      if(!event.isIntersecting)return;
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
    for(const {btn,node:target} of entries){
      if(target===active)btn.setAttribute('aria-current','location');
      else btn.removeAttribute('aria-current');
    }
  }
  function spy(){
    frame=0;
    if(pinned)return;
    const top=document.querySelector('.site-header').getBoundingClientRect().bottom;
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
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  main.addEventListener('toggle',update,true);
  return ()=>{
    endReveal();reduce.removeEventListener('change',endReveal);
    clearTimeout(timer);cancelAnimationFrame(frame);
    removeEventListener('scroll',update);
    removeEventListener('resize',update);
    main.removeEventListener('toggle',update,true);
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
    fig.setAttribute('aria-label',t('文件大小对比，单位 MiB','Size comparison in MiB'));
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
    <button type="button" class="reform" aria-label="${t('重播','Replay')}">↻</button>
    </div><div class="zone-pair"><span>${t('上海','Shanghai')}<time></time></span><span>${t('华盛顿特区','Washington, DC')}<time></time></span></div>`;
  block.append(figure);
  const board=figure.querySelector('.artboard'),button=figure.querySelector('.work-motion'),replay=figure.querySelector('.reform');
  const field=cloudViewer(board,()=>{button.hidden=true},['contact']);
  const clocks=Array.from(figure.querySelectorAll('time'));
  const formatters=['Asia/Shanghai','America/New_York'].map(timeZone=>new Intl.DateTimeFormat('en-GB',{timeZone,hourCycle:'h23',hour:'2-digit',minute:'2-digit'}));
  function update(){const now=new Date();clocks.forEach((el,i)=>el.textContent=formatters[i].format(now))}
  update();const timer=setInterval(update,15000);
  let paused=reduce.matches;
  function set(v){
    paused=v;field.pause(v);button.hidden=replay.hidden=reduce.matches;
    button.textContent=v?'▶':'Ⅱ';button.setAttribute('aria-label',v?t('播放','Play'):t('暂停','Pause'));
  }
  function load(event){set(reduce.matches);field.show('contact',event?.type==='click',reduce.matches)}
  button.onclick=()=>set(!paused);replay.onclick=load;
  board.onpointermove=board.onpointerdown=field.touch;board.onpointerleave=field.leave;board.onpointercancel=()=>field.leave();
  let inView=false;
  const visibility=()=>field.visible(inView&&!document.hidden);
  const io=new IntersectionObserver(([e])=>{inView=e.isIntersecting;visibility()});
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
