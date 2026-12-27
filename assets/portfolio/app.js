import {mountViews} from '/assets/portfolio/views.js?v=prism-34';
import {stories,gallery,mountGallery} from '/assets/portfolio/gallery.js?v=prism-40';
import {atlas,mountAtlas} from '/assets/portfolio/atlas.js?v=prism-36';
import { fragments, words, bio } from '/assets/portfolio/content.js?v=prism-36';

// Load the technical reader and case diagrams only when they are needed.
let archive, mountArchive, resultTrace, diagrams, mountDiagrams;
let mountNotes, getLatestNotes, projectIndex, topics, noteLabel, subscribeNotes;
async function loadNotes(){
  if(!mountNotes)({mountNotes,getLatestNotes,projectIndex,topics,noteLabel,subscribeNotes}=await import('/assets/portfolio/notes.js?v=prism-37'));
}
async function loadCases(){
  if(!archive)({archive,mountArchive,resultTrace}=await import('/assets/portfolio/archive.js?v=prism-39'));
}
async function loadDiagrams(){
  if(!diagrams)({diagrams,mountDiagrams}=await import('/assets/portfolio/diagrams.js?v=prism-40'));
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
  if('requestIdleCallback' in window)requestIdleCallback(prepareMarks,{timeout:1700});
  else setTimeout(prepareMarks,600);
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
  work:'<rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12a27 27 0 0 0 20 0M12 13v2"/>',
  university:'<path d="M2 8 12 3l10 5v1H2ZM5 12v5m5-5v5m4-5v5m5-5v5M3 20h18"/>',
  location:'<path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>'
}[name]||'')+'</svg>';
const routes=[['home','首页','Home'],['projects','作品','Projects'],['experience','经历','Experience'],['learning','笔记','Notes'],['contact','联系','Contact']];
function translate(scope){if(lang!=='en')return;const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(const node of nodes){if(node.parentElement?.closest('script,style,pre,[translate="no"]'))continue;const raw=node.nodeValue,key=raw.trim();if(words[key])node.nodeValue=raw.replace(key,words[key]);}for(const el of scope.querySelectorAll('*'))for(const attr of ['aria-label','title','alt','placeholder']){const value=el.getAttribute(attr);if(words[value])el.setAttribute(attr,words[value]);else if(attr==='aria-label'&&value?.startsWith('复制邮箱：'))el.setAttribute(attr,'Copy email: '+value.slice(5));}}
function parseRoute(hash=location.hash){let raw='';try{raw=decodeURIComponent(hash.replace(/^#/,''))}catch{}const aliases={universe:'home',about:'home',top:'home',main:'home',work:'projects'};if(!raw){raw=document.body.dataset.initialView||'home';}if(['overview','method','results','evaluation-note','publication'].includes(raw))return{view:'surgclip',path:'',anchor:raw};if(raw.startsWith('showcase/')&&stories.some(s=>s[0]===raw.slice(9)))return{view:'home',path:raw.slice(9),anchor:'showcase'};if(raw==='skills')return{view:'home',path:'',anchor:'skills'};if(raw==='experience/timeline'||raw==='experience/practice'||raw==='experience/honors')return{view:'experience',path:'',anchor:raw.slice(11)};if(raw==='education')return{view:'experience',path:'',anchor:'education-section'};const slash=raw.indexOf('/'),first=slash<0?raw:raw.slice(0,slash),view=aliases[first]||first;if(raw==='experience/teaching')return {view:'experience',path:'',anchor:'teaching'};
if(raw==='projects/archive')return {view:'projects',path:'',anchor:'project-archive'};
if(raw==='projects/archive/software')return {view:'projects',path:'',anchor:'archive-software'};
if(raw==='projects/research')return {view:'projects',path:'',anchor:'public-research'};
if(raw==='projects/studies')return {view:'projects',path:'',anchor:'project-studies'};
if(raw==='projects/evaluation')return {view:'projects',path:'',anchor:'public-evaluation'};
if(raw==='projects/experiments')return {view:'projects',path:'',anchor:'public-experiments'};
if(view==='projects'&&slash>0){const [slug,section,step]=raw.slice(slash+1).split('/');if(stories.some(x=>x[0]===slug))return{view:'projects',path:slug,step:section==='flow'&&/^[1-4]$/.test(step)?Number(step)-1:undefined,anchor:section==='flow'?'project-studies':null};}return{view:['home','projects','experience','learning','contact','surgclip'].includes(view)?view:'home',path:view==='learning'&&slash>=0?raw.slice(slash+1):'',anchor:null};}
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
  header.innerHTML='<div class="container header-inner"><a class="brand" href="#home"><svg class="evren-sign" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" aria-hidden="true"> <path class="sign-spine" d="M4 11 13 5 9 30 1 35Z" fill="currentColor"/> <path class="sign-top" d="M4 11 13 5H33L26 11Z" fill="var(--sea)"/> <path class="sign-middle" d="m3 23 8-6h15l-7 6Z" fill="var(--accent)"/> <path class="sign-base" d="m1 35 8-6h22l-8 6Z" fill="currentColor"/> <g fill="var(--sea)">  <circle cx="30" cy="15.4" r="1.85"/><circle cx="34.5" cy="11.4" r="1.4"/>  <circle cx="38" cy="7.2" r=".95"/><circle cx="26.7" cy="20.5" r="1.3"/>  <circle cx="33.2" cy="21" r="1"/><circle cx="37.8" cy="16" r=".7"/> </g></svg><span class="wordmark">Evren</span></a><nav class="primary-nav" aria-label="'+t('主导航','Main navigation')+'">'+routes.map(([id,zh,en])=>'<a href="#'+id+'"'+((current.view==='surgclip'?'projects':current.view)===id?' aria-current="page"':'')+'>'+t(zh,en)+'</a>').join('')+'</nav><div class="header-controls"><div class="language-switch" role="group" aria-label="Language / 语言"><button type="button" data-language="zh" lang="zh-CN" aria-pressed="'+(lang==='zh')+'">中</button><button type="button" data-language="en" lang="en" aria-pressed="'+(lang==='en')+'">EN</button></div><button type="button" class="icon-button" data-theme-toggle></button></div></div>';footer.innerHTML='<div class="container footer-inner"><span>© '+new Date().getFullYear()+' Evren · '+t('项目与研究','Projects & research')+'</span><div class="footer-links"><a href="https://github.com/YueranCao2001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/yueran-cao-50bb88328/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:'+t('yuerancao2001@163.com','yuerancao2001@gmail.com')+'">'+t('邮件','Email')+' ↗</a></div></div>';applyTheme();}
function projectCard(){
  return `<a class="project-feature" href="#surgclip" translate="no"><div class="project-feature-copy">
    <p class="project-credit">CSCWD 2026 · ${t('第一作者','First author')}</p>
    <h3>SurgClip</h3>
    <p class="project-description">${t("同一件器械可能出现在相邻的手术阶段。SurgClip 将阶段识别转化为图文检索，按单帧画面与七条阶段描述的相似度排序。作为论文第一作者，我训练了轻量级 CLIP 适配器，分别评估检索准确率、压缩效果与推理延迟。","The same instrument may appear in adjacent surgical phases. SurgClip ranks seven phase descriptions against a single frame. As first author, I trained a lightweight CLIP adapter and measured retrieval accuracy, compression and inference latency.")}</p>
    <span class="project-feature-footer">${t('方法与实验结果','Methods & results')} <span aria-hidden="true">→</span></span>
  </div><figure class="comparison">
   <figcaption>${t('阶段文本检索','Phase retrieval')} · Top-1</figcaption>
   <div><span>CLIP</span><i style="--score:17.77%"></i><b>17.77%</b></div>
   <div><span>SurgClip</span><i style="--score:51.55%"></i><b>51.55%</b></div>
   <small>${t('在相同的 184,578 帧上比较，包含训练帧。','Comparison on all 184,578 frames, including training data.')}</small>
  </figure></a>`;
}
function latestNotes(){return getLatestNotes(3).map(n=>{const topic=topics.find(x=>x.id===n.topic);return '<a class="note-row" href="#learning/'+encodeURIComponent(n.path)+'"><time class="note-date" datetime="'+esc(n.date)+'">'+esc(n.date)+'</time><span class="note-title">'+esc(noteLabel(n,lang))+(lang==='en'?'<small class="language-badge">ZH</small>':'')+'</span><span class="note-topic">'+esc(topic?(lang==='en'?topic.en:topic.zh):'')+'</span><span class="note-arrow" aria-hidden="true">→</span></a>';}).join('');}
function labName(){
  return t(
    '<span class="org-part">上海交通大学</span><span class="org-part">人工智能与微结构实验室</span>',
    '<span class="org-part">Artificial Intelligence and</span> <span class="org-part">Micro Structure Laboratory <span class="lab-code">(AIMS-Lab),</span></span> <span class="school-name">Shanghai Jiao Tong University</span>'
  );
}
function hero(){
  const name=t('曹越然','Evren Cao');
  const alternate=t('Yueran (Evren) Cao','Yueran Cao · <span lang="zh-CN">曹越然</span>');
  return `<section class="folio-intro" aria-labelledby="home-title" translate="no">
    <div class="folio-words">
      <div class="intro-name">
        <div>
          <h1 id="home-title">${name}</h1>
          <p class="alternate-name">${alternate}</p>
          <strong class="intro-role" lang="en">Forward Deployed Engineer</strong>
        </div>
        <img decoding="async" width="88" height="88" alt="" loading="eager" fetchpriority="high" src="/assets/portfolio/avatar.jpg">
      </div>
      <ul class="identity">
        <li>${icon('work')}<span>${t('金珵科技','Jincheng Technology')}</span></li>
        <li>${icon('university')}<span>${labName()}</span></li>
        <li>${icon('location')}<span>${t('上海闵行','Minhang, Shanghai')}</span></li>
      </ul>
      <div class="intro-links"><a href="#projects">${t('代表作品','Projects')} <span aria-hidden="true">↗</span></a><a href="#experience">${t('工作经历','Experience')} <span aria-hidden="true">↗</span></a><a href="#contact">${t('联系我','Contact')} <span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="home-showcase">${gallery(t)}</div>
    <div class="folio-bio">${bio[lang].slice(0,2).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</div>
    <div class="folio-bio bio-continuation">${bio[lang].slice(2).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</div>
  </section>`;
}

function home(){
  return `<div class="container home-page">
    ${hero()}
    <section class="highlights" translate="no" aria-label="${t('工程项目','Selected engineering projects')}">
    <a href="#projects/workspace"><span>${t('平台开发','Platform engineering')}</span><strong>${t('大模型工作台','LLM workspace')}</strong><p>${t("在同一会话中完成检索、计算和建模","Connect retrieval, calculations and 3D modeling")}</p></a>
    <a href="#projects/assembly"><span>${t('三维设计','CAD')}</span><strong>${t('参数化装配','Parametric assemblies')}</strong><p>${t("追踪尺寸变更对零件配合的影响","Trace how a dimension change affects fit")}</p></a>
    <a href="#projects/decisions"><span>${t('生产优化','Optimization')}</span><strong>${t('预测与仿真','Forecasting & simulation')}</strong><p>${t("权衡质量风险与调节成本","Weigh quality risk against adjustment costs")}</p></a>
    <a href="#projects/integration"><span>${t('现场交付','Commissioning')}</span><strong>${t('监控与联调','Monitoring & integration')}</strong><p>${t("对齐控制指令、设备应答与现场读数","Align commands, device replies and sensor data")}</p></a>
    </section>
    ${atlas(t)}
    <section class="home-section"><div class="section-heading"><h2>${t('精选研究','Featured research')}</h2><a class="text-link" href="#projects/experiments"><span>${t('大模型实验','LLM studies')}</span> →</a></div>${projectCard()}</section>
    <section class="home-section home-latest"><div class="section-heading"><h2>${t('最近笔记','Recent notes')}</h2><a class="text-link" href="#learning">${t('浏览笔记','Browse notes')} →</a></div><div id="latest-notes"></div></section>
  </div>`;
}

function projects(){
  return `<div class="container work-catalog">
    <div class="page-heading"><h1>${t('工程与研究','Engineering & research')}</h1></div>
    <div class="featured-cases" role="group" aria-label="${t('代表作品','Selected work')}" translate="no">
      <button type="button" data-case="workspace"><strong>${t('大模型工作台','LLM workspace')}</strong><span>${t('规范、计算与三维模型','Specifications to 3D models')}</span></button>
      <button type="button" data-case="assembly"><strong>${t('参数化装配','Parametric assemblies')}</strong><span>${t('尺寸变更与装配间隙','Check the fit after a design change')}</span></button>
      <button type="button" data-case="decisions"><strong>${t('预测与生产优化','Process optimization')}</strong><span>${t('工艺约束下的方案比较','Compare feasible plans')}</span></button>
      <button type="button" data-case="integration"><strong>${t('监控与现场联调','Commissioning')}</strong><span>${t('设备应答与实际响应','Trace commands and feedback')}</span></button>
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
      ${[['research','公开研究','Research'],['experiments','独立实验','Experiments'],['archive','项目索引','Project index']].map(([path,cn,en])=>'<a href="#projects/'+path+'">'+t(cn,en)+'<span aria-hidden="true">↓</span></a>').join('')}
    </nav>
    <section class="home-section" id="public-research"><div class="section-heading"><h2>${t('公开研究','Published research')}</h2></div>${projectCard()}</section>
    <section id="public-evaluation" class="home-section evidence" translate="no">
      <div class="section-heading"><h2>${t('模型评估','Model evaluation')}</h2></div>
      <div class="benchmarks">
      <article><a href="https://github.com/YueranCao2001/legalbert-kd-ner" target="_blank" rel="noopener noreferrer">
        <h3>${t('法律文本实体识别 · 知识蒸馏','Distillation for legal NER')} ↗</h3>
        <p>${t("在法律文本命名实体识别任务中，固定学生模型的参数量为 6,640 万，比较两种蒸馏策略。仅蒸馏教师模型的输出分数（logits）时，测试集 F1 为 0.5122。结合中间层表征与标签监督的两阶段蒸馏将 F1 提高到 0.6361。作为参照，1.08 亿参数的教师模型得分为 0.7807。","Two distillation strategies were evaluated on legal named entity recognition with student models fixed at 66.4 million parameters. Two-stage distillation with intermediate representations and label supervision raised test F1 from 0.5122 for the logits-only baseline to 0.6361. The 108-million-parameter teacher scored 0.7807.")}</p>
        <div class="bench-measure"><span>LegalBERT</span><i style="--rate:100%"></i><b>108M</b></div>
        <div class="bench-measure"><span>${t('学生模型','Student')}</span><i style="--rate:61.48%"></i><b>66.4M</b></div>
        <small>${t('模型参数量','Model parameters')}</small>
      </a>${resultTrace("legalbert-kd-ner",t)}</article>
      <article><a href="https://github.com/YueranCao2001/Kaggle-EV-Purchase-Prediction" target="_blank" rel="noopener noreferrer">
        <h3>${t('电动汽车购买预测 · 模型集成','EV purchase prediction · Ensembles')} ↗</h3>
        <p>${t("采用分层五折交叉验证，在每折的训练集内计算收入值频率，避免验证信息进入特征。结合特征改进与多模型概率融合，公开榜 ROC-AUC 由 CatBoost 基线的 0.94111 提高到 0.94439。","I computed income-value frequencies within each training fold of a stratified five-fold split. Feature changes and probability blending together raised public leaderboard ROC-AUC from 0.94111 for CatBoost to 0.94439.")}</p>
        <div class="bench-measure"><span>CatBoost</span><i style="--rate:94.111%"></i><b>0.94111</b></div>
        <div class="bench-measure"><span>${t('集成模型','Ensemble')}</span><i style="--rate:94.439%"></i><b>0.94439</b></div>
        <small>${t('公开榜 ROC-AUC · 0 至 1','Public ROC-AUC · 0 to 1')}</small>
      </a>${resultTrace("Kaggle-EV-Purchase-Prediction",t)}</article>
      </div>
    </section>
    <section id="public-experiments" class="home-section lab-link" translate="no"><h2>${t('大模型实验','Independent LLM experiments')}</h2><p>${t("对照实验分别检验模型表现、检索质量和服务性能。图表问答将读数错误与计算错误分开统计，检索问答逐条核对引文能否支持结论。推理压测固定平均请求速率，分别比较均匀与突发流量下的排队时间和生成耗时。","Controlled experiments evaluate model behavior, retrieval quality and serving performance separately. Chart tasks separate misread values from arithmetic errors. Retrieval tests check claims against cited passages. Inference benchmarks compare queue and generation times under steady and bursty traffic at the same average request rate.")}</p>
      <div class="study-links">${studyLinks()}</div>
      <a href="#learning/practice%2FREADME.md">${t('浏览实验记录','Explore the experiments')} ↗</a></section>
    <section class="home-section public-code" translate="no">
      <div class="section-heading"><h2>${t('开源实现','Open-source implementations')}</h2></div>
      <div class="code-list">
        <a href="https://github.com/YueranCao2001/time-series-process-forecast-optimization" target="_blank" rel="noopener noreferrer"><strong>${t('多步预测与约束优化','Forecasting & optimization')} ↗</strong><span>${t('按完整试验划分数据，检查多步预测误差，再比较约束范围内的可行策略。','Split data by trial, examine multi-step forecast errors and compare policies within operating limits.')}</span></a>
        <a href="https://github.com/YueranCao2001/TripWeaverAgent" target="_blank" rel="noopener noreferrer"><strong>TripWeaverAgent ↗</strong><span>${t('将行程偏好转为约束，由调度程序检查计划能否按时完成。','Translate travel preferences into constraints and check whether a schedule can actually work.')}</span></a>
        <a href="https://github.com/YueranCao2001/JobPilotAgent" target="_blank" rel="noopener noreferrer"><strong>JobPilotAgent ↗</strong><span>${t('把简历草稿中的陈述关联到原始材料，保留人工审核与导出记录。','Link résumé claims to their sources and keep a record of human review and export.')}</span></a>
      </div>
    </section>
    ${archive(t)}`;
}
// Short findings from the published offline studies. New topics use their live descriptions.
const studyFindings={
  "chart-vlm": [
    "固定回答格式，在 48 道未参与训练的合成题上比较图表问答效果。LoRA 微调后，答对的题目从 35 道增至 44 道，净增的 9 道均来自未标注数值的图表。",
    "With the answer format fixed, LoRA fine-tuning raised the score from 35 to 44 correct answers on 48 held-out synthetic questions. All nine additional correct answers came from charts without printed values."
  ],
  "intent-routing": [
    "QLoRA 微调后，330 条域内请求的宏平均 F1 从 95.60% 提高到 98.34%。同时，200 条域外请求中被错误接受的数量从 2 条增至 4 条。评估时还需单独考察系统拒绝域外请求的能力。",
    "QLoRA raised macro F1 from 95.60% to 98.34% on 330 in-scope requests. False acceptances rose from 2 to 4 among 200 out-of-scope requests, revealing a trade-off between classification quality and rejection of unsupported requests."
  ],
  "sft-extraction": [
    "以三个字段均提取正确为通过标准。在 64 条合成通知中，初始 DPO 模型通过 40 条，继续监督微调后通过 59 条。原文未提供信息的 28 个字段均正确留空。",
    "A notice counted as correct only if all three fields matched. The initial DPO model passed 40 of 64 synthetic notices. Further supervised fine-tuning raised that count to 59. All 28 fields without source information remained blank."
  ],
  "industrial-maintenance": [
    "在 64 条测试工单中区分计划与已执行的操作。保持模型权重不变，增加字段校验后，五个字段全对的工单由 38 条增至 41 条。新增通过的 3 条均纠正了原文未提及的部件或告警码。手册问答另用独立样本评估。",
    "The annotations distinguish planned from completed work. With model weights held fixed, field validation raised the number of fully correct five-field records from 38 to 41 out of 64. All three gains came from clearing unsupported component names or alarm codes. Manual-based questions used a separate test set."
  ],
  "rag-baseline": [
    "针对虚构政策设计 12 对同义问题，检验不同问法下答复是否完整、引用是否正确。结构化流程的 24 条答复全部通过两项检查，自由生成的 24 条答复中有 13 条通过。",
    "Twelve pairs of paraphrased questions about fictional policies tested whether answers remained complete and correctly cited across phrasings. All 24 structured answers passed both checks, compared with 13 of 24 free-form answers."
  ],
  "local-inference": [
    "两组压测各完成 80 次请求，平均速率均为每秒 1.25 次。将均匀请求改为每次集中发送 4 条，排队时间的第 90 百分位（P90）从 7.24 毫秒升至 1,482.70 毫秒。",
    "Each run completed 80 requests at an average rate of 1.25 per second. Sending requests in bursts of four instead of at even intervals raised the 90th-percentile queue time from 7.24 ms to 1,482.70 ms."
  ]
};
function studyLinks(){
  return projectIndex().map((p,i)=>{
    const result=Object.hasOwn(studyFindings,p.id)?t(...studyFindings[p.id]):p.description?.[lang];
    return `<article><a href="#learning/${encodeURIComponent(p.page)}"><small>${String(1+i).padStart(2,'0')}</small><div><strong>${esc(p[lang])}</strong>${result?'<p style="margin:6px 0 0;font-size:14px;line-height:1.65">'+esc(result)+'</p>':''}</div><span>↗</span></a><div class="study-actions">${p.overviewPage?`<a class="study-overview" href="#learning/${encodeURIComponent(p.overviewPage)}">${t("项目概览","Overview")} ↗</a>`:""}${resultTrace(p.id,t)}</div></article>`;
  }).join('');
}

function historyExtras(t){
 const pieces=[
  ['SurgClip · 第一作者','SurgClip · First author','CSCWD 2026','建立关键帧索引并训练轻量适配器。在包含训练帧的完整索引上，阶段描述检索的 Top-1 准确率从 17.77% 提升至 51.55%。另行实测 INT8 推理延迟，估算乘积量化后的向量存储量。','Indexed labeled keyframes and trained a lightweight adapter. Top-1 accuracy rose from 17.77% to 51.55% on the full index, which includes training frames. Separate experiments measured INT8 latency and estimated storage after product quantization.','#surgclip'],
  ['大模型微调与评测','LLM fine-tuning and evaluation',t('独立实验','Independent experiments'),'围绕多模态微调、意图识别、信息抽取、跨领域迁移和检索问答设计对照实验。分别统计域内分类效果和域外请求的误接受率，用同义改写检查引文是否一致。另测量突发请求给本地推理服务带来的排队延迟。','Evaluated multimodal fine-tuning, intent routing, extraction, domain transfer and retrieval. Measured macro F1 on in-scope requests and the false acceptance rate on out-of-scope requests. Tested citation consistency across paraphrases and measured how traffic bursts affected local inference queues.','#projects/experiments'],
  ['机器学习与模型效率','Machine learning and model efficiency',t('竞赛与模型实验','Competitions and benchmarks'),'通过分层交叉验证选择集成方案，在电动汽车购买预测任务中取得 0.94439 的公开榜 ROC-AUC。在法律文本实体识别任务中，两阶段蒸馏的测试集 F1 为 0.6361，参数量相同的基线模型为 0.5122。另行评估剪枝与量化对准确率、存储和 CPU 延迟的影响。','Selected ensembles by stratified cross-validation for EV purchase prediction, reaching a public leaderboard ROC-AUC of 0.94439. For named entity recognition in legal documents, two-stage distillation achieved a test F1 of 0.6361, compared with 0.5122 for a logits-only baseline of the same size. Separate benchmarks measured accuracy, storage and CPU latency after pruning and quantization.','#projects/evaluation'],
  ['软件系统与沉浸式交互','Software systems and immersive interaction',t('工程实践','Engineering projects'),'开发支持断点续传和文件校验的多线程 TCP 服务。用 OpenGL 实现层级建模与视点控制，用 Unity 制作支持场景导航、物品操作和合成的 VR 原型。','Built a multithreaded TCP service with resumable transfers and file verification. Implemented scene hierarchies and camera controls in OpenGL and built a Unity VR prototype for navigation, object handling and crafting.','#projects/archive/software']
 ];
 const awards=[
  ['Kaggle',t('两枚竞赛铜牌','Two competition bronze medals')],
  ['MCM/ICM 2021',t('美国大学生数学建模竞赛 · Meritorious Winner','Meritorious Winner')],
  ['MCM/ICM 2022',t('美国大学生数学建模竞赛 · Honorable Mention','Honorable Mention')],
  [t('西交利物浦大学','Xi’an Jiaotong-Liverpool University'),t('暑期本科优秀研究项目奖','Outstanding Undergraduate Summer Research Award')],
  [t('乔治城大学','Georgetown University'),t('两次优秀助教奖 · 自然语言处理与大语言模型','Two Outstanding Teaching Assistant Awards · NLP and LLMs')]
 ];
 return `<section class="section career-extra" id="practice" aria-labelledby="practice-title" translate="no">
  <div class="section-mark"><h2 id="practice-title">${t('论文与工程项目','Research & projects')}</h2></div>
  <div class="section-body">${pieces.map(([z,e,k,zh,en,href])=>`<a href="${href}"><span>${k}</span><h3>${t(z,e)} <i aria-hidden="true">↗</i></h3><p>${t(zh,en)}</p></a>`).join('')}</div></section>
  <section class="section career-extra" id="honors" aria-labelledby="honors-title" translate="no"><div class="section-mark"><h2 id="honors-title">${t('荣誉与竞赛','Honors & awards')}</h2></div><dl class="section-body">${awards.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}</dl></section>`
}
function experience(){
  return `<div class="container history-page"><div class="page-heading"><h1>${t('个人经历','Experience')}</h1><nav class="catalog-jumps" aria-label="${t('经历章节','Experience sections')}"><a href="#projects">${t('工程项目','Engineering projects')} ↗</a><a href="#experience/timeline">${t('时间轴','Timeline')} ↓</a><a href="#experience/practice">${t('研究与荣誉','Research & honors')} ↓</a></nav></div>${fragments.experience}${historyExtras(t)}${fragments.education}</div>`;
}

function meta(){
  const titles={home:t('工业 AI 与工程软件','Industrial AI & engineering software'),projects:t('工程与研究','Engineering & research'),experience:t('个人经历','Experience'),learning:t('学习笔记','Learning notes'),contact:t('合作与工作机会','Collaboration & job opportunities'),surgclip:t('SurgClip · 视觉与语言','SurgClip · Vision & language')};
  document.title=titles[current.view];
  $('meta[property="og:title"]').content=document.title;
}
// Preserve the visible block when the toolbar or surrounding copy changes height.
function readingPosition(){
  if(!scrollY)return null;
  const cutoff=header.getBoundingClientRect().bottom+36;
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
  if(current?.view!=='projects')return null;
  const visible=el=>{const b=el.getBoundingClientRect();return b.height&&b.bottom>cutoff&&b.top<innerHeight};
  const item=Array.from(main.querySelectorAll('.index-work')).find(el=>el.querySelector('[aria-expanded=true]')&&visible(el));
  const section=item||Array.from(main.querySelectorAll('.work-catalog > section[id]')).find(visible);
  if(!section||section.getBoundingClientRect().top>innerHeight*.55)return null;
  return {selector:item?'[data-repo="'+CSS.escape(item.dataset.repo)+'"]':'#'+section.id,top:section.getBoundingClientRect().top};
}
function positionView(revision,focus,scroll,restore,smooth=false,reference=null){
  if(current.anchor==='archive-software')document.getElementById('archive-software').open=true;
  requestAnimationFrame(()=>{
    if(revision!==renderVersion)return;
    if(focus){
      const anchor=current.anchor&&document.getElementById(current.anchor);
      const title=(anchor&&(anchor.id==='timeline'?anchor:anchor.querySelector('h2,summary')||anchor))||$('h1',main);
      if(title){if(title.tagName!=='SUMMARY')title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    const target=current.view!=='learning'&&reference&&main.querySelector(reference.selector);
    if(target){
      scrollBy({top:target.getBoundingClientRect().top-reference.top,behavior:'instant'});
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
    case 'home':main.innerHTML=home();break;
    case 'projects':main.innerHTML=projects();break;
    case 'experience':main.innerHTML=experience();break;
    case 'contact':main.innerHTML='<div class="container">'+'<div class="page-heading"><h1>'+t('合作与工作机会','Collaboration & job opportunities')+'</h1></div>'+fragments.contact+'</div>';break;
    case 'surgclip':main.innerHTML='<div class="container project-page"><a class="back-link" href="#projects">← '+t('工程与研究','Engineering & research')+'</a>'+fragments.project+'</div>';break;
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
    });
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
    let timer;
    try{
      await Promise.race([pending,new Promise((_,reject)=>{timer=setTimeout(reject,12000)})]);
    }catch{
      if(revision!==renderVersion)return;
      main.removeAttribute('aria-busy');
      status.textContent=t('暂时无法载入。','Unable to load this section. ');
      const retry=document.createElement('button');retry.type='button';retry.className='text-link';
      retry.textContent=t('重试','Retry');retry.onclick=()=>location.reload();status.append(retry);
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
    const roles=main.querySelectorAll('.experience-list>.experience');
    roles[2].id='teaching';
    const affiliation=$('.org-pair .org-line:last-child > span:last-child');
    const location=affiliation.lastElementChild.textContent.replace(/^·\s*/, '');
    affiliation.innerHTML=labName()+'<span class="org-place">'+icon('location')+esc(location)+'</span>';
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
      const holder=$('.study-links');
      if(!holder)return;
      const html=studyLinks();
      if(html===renderedStudies)return;
      archiveView.release(holder);
      holder.innerHTML=renderedStudies=html;
      archiveView.restore(holder);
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
    const nearNotes=new IntersectionObserver(async ([entry])=>{
      if(!entry.isIntersecting)return;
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
    const stop=mountGallery($('.work-plate'),t,current.path);
    cleanup=()=>{nearNotes.disconnect();stop();stopStack?.();unsubscribe?.();};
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
requestAnimationFrame(()=>setTimeout(warmRoutes,0));
