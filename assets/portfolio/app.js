import {landscape,mountLandscape} from '/assets/portfolio/landscape.js?v=ridge-1';
import {atlas,mountAtlas,proposals} from '/assets/portfolio/atlas.js?v=ridge-1';
import { fragments, words, bio } from '/assets/portfolio/content.js?v=ridge-1';
import { mountNotes, getLatestNotes, topics, subscribeNotes } from '/assets/portfolio/notes.js?v=ridge-1';

const root=document.documentElement,main=document.getElementById('main'),header=document.getElementById('site-header'),footer=document.getElementById('site-footer');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),systemDark=matchMedia('(prefers-color-scheme: dark)');
const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}},safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=new URLSearchParams(location.search).get('lang')||(location.pathname.startsWith('/en/')||location.pathname.includes('/surgclip/en/')?'en':safeGet('portfolio-language')||root.lang.slice(0,2));
if(!['zh','en'].includes(lang))lang='zh';
let theme=safeGet('portfolio-theme')||'system',cleanup=null,current=null,renderedURL='',renderVersion=0,toastTimer=0,progressFrame=0;
const $=(s,scope=document)=>scope.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(zh,en)=>lang==='en'?en:zh;
const icon=(name)=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+({sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>'}[name]||'')+'</svg>';
const routes=[['home','首页','Home'],['projects','作品','Projects'],['experience','经历','Experience'],['learning','笔记','Notes'],['contact','联系','Contact']];
function translate(scope){if(lang!=='en')return;const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(const node of nodes){if(node.parentElement?.closest('script,style,pre,[translate="no"]'))continue;const raw=node.nodeValue,key=raw.trim();if(words[key])node.nodeValue=raw.replace(key,words[key]);}for(const el of scope.querySelectorAll('*'))for(const attr of ['aria-label','title','alt','placeholder']){const value=el.getAttribute(attr);if(words[value])el.setAttribute(attr,words[value]);else if(attr==='aria-label'&&value?.startsWith('复制邮箱：'))el.setAttribute(attr,'Copy email: '+value.slice(5));}}
function parseRoute(hash=location.hash){let raw='';try{raw=decodeURIComponent(hash.replace(/^#/,''))}catch{}const aliases={universe:'home',about:'home',top:'home',main:'home',work:'projects'};if(!raw){raw=document.body.dataset.initialView||'home';}if(['overview','method','results','evaluation-note','publication'].includes(raw))return{view:'surgclip',path:'',anchor:raw};if(raw==='skills')return{view:'home',path:'',anchor:'skills'};if(raw==='education')return{view:'experience',path:'',anchor:'education-section'};const slash=raw.indexOf('/'),first=slash<0?raw:raw.slice(0,slash),view=aliases[first]||first;return{view:['home','projects','experience','learning','contact','surgclip'].includes(view)?view:'home',path:view==='learning'&&slash>=0?raw.slice(slash+1):'',anchor:null};}
function basePath(view){return view==='surgclip'?'/projects/surgclip/'+(lang==='en'?'en/':''):(lang==='en'?'/en/':'/');}
function routeURL(hash){const r=parseRoute(hash);const params=new URLSearchParams(location.search);params.delete('lang');params.delete('release');const query=params.toString();return basePath(r.view)+(query?'?'+query:'')+hash;}
function savePosition(){try{history.replaceState({...history.state,portfolioScroll:scrollY},'',location.href)}catch{}}
function navigate(hash){if(!hash.startsWith('#'))return;savePosition();if(location.hash!==hash||location.pathname!==basePath(parseRoute(hash).view))history.pushState({portfolioScroll:0},'',routeURL(hash));render({focus:true,scroll:0});}
window.orbitNavigate=navigate;
function applyTheme(){root.dataset.theme=theme==='system'?(systemDark.matches?'dark':'light'):theme;$('meta[name="theme-color"]').content=root.dataset.theme==='dark'?'#101f23':'#f7f5ee';const button=$('[data-theme-toggle]');if(button){const dark=root.dataset.theme==='dark';button.innerHTML=icon(dark?'sun':'moon');button.setAttribute('aria-label',dark?t('切换为浅色外观','Switch to light appearance'):t('切换为深色外观','Switch to dark appearance'));button.title=button.getAttribute('aria-label');}}
function chrome(){header.innerHTML='<div class="container header-inner"><a class="brand" href="#home"><span class="wordmark">Evren</span></a><nav class="primary-nav" aria-label="'+t('主导航','Main navigation')+'">'+routes.map(([id,zh,en])=>'<a href="#'+id+'"'+((current.view==='surgclip'?'projects':current.view)===id?' aria-current="page"':'')+'>'+t(zh,en)+'</a>').join('')+'</nav><div class="header-controls"><div class="language-switch" role="group" aria-label="Language / 语言"><button type="button" data-language="zh" lang="zh-CN" aria-pressed="'+(lang==='zh')+'">中</button><button type="button" data-language="en" lang="en" aria-pressed="'+(lang==='en')+'">EN</button></div><button type="button" class="icon-button" data-theme-toggle></button></div></div>';footer.innerHTML='<div class="container footer-inner"><span>© '+new Date().getFullYear()+' Evren · '+t('研究与工程','Research & engineering')+'</span><div class="footer-links"><a href="https://github.com/YueranCao2001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/yueran-cao-50bb88328/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:yuerancao2001@163.com">'+t('邮件','Email')+' ↗</a></div></div>';applyTheme();}
function projectCard(){
  return `<a class="project-feature" href="#surgclip" translate="no"><div class="project-feature-copy">
    <p class="project-credit">CSCWD 2026 · ${t('第一作者','First author')}</p>
    <h3>SurgClip</h3>
    <p class="project-description">${t('给定一帧手术视频，模型能找到对应的阶段描述吗？我用轻量适配器调整 CLIP，比较检索质量、索引体积和推理开销。','Can a model match a surgical video frame to the right phase description? I adapted CLIP with a lightweight module and compared retrieval quality, index size and inference cost.')}</p>
    <span class="project-feature-footer">${t('方法与实验结果','Methods & results')} <span aria-hidden="true">→</span></span>
  </div><figure class="comparison">
   <figcaption>${t('阶段文本检索','Phase retrieval')} · Top-1</figcaption>
   <div><span>CLIP</span><i style="--score:17.77%"></i><b>17.77%</b></div>
   <div><span>SurgClip</span><i style="--score:51.55%"></i><b>51.55%</b></div>
   <small>${t('全量索引包含训练数据，结果仅用于同条件对照。','The full index includes training data. Compare only within this evaluation.')}</small>
  </figure></a>`;
}
function latestNotes(){return getLatestNotes(3).map(n=>{const topic=topics.find(x=>x.id===n.topic);return '<a class="note-row" href="#learning/'+encodeURIComponent(n.path)+'"><time class="note-date" datetime="'+esc(n.date)+'">'+esc(n.date)+'</time><span class="note-title">'+esc(n.title)+'</span><span class="note-topic">'+esc(topic?(lang==='en'?topic.en:topic.zh):'')+'</span><span class="note-arrow" aria-hidden="true">→</span></a>';}).join('');}
function hero(){
  const name=t('曹越然','Evren Cao');
  const alternate=t('Yueran (Evren) Cao','Yueran Cao · <span lang="zh-CN">曹越然</span>');
  return `<section class="ridge-intro" aria-labelledby="home-title" translate="no">
    <div class="ridge-words">
      <div class="intro-name"><h1 id="home-title">${name}</h1><p class="alternate-name">${alternate}</p></div>
      <div class="identity"><img decoding="async" width="56" height="56" alt="" fetchpriority="high" src="/assets/portfolio/avatar.jpg">
      <div><strong>Forward Deployed Engineer</strong><span>${t('金珵科技 · 上海闵行','Jincheng Technology · Minhang, Shanghai')}</span></div></div>
      <p class="ridge-bio">${esc(bio[lang].intro)}</p>
      <div class="intro-links"><a href="#experience">${t('工作经历','Experience')} <span aria-hidden="true">↗</span></a><a href="#skills">${t('技术图谱','Practice')} <span aria-hidden="true">↓</span></a><a href="#contact">${t('联系我','Get in touch')} <span aria-hidden="true">↗</span></a></div>
    </div>
    ${landscape(t)}
  </section>`;
}

function home(){
  return `<div class="container home-page">
    ${hero()}
    ${atlas(t)}
    <section class="home-section"><div class="section-heading"><h2>${t('精选研究','Featured research')}</h2><a class="text-link" href="#projects">${t('工程案例与探索方向','Field notes & future work')} →</a></div>${projectCard()}</section>
    <section class="home-section home-latest"><div class="section-heading"><h2>${t('最近笔记','Recent notes')}</h2><a class="text-link" href="#learning">${t('浏览笔记','Browse notes')} →</a></div><div id="latest-notes">${latestNotes()}</div></section>
  </div>`;
}

function projects(){
  const work=[
    [t('如果预测错了，怎样知道原因？','When a forecast misses, what went wrong?'),t('按当时可见的信息重建输入，回放误差最大的时间段。对照采样缺口、状态切换和模型输出，区分数据问题与预测偏差。','Rebuild inputs using only what was known at the time. Replay the largest misses and compare sampling gaps, state changes and predictions to separate data issues from model error.'),t(['对齐记录','重建窗口','回放预测','分析偏差'],['Align','Rebuild','Replay','Diagnose'])],
    [t('什么情况下，系统应该拒绝回答？','When should an application abstain?'),t('把检索与生成分开评估。记录命中的段落，逐条核对答案中的主张，再用缺失信息和相似问题测试系统能否承认依据不足。','Score retrieval and generation separately. Inspect retrieved passages, check individual claims and test near-miss questions where the available evidence cannot support an answer.'),t(['识别意图','查找依据','检查引用','回答或拒答'],['Route','Retrieve','Verify','Decide'])]
  ];
  return `<div class="container">${heading(t('研究与工程','Research & engineering'),t('一项公开研究，以及我在工程中反复验证的两个问题。','One published study and two questions I return to in engineering practice.'))}
    <div class="project-list">${projectCard()}</div>
    <section class="home-section field-notes" translate="no"><div class="section-heading"><h2>${t('工程方法','Field notes')}</h2><span class="folio-index">${t('匿名案例','Anonymized examples')}</span></div>
    ${work.map(([question,copy,steps],i)=>`<article><div><h3>${question}</h3><p>${copy}</p></div><ol>${steps.map((x,j)=>`<li><small>0${j+1}</small>${x}</li>`).join('')}</ol></article>`).join('')}</section>
    <section class="home-section lab-link" translate="no"><h2>${t('个人实验','Independent experiments')}</h2><p>${t('在独立的离线实验中比较微调方法、检索与拒答行为，并测试推理服务在并发压力下的响应和恢复。','In separate offline experiments I compare fine-tuning methods, evaluate retrieval and abstention, and test how inference services respond to load and recover.')}</p><a href="https://github.com/YueranCao2001/learning-record/tree/main/practice" target="_blank" rel="noopener noreferrer">${t('在 GitHub 查看实验记录','Explore experiments on GitHub')} ↗</a></section>
    ${proposals(t)}
    </div>`;
}

function experience(){
  return '<div class="container">'+heading(t('工作、研究与教学','Work, research & teaching'),t('我擅长和不同背景的人一起解决工程问题。和客户明确什么结果值得交付，和工程师找出系统可能失效的条件，也在课堂上用代码和实验讲清模型为什么会出错。','I work with clients to define what a useful system must do, with engineers to identify where it can fail, and with students to understand those failures through code and experiments.'))+fragments.experience+fragments.education+'</div>';
}
function heading(title,description){return '<div class="page-heading"><h1>'+esc(title)+'</h1><p class="lede">'+esc(description)+'</p></div>';}
function meta(){
  const titles={home:t('AI 与软件工程','AI & software engineering'),projects:t('研究与工程','Research & engineering'),experience:t('工作与经历','Experience'),learning:t('学习笔记','Learning notes'),contact:t('联系','Contact'),surgclip:t('SurgClip · 视觉与语言','SurgClip · Vision & language')};
  document.title=titles[current.view];
  $('meta[property="og:title"]').content=document.title;
}
function render({focus=false,scroll=0,animate=true}={}){
  const revision=++renderVersion;
  cleanup?.();cleanup=null;current=parseRoute();renderedURL=location.href;
  root.lang=lang==='en'?'en':'zh-CN';
  $('.skip-link').textContent=t('跳到主要内容','Skip to main content');
  chrome();main.className='';
  switch(current.view){
    case 'home':main.innerHTML=home();break;
    case 'projects':main.innerHTML=projects();break;
    case 'experience':main.innerHTML=experience();break;
    case 'contact':main.innerHTML='<div class="container">'+heading(t('联系我','Get in touch'),t('研究合作、工程机会与技术交流。','Research collaborations, engineering roles and technical discussions.'))+fragments.contact+'</div>';break;
    case 'surgclip':main.innerHTML='<div class="container project-page"><a class="back-link" href="#projects">← '+t('研究与工程','Research & engineering')+'</a>'+fragments.project+'</div>';break;
    case 'learning':main.innerHTML='<div class="container" id="notes-mount"></div>';break;
  }
  translate(main);meta();
  if(current.view==='learning'){
    cleanup=mountNotes({container:$('#notes-mount'),lang,path:current.path,onNavigate:navigate,onReady:()=>requestAnimationFrame(()=>{
      if(revision!==renderVersion)return;
      scrollTo({top:scroll||0,behavior:'instant'});updateProgress();
    })});
  }else if(current.view==='home'){
    mountAtlas($('#skills'));
    const unsubscribe=subscribeNotes(()=>{const list=$('#latest-notes');if(list)list.innerHTML=latestNotes();});
    const stop=mountLandscape($('.print'),t);
    cleanup=()=>{stop();unsubscribe?.();};
  }
  if(animate&&!reduce.matches){main.classList.remove('page-enter');void main.offsetWidth;main.classList.add('page-enter');}
  requestAnimationFrame(()=>{
    if(revision!==renderVersion)return;
    if(focus){
      const title=$('h1',main);
      if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    if(current.anchor){
      const anchor=document.getElementById(current.anchor);
      anchor?.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
    }else if(current.view!=='learning'){scrollTo({top:scroll||0,behavior:'instant'});}
    updateProgress();
  });
}
function showToast(message){clearTimeout(toastTimer);const el=$('#toast');el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>{el.hidden=true;},3000);}
async function copy(value){try{await navigator.clipboard.writeText(value);return true;}catch{return false;}}
function setMetric(button){const card=button.closest('.result-card'),top5=button.dataset.retrievalMetric==='top5',base=top5?83.96:17.77,adapted=top5?96.18:51.55,delta=top5?'12.22':'33.78';for(const b of card.querySelectorAll('[data-retrieval-metric]'))b.setAttribute('aria-pressed',String(b===button));$('.score',card).innerHTML='+'+delta+'<small>pp</small>';const rows=card.querySelectorAll('.bar-row');for(const [i,value] of [base,adapted].entries()){$('strong',rows[i]).textContent=value.toFixed(2)+'%';$('.fill',rows[i]).style.width=value+'%';}const label=(top5?'Top-5':'Top-1')+t(' 准确率提升 ',' accuracy increase: ')+delta+t(' 个百分点；全量评估包含训练数据。',' percentage points; full-index evaluation includes training data.');card.setAttribute('aria-label',label);$('.metric-feedback',card).textContent=label;}
document.addEventListener('click',async event=>{const language=event.target.closest('[data-language]');if(language){const next=language.dataset.language;if(next!==lang){const y=scrollY;lang=next;safeSet('portfolio-language',lang);history.replaceState({...history.state,portfolioScroll:y},'',routeURL(location.hash||'#'+current.view));render({scroll:y,animate:false});$('[data-language="'+lang+'"]')?.focus({preventScroll:true});}return;}if(event.target.closest('[data-theme-toggle]')){theme=root.dataset.theme==='dark'?'light':'dark';safeSet('portfolio-theme',theme);applyTheme();return;}const metric=event.target.closest('[data-retrieval-metric]');if(metric){setMetric(metric);return;}const copyButton=event.target.closest('.copy-email');if(copyButton){showToast(await copy(copyButton.dataset.email)?t('邮箱已复制','Email copied'):t('请选中邮箱手动复制','Please select the address to copy it'));return;}if(event.target.closest('.share-project')){showToast(await copy(location.origin+basePath('surgclip'))?t('项目链接已复制','Project link copied'):t('请复制浏览器中的网址','Please copy the address from your browser'));return;}const a=event.target.closest('a[href^="#"]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.closest('#notes-mount'))return;if(a.classList.contains('skip-link')){event.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:'start'});return;}event.preventDefault();navigate(a.getAttribute('href'));});
function updateProgress(){progressFrame=0;const visible=current?.view==='surgclip'||current?.view==='learning'&&current.path;const el=$('#reading-progress');el.hidden=!visible;if(visible){const total=document.documentElement.scrollHeight-innerHeight;el.style.transform='scaleX('+Math.max(0,Math.min(1,total>0?scrollY/total:0))+')';}}
addEventListener('scroll',()=>{if(!progressFrame)progressFrame=requestAnimationFrame(()=>{updateProgress();savePosition();})},{passive:true});addEventListener('resize',updateProgress,{passive:true});systemDark.addEventListener('change',()=>{if(theme==='system')applyTheme();});addEventListener('popstate',event=>render({focus:true,scroll:event.state?.portfolioScroll||0}));addEventListener('hashchange',()=>{if(location.href!==renderedURL)render({focus:true,scroll:0});});try{history.scrollRestoration='manual'}catch{}
applyTheme();render({animate:false});
