import {controlIcon} from '/assets/portfolio/control-icons.js?v=prism-99';
import {mountViews} from '/assets/portfolio/views.js?v=prism-110';
import {stories,gallery,mountGallery,checkLabels} from '/assets/portfolio/gallery.js?v=prism-108';
import {atlas,mountAtlas} from '/assets/portfolio/atlas.js?v=prism-110';
import { fragments, words, bio } from '/assets/portfolio/content.js?v=prism-113';

// Load the technical reader and case diagrams only when they are needed.
let archive, mountArchive, resultTrace, diagrams, mountDiagrams;
let mountNotes, getLatestNotes, projectIndex, topics, noteLabel, subscribeNotes;
async function loadNotes(){
  if(!mountNotes)({mountNotes,getLatestNotes,projectIndex,topics,noteLabel,subscribeNotes}=await import('/assets/portfolio/notes.js?v=prism-113'));
}
async function loadCases(){
  if(!archive)({archive,mountArchive,resultTrace}=await import('/assets/portfolio/archive.js?v=prism-110'));
}
async function loadDiagrams(){
  if(!diagrams)({diagrams,mountDiagrams}=await import('/assets/portfolio/diagrams.js?v=prism-113'));
}
// Start decoding the three original color marks before an experience navigation.
let markLoad;
function prepareMarks(){
  return markLoad??=Promise.all(['jincheng-technology','sjtu','aims-lab'].map(name=>{
    const img=new Image();
    img.src='/assets/portfolio/'+name+'.png';
    return img.decode().then(()=>img).catch(()=>null);
  }));
}
function modulesFor(view){
  if(view==='experience'){prepareMarks();return}
  if(view==='projects'&&(!archive||!diagrams||!mountNotes))return Promise.all([loadCases(),loadDiagrams(),loadNotes()]);
  if(view==='learning'&&(!archive||!mountNotes))return Promise.all([loadCases(),loadNotes()]);
}
// The header and gallery never depend on the reader, diagrams or logo decode.
function warmRoutes(){
  if(navigator.connection?.saveData)return;
  modulesFor('projects')?.catch(()=>{});
  // The logo tray is prepared on hover, focus or entry to Experience.
}
function preloadRoute(event){
  const link=event.target.closest?.('a[href^="#"]');
  if(link)modulesFor(parseRoute(link.hash).view)?.catch(()=>{});
}
document.addEventListener('pointerover',preloadRoute,{passive:true});
document.addEventListener('focusin',preloadRoute);
document.addEventListener('pointerdown',preloadRoute,{passive:true});

const root=document.documentElement,main=document.getElementById('main'),header=document.getElementById('site-header'),footer=document.getElementById('site-footer');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),systemDark=matchMedia('(prefers-color-scheme: dark)');
const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}},safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=new URLSearchParams(location.search).get('lang')||(location.pathname.startsWith('/en/')||location.pathname.includes('/surgclip/en/')?'en':safeGet('portfolio-language')||root.lang.slice(0,2));
if(!['zh','en'].includes(lang))lang='zh';
let theme=safeGet('portfolio-theme')||'system',cleanup=null,current=null,renderedURL='',renderVersion=0,toastTimer=0,progressFrame=0;
const $=(s,scope=document)=>scope.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(zh,en)=>lang==='en'?en:zh;
const icon=(name)=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+({
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>',
  office:'<path class="facade" d="M4 21V5l10-3v19ZM14 8l6 2v11h-6Z"/><path d="M2 21h20M4 21V5l10-3v19M14 8l6 2v11M7.5 8h.15m3.05-1h.15M7.5 11.5h.15m3.05-1h.15M7.5 15h.15m3.05-1h.15M17 12.5h.2m-.2 3.3h.2M8 21v-3h2v3"/>',
  campus:'<path class="facade" d="m2 8 10-5.5L22 8v1H2Z"/><path d="m2 8 10-5.5L22 8v1H2ZM5 11.5v6m4.7-6v6m4.6-6v6m4.7-6v6M4 18.5h16M2 21h20"/><circle cx="12" cy="6.4" r=".85" fill="currentColor" stroke="none"/>',
  pin:'<path class="facade" d="M19 9.25C19 13.5 12 20 12 20S5 13.5 5 9.25a7 7 0 0 1 14 0Z"/><path d="M19 9.25C19 13.5 12 20 12 20S5 13.5 5 9.25a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9.25" r="2.55"/><path opacity=".7" d="M6.5 17.7C.2 19.4 5 22 12 22s11.8-2.6 5.5-4.3"/>',
}[name]||'')+'</svg>';
const routes=[['home','首页','Home'],['projects','作品','Projects'],['experience','经历','Experience'],['learning','笔记','Notes'],['contact','联系','Contact']];
function translate(scope){
  if(lang!=='en')return;
  // Skip subtrees that are already rendered in the requested language.
  const walker=document.createTreeWalker(scope,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
    acceptNode(node){
      if(node.nodeType===Node.TEXT_NODE)return NodeFilter.FILTER_ACCEPT;
      if(node.matches('script,style,pre,[translate="no"]'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_SKIP;
    }
  });
  while(walker.nextNode()){
    const node=walker.currentNode,raw=node.nodeValue,key=raw.trim();
    if(key&&Object.prototype.hasOwnProperty.call(words,key))node.nodeValue=raw.replace(key,()=>words[key]);
  }
  const attrs=['aria-label','title','alt','placeholder'];
  for(const el of scope.querySelectorAll('[aria-label],[title],[alt],[placeholder]')){
    for(const attr of attrs){
      const value=el.getAttribute(attr);
      if(!value)continue;
      if(Object.prototype.hasOwnProperty.call(words,value))el.setAttribute(attr,words[value]);
      else if(attr==='aria-label'&&value.startsWith('复制邮箱：'))el.setAttribute(attr,'Copy email: '+value.slice(5));
    }
  }
}
function parseRoute(hash=location.hash){let raw='';try{raw=decodeURIComponent(hash.replace(/^#/,''))}catch{}const aliases={universe:'home',about:'home',top:'home',main:'home',work:'projects'};if(!raw){raw=document.body.dataset.initialView||'home';}if(['overview','method','results','evaluation-note','publication'].includes(raw))return{view:'surgclip',path:'',anchor:raw};if(raw.startsWith('showcase/')&&stories.some(s=>s[0]===raw.slice(9)))return{view:'home',path:raw.slice(9),anchor:'showcase'};if(raw==='skills')return{view:'home',path:'',anchor:'skills'};if(raw==='experience/timeline'||raw==='experience/practice'||raw==='experience/honors')return{view:'experience',path:'',anchor:raw.slice(11)};if(raw==='education')return{view:'experience',path:'',anchor:'education-section'};const slash=raw.indexOf('/'),first=slash<0?raw:raw.slice(0,slash),view=aliases[first]||first;if(raw==='experience/teaching')return {view:'experience',path:'',anchor:'teaching'};
if(raw==='projects/archive')return {view:'projects',path:'',anchor:'project-archive'};
if(raw==='projects/archive/software')return {view:'projects',path:'',anchor:'archive-software'};
if(raw==='projects/research')return {view:'projects',path:'',anchor:'public-research'};
if(raw==='projects/studies')return {view:'projects',path:'',anchor:'project-studies'};
if(raw==='projects/evaluation')return {view:'projects',path:'',anchor:'public-evaluation'};
if(raw==='projects/experiments')return {view:'projects',path:'',anchor:'public-experiments'};
if(view==='projects'&&slash>0){const [slug,section,step]=raw.slice(slash+1).split('/');if(stories.some(x=>x[0]===slug))return{view:'projects',path:slug,step:section==='flow'&&/^[1-4]$/.test(step)?Number(step)-1:undefined,anchor:section==='flow'?'project-studies':section==='check'&&checkLabels[slug]?'engineering-check':null};}return{view:['home','projects','experience','learning','contact','surgclip'].includes(view)?view:'home',path:view==='learning'&&slash>=0?raw.slice(slash+1):'',anchor:null};}
function basePath(view){return view==='surgclip'?'/projects/surgclip/'+(lang==='en'?'en/':''):(lang==='en'?'/en/':'/');}
function routeURL(hash){const r=parseRoute(hash);const params=new URLSearchParams(location.search);params.delete('lang');params.delete('release');const query=params.toString();return basePath(r.view)+(query?'?'+query:'')+hash;}
let saveTimer;
// Keep expanded sections and the selected result with their history entry.
function viewState(){
  const view=current?.view;
  if(view==='projects'||view==='experience'||view==='surgclip'||(view==='learning'&&current.path)){
    return {
      view,open:[...main.querySelectorAll('details')].map(d=>d.open),
      topFive:$('[data-retrieval-metric=top5]',main)?.getAttribute('aria-pressed')==='true',
      topic:$('.case-current',main)?.dataset.topic
    };
  }
  return null;
}
function restoreView(state){
  if(!state||current.view!==state.view)return;
  main.querySelectorAll('details').forEach((d,i)=>{if(i<state.open.length)d.open=state.open[i]});
  // Restored lists are already open. Measure them without their entrance offset.
  if(current.view==='experience'){
    for(const list of main.querySelectorAll('.fde-details[open] > ul')){
      for(const motion of list.getAnimations?.()||[]){
        if(motion.animationName==='page-in')motion.finish();
      }
    }
  }
  if(current.view==='surgclip'){
    const metric=$(state.topFive?'[data-retrieval-metric=top5]':'[data-retrieval-metric=top1]',main);
    if(metric&&metric.getAttribute('aria-pressed')!=='true')setMetric(metric);
  }
}
function savePosition(withView=false){
  clearTimeout(saveTimer);
  const previous=history.state,top=scrollY;
  const state={...previous,portfolioScroll:top};
  if(withView)state.portfolioView=viewState();
  if(previous?.portfolioScroll===top&&(!withView||
    JSON.stringify(previous.portfolioView??null)===JSON.stringify(state.portfolioView)))return;
  try{history.replaceState(state,'',location.href)}catch{}
}
main.addEventListener('toggle',event=>{
  if(event.target.matches('details')&&event.target.isConnected)savePosition(true);
},true);
function navigate(hash,{returnToList=false}={}){
  if(!hash.startsWith('#'))return;
  const destination=parseRoute(hash),scroll=returnToList?history.state?.listScroll||0:0;
  savePosition(true);
  if(location.hash!==hash||location.pathname!==basePath(destination.view)){
    const state={portfolioScroll:scroll};
    // Only the reader's Back link should resume the originating list.
    if(destination.view==='learning'&&destination.path&&current?.view==='learning'){
      state.listScroll=current.path?history.state?.listScroll||0:scrollY;
    }
    if(destination.view===current?.view&&destination.anchor)state.portfolioView=history.state?.portfolioView;
    history.pushState(state,'',routeURL(hash));
  }
  render({focus:true,scroll});
}
window.orbitNavigate=navigate;
function applyTheme(){root.dataset.theme=theme==='system'?(systemDark.matches?'dark':'light'):theme;$('meta[name="theme-color"]').content=root.dataset.theme==='dark'?'#101f23':'#f7f5ee';const button=$('[data-theme-toggle]');if(button){const dark=root.dataset.theme==='dark';button.innerHTML=icon(dark?'sun':'moon');button.setAttribute('aria-label',dark?t('切换为浅色外观','Switch to light appearance'):t('切换为深色外观','Switch to dark appearance'));button.title=button.getAttribute('aria-label');}}
let headerLang;
function chrome(){
  if(headerLang===lang){
    const hash='#'+(current.view==='surgclip'?'projects':current.view);
    for(const link of header.querySelectorAll('.primary-nav a')){
      if(link.hash===hash)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    return;
  }
  headerLang=lang;
  header.innerHTML='<div class="container header-inner"><a class="brand" href="#home"><svg class="evren-sign" viewBox="0 0 64 64" fill="#172840" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M40 3.4C25.9 5.2 19.2 20.9 28.3 31.7C35.5 40.1 48.5 40.2 55.6 30.9C53.9 36.2 50.7 40.2 46.1 43H18.3C6.7 34 6.4 17.1 18.8 7.9C25.4 3 32.3 1.8 40 3.4Z"/><path class="water-star" fill="#aa803f" d="M43.2 10L45.8 17.3L52.6 20L45.8 22.3L43.2 30L40.8 22.3L34.2 20L40.8 17.3Z"/><path d="M1 46.2H63Q51 49.7 32 49.7T1 46.2ZM12 52.7H51Q43 55.6 33 55.6T12 52.7ZM24 58.3H42Q34 62.1 24 58.3Z"/></svg><span class="wordmark">Evren</span></a><nav class="primary-nav" aria-label="'+t('主导航','Main navigation')+'">'+routes.map(([id,zh,en])=>'<a href="#'+id+'"'+((current.view==='surgclip'?'projects':current.view)===id?' aria-current="page"':'')+'>'+t(zh,en)+'</a>').join('')+'</nav><div class="header-controls"><div class="language-switch" role="group" aria-label="Language / 语言"><button type="button" data-language="zh" lang="zh-CN" aria-pressed="'+(lang==='zh')+'">中</button><button type="button" data-language="en" lang="en" aria-pressed="'+(lang==='en')+'">EN</button></div><button type="button" class="icon-button" data-theme-toggle></button></div></div>';footer.innerHTML='<div class="container footer-inner"><span>© '+new Date().getFullYear()+' Evren · '+t('项目与研究','Projects & research')+'</span><div class="footer-links"><a href="https://github.com/YueranCao2001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/yueran-cao-50bb88328/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:'+t('yuerancao2001@163.com','yuerancao2001@gmail.com')+'">'+t('邮件','Email')+' ↗</a></div></div>';applyTheme();}
function projectCard(){
  return `<a class="project-feature" href="#surgclip" translate="no"><div class="project-feature-copy">
    <p class="project-credit">CSCWD 2026 · ${t('第一作者','First author')}</p>
    <h3>SurgClip</h3>
    <p class="project-description">${t("同一件器械可能出现在相邻的手术阶段。SurgClip 根据单帧画面对七条阶段描述排序。我冻结 CLIP 主干，仅训练轻量适配器，逐帧比较适配前后正确描述的排名，并在量化前后分别测量适配器的文件大小和 CPU 单次调用耗时。","The same instrument can appear in adjacent surgical phases. SurgClip ranks seven phase descriptions per frame. I froze the CLIP backbone, trained a lightweight adapter and compared the correct phase’s rank before and after adaptation. I measured how quantization affected the adapter’s file size and CPU latency per call.")}</p>
    <span class="project-feature-footer">${t('方法与实验结果','Methods & results')} ${controlIcon('next',16)}</span>
  </div><figure class="comparison">
   <figcaption>${t('阶段文本检索','Phase retrieval')} · Top-1</figcaption>
   <div><span>CLIP</span><i style="--score:17.77%"></i><b>17.77%</b></div>
   <div><span>SurgClip</span><i style="--score:51.55%"></i><b>51.55%</b></div>
   <small>${t('在相同的 184,578 帧上比较，包含训练帧。','Comparison on all 184,578 frames, including training data.')}</small>
  </figure></a>`;
}
function latestNotes(){return getLatestNotes(3).map(n=>{const topic=topics.find(x=>x.id===n.topic);return '<a class="note-row" href="#learning/'+encodeURIComponent(n.path)+'"><time class="note-date" datetime="'+esc(n.date)+'">'+esc(n.date)+'</time><span class="note-title">'+esc(noteLabel(n,lang))+(lang==='en'?'<small class="language-badge">ZH</small>':'')+'</span><span class="note-topic">'+esc(topic?(lang==='en'?topic.en:topic.zh):'')+'</span><span class="note-arrow">'+controlIcon('next',14)+'</span></a>';}).join('');}
function labName(){
  return t(
    '<span class="org-part">上海交通大学</span><span class="org-part">人工智能与微结构实验室</span>',
    '<span class="org-part">Artificial Intelligence and</span> <span class="org-part">Micro Structure Laboratory <span class="lab-code">(AIMS-Lab),</span></span> <span class="school-name">Shanghai Jiao Tong University</span>'
  );
}
// Keep the square reserved if the portrait preload fails. Retry just once.
function recoverPortrait(photo){
  photo.addEventListener('error',()=>{
    const retry=new URL(photo.src);
    retry.searchParams.set('retry','1');
    const mark=$('link[rel="icon"]').href;
    photo.src=mark;
    setTimeout(()=>{
      if(!photo.isConnected)return;
      photo.addEventListener('error',()=>{photo.src=mark},{once:true});
      photo.src=retry.href;
    },800);
  },{once:true});
}
function hero(){
  const name=t('曹越然','Evren Cao');
  const alternate=t(
    'Yueran <span class="signature-script">Evren</span> Cao',
    '<span>Yueran Cao</span> <span class="signature-pair"><span class="signature-dot">·</span> <span lang="zh-CN">曹越然</span></span>'
  );
  return `<section class="folio-intro" aria-labelledby="home-title" translate="no">
    <div class="folio-words">
      <div class="intro-name">
        <div>
          <h1 id="home-title">${name}</h1>
          <p class="alternate-name" lang="en">${alternate}</p>
          <strong class="intro-role">${t('前沿部署工程师（FDE）','Forward Deployed Engineer')}</strong>
        </div>
        <img decoding="async" width="88" height="88" alt="" loading="eager" fetchpriority="high" src="/assets/portfolio/avatar.jpg">
      </div>
      <ul class="identity">
        <li>${icon('office')}<span>${t('金珵科技','Jincheng Technology')}</span></li>
        <li>${icon('campus')}<span>${labName()}</span></li>
        <li>${icon('pin')}<span>${t('上海 · 闵行','Minhang, Shanghai')}</span></li>
      </ul>
      <div class="intro-links"><a href="#projects">${t('代表作品','Projects')} <span aria-hidden="true">↗</span></a><a href="#experience">${t('工作经历','Experience')} <span aria-hidden="true">↗</span></a><a href="#contact">${t('联系我','Contact')} <span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="home-showcase">${gallery(t)}</div>
    <div class="folio-bio">${bio[lang].slice(0,3).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</div>
    <div class="folio-bio bio-continuation">${bio[lang].slice(3).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</div>
  </section>`;
}

function home(){
  return `<div class="container home-page">
    ${hero()}
    <section class="highlights" translate="no" aria-label="${t('工程项目','Selected engineering projects')}">
    <a href="#projects/workspace"><span>${t('平台开发','Platform engineering')}</span><strong>${t('大模型工作台','LLM workspace')}</strong><p>${t("从设计要求提取约束，试算并核对变更","Turn requests into constraints and test design changes")}</p></a>
    <a href="#projects/assembly"><span>${t('三维设计','CAD')}</span><strong>${t('参数化装配','Parametric assemblies')}</strong><p>${t("复核零件配合，按装配质量复算载荷","Check fit and recalculate loads from CAD mass")}</p></a>
    <a href="#projects/decisions"><span>${t('生产优化','Optimization')}</span><strong>${t('优化与仿真','Optimization & simulation')}</strong><p>${t("权衡质量风险与调节成本","Weigh quality risk against adjustment costs")}</p></a>
    <a href="#projects/integration"><span>${t('现场交付','Commissioning')}</span><strong>${t('车间中控与联调','Centralized control')}</strong><p>${t("验证回路响应与三单元联合验收逻辑","Test loop response and three-unit acceptance logic")}</p></a>
    </section>
    ${atlas(t)}
    <section class="home-section"><div class="section-heading"><h2>${t('精选研究','Featured research')}</h2><a class="text-link" href="#projects/experiments"><span>${t('大模型训练与评测','LLM training and evaluation')}</span> ${controlIcon('next',16)}</a></div>${projectCard()}</section>
    <section class="home-section home-latest"><div class="section-heading"><h2>${t('最近笔记','Recent notes')}</h2><a class="text-link" href="#learning">${t('浏览笔记','Browse notes')} ${controlIcon('next',16)}</a></div><div id="latest-notes"></div></section>
  </div>`;
}

function projects(){
  return `<div class="container work-catalog">
    <div class="page-heading"><h1>${t('工程与研究','Engineering & research')}</h1></div>
    <div class="featured-cases" role="group" aria-label="${t('代表作品','Selected work')}" translate="no">
      <button type="button" data-case="workspace"><strong>${t('大模型工作台','LLM workspace')}</strong><span>${t('从设计规范到三维模型','From specifications to geometry')}</span></button>
      <button type="button" data-case="assembly"><strong>${t('参数化装配','Parametric assemblies')}</strong><span>${t('尺寸公差与自重校核','Tolerances and self-weight')}</span></button>
      <button type="button" data-case="decisions"><strong>${t('生产优化与仿真','Process optimization')}</strong><span>${t('工艺约束下的方案比较','Comparison of feasible plans')}</span></button>
      <button type="button" data-case="integration"><strong>${t('车间中控与联调','Centralized control')}</strong><span>${t('故障隔离与联动验收','Fault isolation and acceptance tests')}</span></button>
    </div>
    <section class="case-viewer" translate="no">
      ${gallery(t,true,'<article class="case-current" aria-live="polite"><h2></h2><p></p><div class="case-jump"></div></article>')}
    </section>
    <div data-project-tail><span class="flow-source" hidden></span></div>
  </div>`;
}
function projectSections(){
  return `${diagrams(t,stories)}
    <nav class="catalog-jumps after-workflow" aria-label="${t('继续浏览作品','More work')}">
      ${[['research','研究论文','Publications'],['experiments','大模型训练与评测','LLM training and evaluation'],['archive','项目索引','Project index']].map(([path,cn,en])=>'<a href="#projects/'+path+'">'+t(cn,en)+'<span aria-hidden="true">↓</span></a>').join('')}
    </nav>
    <section class="home-section" id="public-research"><div class="section-heading"><h2>${t('研究论文','Publications')}</h2></div>${projectCard()}</section>
    <section id="public-evaluation" class="home-section evidence" translate="no">
      <div class="section-heading"><h2>${t('模型评估','Model evaluation')}</h2>
      <button class="fold-section" type="button" aria-expanded="true" aria-controls="model-comparisons"></button></div>
      <div class="reading-grid pair-grid" id="model-comparisons">
        ${resultTrace('legalbert-kd-ner',t,[t('法律文本命名实体识别的知识蒸馏','Knowledge distillation for legal named entity recognition'),t('在 6,640 万参数的同一学生模型上比较蒸馏方法。只学习教师输出时，测试集 F1 为 0.5122。两阶段训练加入中间层表征与标签监督后，F1 达到 0.6361。','With the same 66.4M-parameter student, distillation from teacher logits alone yielded a test F1 of 0.5122. Two-stage training with intermediate representations and labeled examples raised it to 0.6361.')])}
        ${resultTrace('Kaggle-EV-Purchase-Prediction',t,[t('电动汽车购买意向预测','Predicting electric vehicle purchase intent'),t('在合成数据中发现收入数位与标签之间的关联。通过分层五折验证，逐折计算训练集内的收入频率，并分别评估数位特征、频率编码和概率融合。公开榜 ROC-AUC 从 0.94111 升至 0.94439。这类规律可能来自数据生成过程，无法据此推断真实购买行为。','I found a signal in individual income digits in the synthetic data. I evaluated digit features, fold-local frequency encoding and probability blending separately using stratified five-fold validation. Public leaderboard ROC-AUC rose from 0.94111 to 0.94439. The pattern may reflect the data generator and does not establish a link to real purchasing behavior.')])}
      </div>
    </section>
    <section id="public-experiments" class="home-section lab-link" translate="no"><div class="section-heading"><h2>${t('大模型训练与评测','LLM training and evaluation')}</h2>
      <button class="fold-section" type="button" aria-expanded="true" aria-controls="llm-studies"></button></div>
      <div class="reading-grid" id="llm-studies">${studyLinks()}</div>
      <a href="#learning/practice%2FREADME.md">${t('浏览实验记录','Explore the experiments')} ↗</a></section>
    <section class="home-section public-code" translate="no">
      <div class="section-heading"><h2>${t('开源实现','Open-source implementations')}</h2></div>
      <div class="code-list">
        <a href="https://github.com/YueranCao2001/time-series-process-forecast-optimization" target="_blank" rel="noopener noreferrer"><strong>${t('多步预测与约束优化','Forecasting & optimization')} ↗</strong><span>${t('按完整试验划分数据，结合六步预测与约束搜索，比较可行调节策略。','Hold out entire trials and use six-step forecasts to compare strategies within operating limits.')}</span></a>
        <a href="https://github.com/YueranCao2001/TripWeaverAgent" target="_blank" rel="noopener noreferrer"><strong>TripWeaverAgent ↗</strong><span>${t('按时间与预算约束编排行程，独立校验方案，进程中断后从最近的检查点恢复。','Plan itineraries within time and budget constraints, validate them independently and resume interrupted workflows from a saved checkpoint.')}</span></a>
        <a href="https://github.com/YueranCao2001/JobPilotAgent" target="_blank" rel="noopener noreferrer"><strong>JobPilotAgent ↗</strong><span>${t('逐句追溯简历中的事实与指标，核验原始依据，按用户确认的版本导出。','Trace résumé claims and metrics to their sources, verify the evidence and export the approved revision.')}</span></a>
      </div>
    </section>
    ${archive(t)}`;
}
// Short findings from the published offline studies. New topics use their live descriptions.
const studyFindings={
  "industrial-data-analyst":[
    "一次停机跨越两周，停机时长按周分摊，事件总数只计一次。模型生成查询计划，受限系统按固定规则校验计划，再通过只读接口执行。第六轮验收使用 37 条新合成记录和同一组 40 道查询。基于周视图生成 SQL 的方案答对 25 道，受限系统答对 36 道。",
    "An outage spanning two weeks contributes time to both weekly reports but counts as one event overall. The system checks model-generated query plans against fixed rules and runs them through a read-only interface. In round six, I tested 40 questions on 37 new synthetic records. SQL generated against a weekly view answered 25 correctly. The constrained system answered 36."
  ],
  "chart-vlm": [
    "冻结 Qwen3-VL-2B-Instruct 的语言侧适配器，仅微调视觉特征合并模块的输出投影，共训练 196,608 个 LoRA 参数。固定答案格式后，两版模型在同一组 48 道题上分别答对 35 道和 44 道，提升全部来自未标数值的图表。在同一程序生成的另外 24 张新图上，加入像素校验后，两版模型均答对 24 题。",
    "I froze the language adapter and trained 196,608 LoRA parameters in the output projections of Qwen3-VL-2B-Instruct’s visual feature mergers. With the answer format fixed, the model answered 44 of 48 questions correctly, up from 35. All nine additional correct answers came from charts without printed values. On new charts from the same renderer, both models scored 24/24 with a pixel check."
  ],
  "intent-routing": [
    "用 4 位 QLoRA 微调 Qwen3-4B，在训练集中加入与已支持意图相似的域外请求。330 条域内请求的宏平均 F1 从 95.60% 升至 98.34%，误拒从 6 条降至 1 条。另测 200 条域外请求，误接从 2 条增至 4 条。",
    "I fine-tuned Qwen3-4B with 4-bit QLoRA, including unsupported requests that resembled valid intents. On 330 in-scope queries, macro F1 rose from 95.60% to 98.34% and false rejections fell from six to one. On 200 out-of-scope queries, false accepts rose from two to four."
  ],
  "sft-extraction": [
    "用 LoRA 对 Qwen3-0.6B 进行两轮监督微调，只对目标 JSON 和结束符计算损失。第二轮加入缺少字段或含干扰地点的通知。在同一批 64 条合成通知上，活动名称、时间和地点三项均正确的记录从 DPO 基线的 40 条增至 59 条。原文未提供的 28 个字段全部留空。",
    "I ran two rounds of supervised LoRA fine-tuning on Qwen3-0.6B, computing loss only on the target JSON and end token. In the second round, I added notices with missing information or misleading place names. On 64 synthetic notices, the model extracted the event name, time and location correctly in 59 cases, up from 40 for the DPO baseline. It left all 28 missing fields blank."
  ],
  "industrial-maintenance": [
    "从公开数据集中留出一台设备的 64 条工单，检验模型在未参与训练的设备上的表现。保持模型权重不变，清除缺少原文依据的部件名或告警码后，五个字段全部匹配的工单从 38 条增至 41 条。",
    "I evaluated 64 work orders from a public dataset, holding out one machine from training. With model weights fixed, removing unsupported part names and alarm codes increased the number of records that matched all five reference fields from 38 to 41."
  ],
  "rag-baseline": [
    "用多版本模拟售后政策搭建本地知识库，以 BM25 检索条款。固定模型和检索结果，对比直接作答与先提取证据、校验条款再作答两种流程。评审模型对 12 对同义问题的答案进行盲评，核查内容完整性和引文依据。直接作答通过 13/24，结构化流程通过 24/24。结果尚未经独立人工复核。",
    "I built a local knowledge base of simulated policy revisions and used BM25 for retrieval. Both workflows used the same model and passages. A model judge assessed completeness and citation support without knowing the method. Across 12 pairs of paraphrased questions, it accepted 13 of 24 direct answers and all 24 after evidence extraction and rule checks. The results still need independent human review."
  ],
  "local-inference": [
    "两组测试各完成 80 次请求，平均每秒提交 1.25 次。将均匀提交改为每 3.2 秒集中提交 4 次，客户端排队时间的第 90 百分位数从 7.24 毫秒升至 1,482.70 毫秒。另做过载测试，分别统计完成、超时和队列已满时拒绝的请求，跟踪突发流量结束后的积压消退时间。",
    "Two runs each completed 80 requests at an average of 1.25 per second. Submitting four requests every 3.2 seconds instead of spacing them evenly raised p90 wait time in the client queue from 7.24 ms to 1,482.70 ms. Separate overload tests tracked completions, timeouts, rejections when the queue filled and how quickly it drained after each burst."
  ]
};
function studyLinks(){
  // Lead with training results here while preserving the order of the learning map.
  const priority=new Map(['sft-extraction','intent-routing','chart-vlm'].map((id,i)=>[id,i]));
  const rank=p=>priority.get(p.id)??priority.size;
  return [...projectIndex()].sort((a,b)=>rank(a)-rank(b)).map((p,i)=>{
    const result=Object.hasOwn(studyFindings,p.id)?t(...studyFindings[p.id]):p.description?.[lang];
    const link='#learning/'+encodeURIComponent(p.page);
    const overview=p.overviewPage?'<a href="#learning/'+encodeURIComponent(p.overviewPage)+'">'+t('项目概览','Overview')+' ↗</a>':'';
    const links=overview+'<a href="'+link+'">'+t('实验记录','Study notes')+' ↗</a>'+ (p.id==='industrial-data-analyst'?'<a href="#learning/practice%2Findustrial-data-analyst%2Ftrials.md">'+t('六轮验收','Test results')+' ↗</a>':'');
    const chart=resultTrace(p.id,t,null,links);
    return `<article class="reading-entry" data-study-key="${esc(p.id)}"><a class="entry-lead" href="${link}"><h3><small>${String(i+1).padStart(2,'0')}</small>${esc(p[lang])}</h3>${result?'<p>'+esc(result)+'</p>':''}</a>${chart||'<div class="reading-controls">'+links+'</div>'}</article>`;
  }).join('');
}

function historyExtras(t){
 const pieces=[
  ['SurgClip · 第一作者','SurgClip · First author','CSCWD 2026','将手术阶段识别转化为图文检索任务。冻结 CLIP 主干，仅训练轻量适配器，按每帧画面与七条阶段描述的相似度排序。在全部 184,578 帧（含训练帧）上，Top-1 准确率从 17.77% 提升至 51.55%。INT8 量化使适配器文件缩小 74.7%，但在同一台 CPU 上，适配器的单次推理耗时反而增加。另行估算乘积量化后的向量存储开销。','Framed surgical phase recognition as a retrieval task, ranking seven descriptions per frame. With the CLIP backbone frozen, training a lightweight adapter raised Top-1 accuracy from 17.77% to 51.55% across 184,578 frames, including training frames. INT8 quantization shrank the adapter file by 74.7% but increased latency per adapter call on the same CPU. Also estimated storage requirements for product-quantized embeddings.','#surgclip'],
  ['大模型训练与评测','LLM training and evaluation',t('语言与视觉语言模型','Language and vision–language models'),'用 LoRA 与 QLoRA 微调语言和视觉语言模型，比较监督微调与偏好优化。评测覆盖文档抽取、意图路由、图表理解和检索问答。以请求分流为例，微调后已支持类别的识别更准确，但系统也更容易接收超出服务范围的请求。将两类错误分开统计，才能按业务允许的风险选择拒绝阈值。','Fine-tuned language and vision–language models with LoRA and QLoRA and compared supervised fine-tuning with preference optimization. Tests cover extraction, intent routing, chart reading and retrieval. In routing, the model identified supported intents more accurately but accepted more out-of-scope requests. Measuring both outcomes informs the choice of a rejection threshold.','#projects/experiments'],
  ['机器学习与模型效率','Machine learning and model efficiency',t('竞赛与模型实验','Competitions and benchmarks'),'在法律文本实体识别中，固定学生模型参数量为 6,640 万，比较两种蒸馏策略。仅蒸馏教师输出时，测试集 F1 为 0.5122。采用结合中间层表征和标签监督的两阶段蒸馏后，F1 达到 0.6361。另行评估剪枝与量化对准确率、模型体积和 CPU 延迟的影响。在电动汽车购买预测的分层五折验证中，仅用每折的训练数据计算频率特征，避免信息泄漏。集成模型的公开榜 ROC-AUC 达到 0.94439。','Compared distillation strategies for named entity recognition in legal texts using the same 66.4M-parameter student model. Two-stage training with intermediate representations and entity labels raised test F1 from 0.5122 for logits-only distillation to 0.6361. Separately benchmarked accuracy, model size and CPU latency after pruning and quantization. For EV purchase prediction, computed frequency features within each training fold to avoid data leakage during stratified five-fold cross-validation. The ensemble achieved a public leaderboard ROC-AUC of 0.94439.','#projects/evaluation'],
  ['软件系统与沉浸式交互','Software systems and immersive interaction',t('工程实践','Engineering projects'),'开发多线程 TCP 文件传输服务，以接收端的实际写入进度确定断点续传位置，传输完成后校验文件完整性。在两台 Linux 虚拟机间分别测试 500 MB 单文件与含 50 个文件的目录传输。用 OpenGL 实现场景层级、纹理映射与相机控制。在 Quest 2 上开发 Unity 原型，对照手柄输入、物体状态与头显反馈，排查抓取、合成和导航中的交互偏差。','Built a multithreaded TCP service that resumes from the offset recorded by the receiver and verifies file integrity after transfer. Tested a 500 MB file and a 50-file directory between two Linux VMs. Implemented scene hierarchies, texture mapping and independent camera controls in OpenGL. In a Unity prototype for Quest 2, traced controller input through object state and headset feedback to diagnose issues with grabbing, crafting and navigation.','#projects/archive/software']
 ];
 const awards=[
  ['Kaggle',t('两枚竞赛铜牌','Two competition bronze medals')],
  ['MCM/ICM 2021',t('美国大学生数学建模竞赛 · Meritorious Winner','Meritorious Winner')],
  ['MCM/ICM 2022',t('美国大学生数学建模竞赛 · Honorable Mention','Honorable Mention')],
  [t('西交利物浦大学','Xi’an Jiaotong-Liverpool University'),t('暑期本科优秀研究项目奖','Outstanding Undergraduate Summer Research Award')],
  [t('乔治城大学','Georgetown University'),t('两次优秀助教奖 · 自然语言处理与大语言模型','Two Outstanding Teaching Assistant Awards · NLP and LLMs')]
 ];
 return `<section class="section career-extra" id="practice" aria-labelledby="practice-title" translate="no">
  <div class="section-mark"><h2 id="practice-title">${t('论文与工程项目','Publications and engineering projects')}</h2></div>
  <div class="section-body">${pieces.map(([z,e,k,zh,en,href])=>`<a href="${href}"><span>${k}</span><h3>${t(z,e)}&nbsp;<i aria-hidden="true">↗</i></h3><p>${t(zh,en)}</p></a>`).join('')}</div></section>
  <section class="section career-extra" id="honors" aria-labelledby="honors-title" translate="no"><div class="section-mark"><h2 id="honors-title">${t('荣誉与竞赛','Honors and competitions')}</h2></div><dl class="section-body">${awards.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}</dl></section>`
}
function experience(){
  return `<div class="container history-page"><div class="page-heading"><h1>${t('个人经历','Experience')}</h1><nav class="catalog-jumps" aria-label="${t('经历章节','Experience sections')}"><a href="#projects">${t('工程项目','Engineering projects')} ↗</a><a href="#experience/timeline">${t('时间轴','Timeline')} ↓</a><a href="#experience/practice">${t('研究与荣誉','Research & honors')} ↓</a></nav></div>${fragments.experience}${historyExtras(t)}${fragments.education}</div>`;
}

function meta(){
  const titles={home:t('工业 AI 与工程软件','Industrial AI & engineering software'),projects:t('工程与研究','Engineering & research'),experience:t('个人经历','Experience'),learning:t('学习笔记','Learning notes'),contact:t('合作与工作机会','Collaboration & job opportunities'),surgclip:t('SurgClip · 手术阶段图文检索','SurgClip · Surgical phase retrieval')};
  document.title=titles[current.view];
  $('meta[property="og:title"]').content=document.title;
}
// These blocks have the same DOM order in both languages, including collapsed items.
const readingBlocks={
  experience:'.experience .item-top, .past .role-heading h3, .role-records > p, .research-role > p, .org-pair, .fde-details > summary, .fde-responsibilities > li, #timeline, .career-extra .section-body > *, .education-item',
  home:'.folio-bio p, .highlights > a, .net-drawing, .net-list > div, #branch-readout, .track-nav, .track-display, .home-section:not(.atlas)',
  surgclip:'.intro, .result-card, .project-meta, .section-body > p, .mini-grid > *, .method-list > *, .architecture, .table-scroll, .metric, .research-note, .insight, .publication',
  projects:'.case-current, .flow-plot, .flow-copy > *, .check-intro, .check-demo, #llm-studies > [data-study-key]'
};
function blockPosition(view,cutoff){
  const list=readingBlocks[view];
  if(!list)return null;
  const edge=visibleHeaderBottom();
  const rows=Array.from(main.querySelectorAll(list).entries());
  // Follow the visual order while retaining DOM indexes for the translated view.
  if(view==='projects')rows.sort(([,a],[,b])=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
  for(const [index,node] of rows){
    // The sticky rail stays in view while the reader moves through the right column.
    if(view==='experience'&&node.closest('.role-heading')&&matchMedia('(min-width:961px)').matches)continue;
    const box=node.getBoundingClientRect();
    // Mobile controls can sit above the title and wrap differently after translation.
    const threshold=node.id==='step-heading'?edge+1:cutoff;
    if(!box.height||box.bottom<=threshold||box.top>Math.min(cutoff+96,innerHeight))continue;
    // Retain the heading's gap, or the fraction read within a long paragraph.
    return {list,index,gap:Math.max(0,box.top-edge),fraction:Math.max(0,(edge-box.top)/box.height)};
  }
  return null;
}
// Preserve the visible block when the toolbar or surrounding copy changes height.
function readingPosition(){
  if(!scrollY)return null;
  const cutoff=visibleHeaderBottom()+36;
  if(current?.view==='learning'&&current.path){
    const article=$('.markdown-body',main);
    if(!article||article.getBoundingClientRect().top>cutoff)return null;
    for(const [i,block] of Array.from(article.children).entries()){
      const rect=block.getBoundingClientRect();
      if(rect.height&&rect.bottom>cutoff){
        return {selector:'.markdown-body > :nth-child('+(i+1)+')',top:rect.top};
      }
    }
  }
  const block=blockPosition(current?.view,cutoff);
  if(block)return block;
  if(current?.view!=='projects')return null;
  const visible=el=>{const b=el.getBoundingClientRect();return b.height&&b.bottom>cutoff&&b.top<innerHeight};
  const item=Array.from(main.querySelectorAll('.index-work')).find(el=>el.querySelector('[aria-expanded=true]')&&visible(el));
  const section=item||Array.from(main.querySelectorAll('.work-catalog > section[id]')).find(visible);
  if(!section||section.getBoundingClientRect().top>innerHeight*.55)return null;
  return {selector:item?'[data-repo="'+CSS.escape(item.dataset.repo)+'"]':'#'+section.id,top:section.getBoundingClientRect().top};
}
function positionView(revision,focus,scroll,restore,smooth=false,reference=null){
  if(!restore&&['public-experiments','public-evaluation'].includes(current.anchor)){
    document.getElementById(current.anchor)?.querySelector('.fold-section[aria-expanded="false"]')?.click();
  }
  if(current.anchor==='archive-software')document.getElementById('archive-software').open=true;
  requestAnimationFrame(()=>{
    if(revision!==renderVersion)return;
    if(focus){
      const anchor=current.anchor&&document.getElementById(current.anchor);
      const title=(anchor&&(anchor.id==='timeline'?anchor:anchor.querySelector('h2,h3,summary')||anchor))||$('h1',main);
      if(title){if(title.tagName!=='SUMMARY')title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    const target=current.view!=='learning'&&reference&&(reference.list
      ?main.querySelectorAll(reference.list)[reference.index]
      :main.querySelector(reference.selector));
    if(target&&target.getBoundingClientRect().height){
      const box=target.getBoundingClientRect();
      const top=reference.list?visibleHeaderBottom()+reference.gap-reference.fraction*box.height:reference.top;
      scrollBy({top:box.top-top,behavior:'instant'});
    }else if(current.anchor&&!restore&&(focus||!scroll)){
      const anchor=document.getElementById(current.anchor);
      anchor?.scrollIntoView({block:'start',behavior:smooth&&!reduce.matches?'smooth':'instant'});
    }else if(current.view!=='learning'||!current.path){scrollTo({top:scroll||0,behavior:'instant'});}
    updateProgress();
  });
}
// The initial list is already in the HTML, so skip the eager subscription callback.
function onNotesUpdate(fn){
  let mounted=false;
  const stop=subscribeNotes(()=>{if(mounted)fn()});
  mounted=true;
  return stop;
}
async function render({focus=false,scroll=0,animate=true,restore=false,reference=null}={}){
  clearTimeout(saveTimer);
  const revision=++renderVersion,next=parseRoute();
  const saved=restore?history.state?.portfolioView:null;
  const topic=next.path||(next.view==='projects'&&saved?.view==='projects'?saved.topic:'');
  const waiting=main.hasAttribute('aria-busy');
  main.removeAttribute('aria-busy');
  // A section link should not rebuild the viewer or reset a selected metric.
  const samePage=!waiting&&headerLang===lang&&current?.view===next.view&&(next.view!=='learning'||(!current.path&&!next.path))&&
    (!topic||(next.view==='projects'&&$('.case-current')?.dataset.topic===topic));
  if(samePage&&focus&&(next.step===undefined||restore)){
    current=next;renderedURL=location.href;
    if(!restore&&!next.anchor&&!next.path&&!reduce.matches){
      main.querySelector('.work-plate:not(.paused) .reform')?.click();
    }
    restoreView(saved);
    positionView(revision,focus,scroll,restore,true);
    return;
  }
  cleanup?.();cleanup=null;current=next;renderedURL=location.href;
  root.lang=lang==='en'?'en':'zh-CN';
  $('.skip-link').textContent=t('跳到主要内容','Skip to main content');
  chrome();
  const pending=modulesFor(next.view);
  main.className=animate&&!reduce.matches?'route-change':'';
  switch(current.view){
    case 'home':
      main.innerHTML=home();
      recoverPortrait($('.intro-name img',main));
      break;
    case 'projects':main.innerHTML=projects();break;
    case 'experience':main.innerHTML=experience();break;
    case 'contact':main.innerHTML='<div class="container">'+'<div class="page-heading"><h1>'+t('合作与工作机会','Collaboration & job opportunities')+'</h1></div>'+fragments.contact+'</div>';break;
    case 'surgclip':main.innerHTML='<div class="container project-page"><a class="back-link" href="#projects">'+controlIcon('previous',16)+t('工程与研究','Engineering & research')+'</a>'+fragments.project+'</div>';break;
    case 'learning':main.innerHTML='<div class="container" id="notes-mount"></div>';break;
  }
  translate(main);meta();
  let showStudy,selectedStudy,stopGallery;
  if(next.view==='projects'){
    for(const button of main.querySelectorAll('[data-case]')){
      button.onclick=()=>{
        const index=stories.findIndex(([slug])=>slug===button.dataset.case);
        if(index>=0)main.querySelector('[data-work="'+index+'"]').click();
      };
    }
    stopGallery=mountGallery($('.work-plate'),t,topic,true,(entry,index)=>{
      selectedStudy=[entry,index];
      showStudy?.(entry,index);
    },Boolean(restore||reference||next.anchor));
    cleanup=stopGallery;
  }
  if(pending){
    main.setAttribute('aria-busy','true');
    const slot=next.view==='projects'?$('[data-project-tail]'):$('#notes-mount');
    if(next.view==='learning')slot.innerHTML='<div class="page-heading"><h1>'+t('学习笔记','Learning notes')+'</h1></div>';
    const status=document.createElement('p');
    status.className='route-status';status.setAttribute('role','status');
    status.textContent=next.view==='projects'?t('正在载入图解…','Loading diagrams…'):t('正在载入笔记…','Loading notes…');
    slot.append(status);
    if(!restore&&!reference&&!scroll)scrollTo({top:0,behavior:'instant'});
    const offerReload=(message,label)=>{
      if(revision!==renderVersion)return;
      const retry=document.createElement('button');retry.type='button';retry.className='text-link';
      retry.textContent=label;retry.onclick=()=>location.reload();
      status.replaceChildren(message,' ',retry);
    };
    // A slow dynamic import can still resolve. Only an actual rejection is an error.
    const timer=setTimeout(()=>offerReload(
      t('加载较慢，完成后将自动显示。','Still loading. This section will appear automatically.'),
      t('重新加载','Reload')
    ),12000);
    try{
      await pending;
    }catch{
      if(revision!==renderVersion)return;
      main.removeAttribute('aria-busy');
      offerReload(t('暂时无法载入。','Unable to load this section.'),t('重试','Retry'));
      return;
    }finally{clearTimeout(timer)}
    if(revision!==renderVersion)return;
    main.removeAttribute('aria-busy');
    if(next.view==='learning')slot.replaceChildren();
    else if(!next.anchor&&!restore&&!reference){
      // Never pull the reader back to the top after a slow module arrives.
      scroll=scrollY;if(scroll>0||main.contains(document.activeElement))focus=false;
    }
  }
  if(current.view==='contact'&&lang==='en'){
    const preferred=main.querySelector('a[href$="@gmail.com"]')?.closest('li');
    if(preferred)preferred.parentElement.prepend(preferred);
  }
  if(current.view==='experience'){
    for(const tray of main.querySelectorAll('.org-marks')){
      const images=[...tray.querySelectorAll('img')];
      if(!images.every(img=>img.complete&&img.naturalWidth)){
        tray.classList.add('pending-marks');
        Promise.all(images.map(img=>img.decode())).then(()=>tray.classList.remove('pending-marks')).catch(()=>tray.classList.add('marks-unavailable'));
      }
    }
    main.querySelector('.experience-list>[data-field="teaching"]').id='teaching';
    const affiliation=$('.org-pair .org-line:last-child > span:last-child');
    const location=affiliation.lastElementChild.textContent.replace(/^·\s*/, '');
    affiliation.innerHTML=labName();
    const address=document.createElement('span');
    address.className='org-place shared-location';
    address.innerHTML=icon('pin')+esc(location);
    $('.experience.current .item-top').after(address);
    const addCloud=(parent,key,full=false)=>{
      const fig=document.createElement('figure');
      fig.className='career-cloud'+(full?' lead-cloud':'');
      fig.dataset.figure=key;
      fig.innerHTML='<div class="cloud-surface" aria-hidden="true"></div><div class="cloud-bar">'+
        '<button type="button" aria-label="'+t('重播粒子动画','Replay animation')+'">'+controlIcon('replay',17)+'</button></div>';
      parent.append(fig);
      return fig;
    };
    addCloud($('.current .role-heading',main),'aisle',true);
    for(const item of main.querySelectorAll('.current li[data-check]')){
      const id=item.dataset.check;
      const link=document.createElement('a');
      link.className='check-link';
      link.href='#projects/'+id+'/check';
      link.innerHTML=t(...checkLabels[id])+controlIcon('next',16);
      item.append(link);
    }
    const modes=['survey','generation','retrieval','decisions','graphics','fleet'];
    main.querySelectorAll('.current .fde-details').forEach((detail,i)=>{
      const fig=addCloud(detail,modes[i]);
      detail.querySelector('summary').after(fig);
    });
    for(const node of main.querySelectorAll('.experience.past'))addCloud(node.querySelector('.role-heading'),node.dataset.field);
    for(const key of ['practice','honors','education'])addCloud($('#'+key+(key==='education'?'-section':'')+' .section-mark',main),key);
  }
  if(current.view==='projects'){
    const tail=$('[data-project-tail]');
    const links=Array.from(tail.querySelector('.flow-source').children);
    tail.insertAdjacentHTML('beforebegin',projectSections());
    tail.remove();
    $('.flow-source').append(...links);
    showStudy=mountDiagrams($('#project-studies'),t,stories);
    showStudy(...selectedStudy,!restore&&next.step!==undefined?next:null);
    const archiveView=mountArchive($('.work-catalog'),t);
    let renderedStudies=studyLinks();
    const unsubscribe=onNotesUpdate(()=>{
      const holder=$('#llm-studies');
      if(!holder)return;
      const html=studyLinks();
      if(html===renderedStudies)return;
      const nextGrid=document.createElement('template');
      nextGrid.innerHTML=renderedStudies=html;
      archiveView.reconcile(holder,nextGrid.content);
    });
    cleanup=()=>{stopGallery();showStudy.destroy();archiveView.destroy();unsubscribe()};
  }
  if(current.view==='learning'){
    // A late image or response must not undo a reader's own scroll or chapter choice.
    const pendingJump=new AbortController();
    if(current.path){
      const cancel=()=>pendingJump.abort();
      const passive={passive:true,signal:pendingJump.signal};
      window.addEventListener('wheel',cancel,passive);
      window.addEventListener('touchmove',cancel,passive);
      main.addEventListener('click',cancel,{...passive,capture:true});
      window.addEventListener('keydown',e=>{
        if(['ArrowUp','ArrowDown','Home','End','PageUp','PageDown',' '].includes(e.key))cancel();
      },passive);
    }
    const unmountNotes=mountNotes({resultTrace,mountArchive,container:$('#notes-mount'),lang,path:current.path,readingBlock:reference?.selector,onNavigate:navigate,onReady:target=>requestAnimationFrame(()=>{
      if(revision!==renderVersion)return;
      if(pendingJump.signal.aborted){updateProgress();return}
      pendingJump.abort();
      const block=reference&&main.querySelector(reference.selector);
      if(block)scrollBy({top:block.getBoundingClientRect().top-reference.top,behavior:'instant'});
      else if(target&&!restore){if(focus){target.tabIndex=-1;target.focus({preventScroll:true})}target.scrollIntoView({block:'start',behavior:'instant'})}
      else scrollTo({top:scroll||0,behavior:'instant'});
      updateProgress();
    })});
    cleanup=()=>{pendingJump.abort();unmountNotes()};
  }else if(current.view==='home'){
    const stopStack=mountAtlas($('#skills'),t);
    const holder=$('#latest-notes');
    let unsubscribe;
    const nearNotes=new IntersectionObserver(async entries=>{
      if(!entries[entries.length-1].isIntersecting)return;
      nearNotes.disconnect();
      try{
        await loadNotes();
        if(!holder.isConnected)return;
        unsubscribe=subscribeNotes(()=>{holder.innerHTML=latestNotes()});
      }catch{
        if(holder.isConnected)holder.textContent=t('笔记暂时无法加载。','The notes could not be loaded.');
      }
    },{rootMargin:'600px'});
    nearNotes.observe(holder);
    const stop=mountGallery($('.work-plate'),t,current.path,false,null,Boolean(restore||reference));
    cleanup=()=>{nearNotes.disconnect();stop();stopStack?.();unsubscribe?.();};
  }
  if(current.view==='experience'){
    const root=main.querySelector('.history-page');
    let close;
    import('/assets/portfolio/career.js?v=prism-100').then(({mountCareer})=>{
      if(root.isConnected)close=mountCareer(root,t);
    }).catch(()=>root.classList.add('no-scenes'));
    cleanup=()=>close?.();
  }
  const stopViews=mountViews(main,current.view,t),stopPage=cleanup;
  cleanup=()=>{stopViews();stopPage?.()};
  restoreView(saved);
  positionView(revision,focus,scroll,restore,false,reference);
}
function showToast(message){clearTimeout(toastTimer);const el=$('#toast');el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>{el.hidden=true;},3000);}
async function copy(value){try{await navigator.clipboard.writeText(value);return true;}catch{return false;}}
function setMetric(button){const card=button.closest('.result-card'),top5=button.dataset.retrievalMetric==='top5',base=top5?83.96:17.77,adapted=top5?96.18:51.55,delta=top5?'12.22':'33.78';for(const b of card.querySelectorAll('[data-retrieval-metric]'))b.setAttribute('aria-pressed',String(b===button));$('.score',card).innerHTML='+'+delta+'<small>pp</small>';const rows=card.querySelectorAll('.bar-row');for(const [i,value] of [base,adapted].entries()){$('strong',rows[i]).textContent=value.toFixed(2)+'%';$('.fill',rows[i]).style.width=value+'%';}const label=(top5?'Top-5':'Top-1')+t(' 准确率提升 ',' accuracy rose by ')+delta+t(' 个百分点。全量评估包含训练数据。',' percentage points. The full index includes training data.');card.setAttribute('aria-label',label);$('.metric-feedback',card).textContent=label;}
document.addEventListener('click',async event=>{const language=event.target.closest('[data-language]');if(language){const next=language.dataset.language;if(next!==lang){const y=scrollY,reference=readingPosition();
  const requested=renderVersion+1;
  savePosition(true);
  lang=next;safeSet('portfolio-language',lang);
  history.replaceState(history.state,'',routeURL(location.hash||'#'+current.view));
  await render({scroll:y,animate:false,reference,restore:true});
  if(requested!==renderVersion)return;
  $('[data-language="'+lang+'"]')?.focus({preventScroll:true});}return;}if(event.target.closest('[data-theme-toggle]')){theme=root.dataset.theme==='dark'?'light':'dark';safeSet('portfolio-theme',theme);applyTheme();return;}const metric=event.target.closest('[data-retrieval-metric]');if(metric){setMetric(metric);savePosition(true);return;}if(event.target.closest('.copy-bib')){
    const code=main.querySelector('#publication pre');
    if(await copy(code.textContent))showToast(t('已复制 BibTeX 引用','BibTeX citation copied'));
    else{
      const range=document.createRange();range.selectNodeContents(code);
      const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      showToast(t('已选中引用，请手动复制','Citation selected. Copy it using your device controls.'));
    }
    return;
  }
  const copyButton=event.target.closest('.copy-email');if(copyButton){showToast(await copy(copyButton.dataset.email)?t('邮箱已复制','Email copied'):t('请选中邮箱手动复制','Please select the address to copy it'));return;}if(event.target.closest('.share-project')){showToast(await copy(location.origin+basePath('surgclip'))?t('项目链接已复制','Project link copied'):t('请复制浏览器中的网址','Please copy the address from your browser'));return;}const a=event.target.closest('a[href^="#"]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.closest('#notes-mount'))return;if(a.classList.contains('skip-link')){event.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:'start'});return;}event.preventDefault();navigate(a.getAttribute('href'));});
function updateProgress(){progressFrame=0;const visible=current?.view==='surgclip'||current?.view==='learning'&&current.path;const el=$('#reading-progress');el.hidden=!visible;if(visible){const total=document.documentElement.scrollHeight-innerHeight;el.style.transform='scaleX('+Math.max(0,Math.min(1,total>0?scrollY/total:0))+')';}}
addEventListener('scroll',()=>{if(!progressFrame)progressFrame=requestAnimationFrame(()=>{updateProgress();clearTimeout(saveTimer);saveTimer=setTimeout(savePosition,120);})},{passive:true});addEventListener('resize',updateProgress,{passive:true});systemDark.addEventListener('change',()=>{if(theme==='system')applyTheme();});
addEventListener('popstate',event=>{
  // Back and Forward keep the selected language, including on a later reload.
  const path=basePath(parseRoute().view);
  if(location.pathname!==path){
    history.replaceState(history.state,'',routeURL(location.hash));
  }
  const saved=event.state?.portfolioScroll;
  render({focus:true,scroll:saved||0,restore:Number.isFinite(saved)});
});
addEventListener('hashchange',()=>{if(location.href!==renderedURL)render({focus:true,scroll:0});});try{history.scrollRestoration='manual'}catch{}
applyTheme();render({animate:false});
function afterFirstPaint(){
  if('requestIdleCallback' in window)requestIdleCallback(warmRoutes,{timeout:1600});
  else setTimeout(warmRoutes,450);
}
if(document.readyState==='complete')afterFirstPaint();
else window.addEventListener('load',afterFirstPaint,{once:true});

function visibleHeaderBottom(){return Math.max(0,header.getBoundingClientRect().bottom)}
// Keep a reading landmark across column changes. Never fight height-only
// changes (browser chrome, keyboards), navigation or the next user gesture.
function followReadingOnResize(){
  let width=innerWidth, mark=null, timer, frame;
  const blocks='.net-drawing,.net-list>div,#branch-readout,.artboard,.flow-plot,.flow-copy p,.career-chart,.trace-plate,.index-work,.role-heading,.fde-responsibilities>li,.markdown-body>*,.contact-orbit,.topic-section>*,.track-display,.track-nav,.work-control,.intro-links,.table-scroll';
  // On short landscape screens the header scrolls off the top.
  function remember(){
    if(innerWidth!==width)return;
    mark=null;
    if(scrollY<48)return;
    const edge=visibleHeaderBottom();
    const y=edge+(innerHeight-edge)*.36;
    for(const x of [.5,.7,.3]){
      const el=document.elementFromPoint(innerWidth*x,y);
      if(!el||!main.contains(el))continue;
      // Inline artwork becomes a shared side view on wide screens. Anchor to its chapter.
      const target=el.closest('.fde-details>.career-cloud')?.closest('details')||el.closest(blocks)||el.closest('p,summary,li,h2,h3,figure,article');
      if(!target||!main.contains(target)||getComputedStyle(target).position==='sticky')continue;
      const r=target.getBoundingClientRect();
      if(r.height>0 && r.top<=y && r.bottom>=y){
        mark={target,part:(y-r.top)/r.height,url:location.href};
        return;
      }
    }
  }
  function settle(){
    clearTimeout(timer);
    timer=setTimeout(remember,120);
  }
  function cancel(){
    cancelAnimationFrame(frame);
    mark=null;
    settle();
  }
  function resize(){
    if(innerWidth===width)return;
    width=innerWidth;
    cancelAnimationFrame(frame);
    settle();
    if(!mark)return;
    frame=requestAnimationFrame(()=>{
      if(!mark||mark.url!==location.href||!mark.target.isConnected)return;
      const box=mark.target.getBoundingClientRect(),edge=visibleHeaderBottom();
      const delta=box.top+box.height*mark.part-edge-(innerHeight-edge)*.36;
      if(box.height && Math.abs(delta)>1)scrollTo({top:scrollY+delta,behavior:'instant'});
    });
  }
  addEventListener('resize',resize,{passive:true});
  addEventListener('scroll',settle,{passive:true});
  for(const event of ['pointerdown','wheel','keydown','popstate','hashchange']){
    addEventListener(event,cancel,{passive:true});
  }
}
followReadingOnResize();
