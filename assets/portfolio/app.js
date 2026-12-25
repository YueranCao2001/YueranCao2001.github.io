import {archive} from '/assets/portfolio/archive.js?v=prism-7';
import {mountViews} from '/assets/portfolio/views.js?v=prism-7';
import {stories,gallery,mountGallery} from '/assets/portfolio/gallery.js?v=prism-7';
import {diagrams,mountDiagrams} from '/assets/portfolio/diagrams.js?v=prism-7';
import {atlas,mountAtlas} from '/assets/portfolio/atlas.js?v=prism-7';
import { fragments, words, bio } from '/assets/portfolio/content.js?v=prism-7';
import { mountNotes, getLatestNotes, projectIndex, topics, noteLabel, subscribeNotes } from '/assets/portfolio/notes.js?v=prism-7';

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
function parseRoute(hash=location.hash){let raw='';try{raw=decodeURIComponent(hash.replace(/^#/,''))}catch{}const aliases={universe:'home',about:'home',top:'home',main:'home',work:'projects'};if(!raw){raw=document.body.dataset.initialView||'home';}if(['overview','method','results','evaluation-note','publication'].includes(raw))return{view:'surgclip',path:'',anchor:raw};if(raw.startsWith('showcase/')&&stories.some(s=>s[0]===raw.slice(9)))return{view:'home',path:raw.slice(9),anchor:'showcase'};if(raw==='skills')return{view:'home',path:'',anchor:'skills'};if(raw==='experience/practice'||raw==='experience/honors')return{view:'experience',path:'',anchor:raw.slice(11)};if(raw==='education')return{view:'experience',path:'',anchor:'education-section'};const slash=raw.indexOf('/'),first=slash<0?raw:raw.slice(0,slash),view=aliases[first]||first;if(raw==='experience/teaching')return {view:'experience',path:'',anchor:'teaching'};
if(raw==='projects/archive')return {view:'projects',path:'',anchor:'project-archive'};
if(raw==='projects/studies')return {view:'projects',path:'',anchor:'project-studies'};
if(raw==='projects/evaluation')return {view:'projects',path:'',anchor:'public-evaluation'};
if(raw==='projects/experiments')return {view:'projects',path:'',anchor:'public-experiments'};
if(view==='projects'&&slash>0){const slug=raw.slice(slash+1);if(stories.some(x=>x[0]===slug))return{view:'projects',path:slug,anchor:null};}return{view:['home','projects','experience','learning','contact','surgclip'].includes(view)?view:'home',path:view==='learning'&&slash>=0?raw.slice(slash+1):'',anchor:null};}
function basePath(view){return view==='surgclip'?'/projects/surgclip/'+(lang==='en'?'en/':''):(lang==='en'?'/en/':'/');}
function routeURL(hash){const r=parseRoute(hash);const params=new URLSearchParams(location.search);params.delete('lang');params.delete('release');const query=params.toString();return basePath(r.view)+(query?'?'+query:'')+hash;}
function savePosition(){try{history.replaceState({...history.state,portfolioScroll:scrollY},'',location.href)}catch{}}
function navigate(hash){if(!hash.startsWith('#'))return;savePosition();if(location.hash!==hash||location.pathname!==basePath(parseRoute(hash).view))history.pushState({portfolioScroll:0},'',routeURL(hash));render({focus:true,scroll:0});}
window.orbitNavigate=navigate;
function applyTheme(){root.dataset.theme=theme==='system'?(systemDark.matches?'dark':'light'):theme;$('meta[name="theme-color"]').content=root.dataset.theme==='dark'?'#101f23':'#f7f5ee';const button=$('[data-theme-toggle]');if(button){const dark=root.dataset.theme==='dark';button.innerHTML=icon(dark?'sun':'moon');button.setAttribute('aria-label',dark?t('切换为浅色外观','Switch to light appearance'):t('切换为深色外观','Switch to dark appearance'));button.title=button.getAttribute('aria-label');}}
function chrome(){header.innerHTML='<div class="container header-inner"><a class="brand" href="#home"><svg class="evren-sign" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" aria-hidden="true"> <path class="sign-spine" d="M4 11 13 5 9 30 1 35Z" fill="currentColor"/> <path class="sign-top" d="M4 11 13 5H33L26 11Z" fill="var(--sea)"/> <path class="sign-middle" d="m3 23 8-6h15l-7 6Z" fill="var(--accent)"/> <path class="sign-base" d="m1 35 8-6h22l-8 6Z" fill="currentColor"/> <g fill="var(--sea)">  <circle cx="30" cy="15.4" r="1.85"/><circle cx="34.5" cy="11.4" r="1.4"/>  <circle cx="38" cy="7.2" r=".95"/><circle cx="26.7" cy="20.5" r="1.3"/>  <circle cx="33.2" cy="21" r="1"/><circle cx="37.8" cy="16" r=".7"/> </g></svg><span class="wordmark">Evren</span></a><nav class="primary-nav" aria-label="'+t('主导航','Main navigation')+'">'+routes.map(([id,zh,en])=>'<a href="#'+id+'"'+((current.view==='surgclip'?'projects':current.view)===id?' aria-current="page"':'')+'>'+t(zh,en)+'</a>').join('')+'</nav><div class="header-controls"><div class="language-switch" role="group" aria-label="Language / 语言"><button type="button" data-language="zh" lang="zh-CN" aria-pressed="'+(lang==='zh')+'">中</button><button type="button" data-language="en" lang="en" aria-pressed="'+(lang==='en')+'">EN</button></div><button type="button" class="icon-button" data-theme-toggle></button></div></div>';footer.innerHTML='<div class="container footer-inner"><span>© '+new Date().getFullYear()+' Evren · '+t('项目与研究','Projects & research')+'</span><div class="footer-links"><a href="https://github.com/YueranCao2001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/yueran-cao-50bb88328/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:yuerancao2001@163.com">'+t('邮件','Email')+' ↗</a></div></div>';applyTheme();}
function projectCard(){
  return `<a class="project-feature" href="#surgclip" translate="no"><div class="project-feature-copy">
    <p class="project-credit">CSCWD 2026 · ${t('第一作者','First author')}</p>
    <h3>SurgClip</h3>
    <p class="project-description">${t('同一件器械可能出现在多个手术阶段。为了让模型分辨相似画面，我训练了轻量适配器，让 CLIP 为每帧的七条候选描述排序，再分别评估检索准确率、存储开销和推理延迟。','The same instrument can appear in several phases of surgery. I trained a lightweight CLIP adapter to rank seven phase descriptions for each frame, then evaluated retrieval accuracy, storage requirements and inference latency.')}</p>
    <span class="project-feature-footer">${t('方法与实验结果','Methods & results')} <span aria-hidden="true">→</span></span>
  </div><figure class="comparison">
   <figcaption>${t('阶段文本检索','Phase retrieval')} · Top-1</figcaption>
   <div><span>CLIP</span><i style="--score:17.77%"></i><b>17.77%</b></div>
   <div><span>SurgClip</span><i style="--score:51.55%"></i><b>51.55%</b></div>
   <small>${t('全量索引包含训练数据，仅用于同条件比较。','The index includes training data. These scores compare models on the same frames.')}</small>
  </figure></a>`;
}
function latestNotes(){return getLatestNotes(3).map(n=>{const topic=topics.find(x=>x.id===n.topic);return '<a class="note-row" href="#learning/'+encodeURIComponent(n.path)+'"><time class="note-date" datetime="'+esc(n.date)+'">'+esc(n.date)+'</time><span class="note-title">'+esc(noteLabel(n,lang))+'</span><span class="note-topic">'+esc(topic?(lang==='en'?topic.en:topic.zh):'')+'</span><span class="note-arrow" aria-hidden="true">→</span></a>';}).join('');}
function hero(){
  const name=t('曹越然','Evren Cao');
  const alternate=t('Yueran (Evren) Cao','Yueran Cao · <span lang="zh-CN">曹越然</span>');
  return `<section class="folio-intro" aria-labelledby="home-title" translate="no">
    <div class="folio-words">
      <div class="intro-name"><h1 id="home-title">${name}</h1><p class="alternate-name">${alternate}</p></div>
      <div class="identity"><img decoding="async" width="56" height="56" alt="" loading="eager" fetchpriority="high" src="/assets/portfolio/avatar.jpg">
      <div><strong>Forward Deployed Engineer</strong><span>${t('金珵科技 · 上海交通大学人工智能与微结构实验室 · 上海闵行','Jincheng Technology · Artificial Intelligence and Micro Structure Laboratory (AIMS-Lab), Shanghai Jiao Tong University · Minhang, Shanghai')}</span></div></div>
      <p class="folio-bio">${esc(bio[lang].intro)}</p>
      <div class="intro-links"><a href="#experience">${t('工作经历','Experience')} <span aria-hidden="true">↗</span></a><a href="#skills">${t('技术栈','Tech stack')} <span aria-hidden="true">↓</span></a><a href="#contact">${t('联系我','Get in touch')} <span aria-hidden="true">↗</span></a></div>
    </div>
    ${gallery(t)}
  </section>`;
}

function home(){
  return `<div class="container home-page">
    ${hero()}
    <section class="highlights" translate="no" aria-label="${t('工作与研究成果','Selected accomplishments')}">
      <a href="#projects/workspace"><span>${t('平台开发','Platform engineering')}</span><strong>${t('工程大模型工作台','LLM workspace')}</strong><p>${t('Web 与桌面端 · 检索、生成与复核','Web and desktop · Retrieval, drafting and review')}</p></a>
      <a href="#surgclip"><span>${t('第一作者','First author')}</span><strong>CSCWD 2026</strong><p>${t('SurgClip 论文与开源实现','SurgClip paper and open-source code')}</p></a>
      <a href="#projects/experiments"><span>${t('公开实验','Open experiments')}</span><strong id="study-count">${t(projectIndex().length+' 组大模型实验',projectIndex().length+' LLM studies')}</strong><p>${t('多模态微调、检索核验与推理压测','Fine-tuning, retrieval and load tests')}</p></a>
      <a href="#experience/teaching"><span>${t('授课与指导','Teaching')}</span><strong>${t('两次优秀助教奖','Two teaching awards')}</strong><p>${t('自然语言处理与大语言模型课程','NLP and large language model courses')}</p></a>
    </section>
    ${atlas(t)}
    <section class="home-section"><div class="section-heading"><h2>${t('精选研究','Featured research')}</h2><a class="text-link" href="#projects">${t('更多项目','All work')} →</a></div>${projectCard()}</section>
    <section class="home-section home-latest"><div class="section-heading"><h2>${t('最近笔记','Recent notes')}</h2><a class="text-link" href="#learning">${t('浏览笔记','Browse notes')} →</a></div><div id="latest-notes">${latestNotes()}</div></section>
  </div>`;
}

function projects(){
  return `<div class="container work-catalog">
    <div class="page-heading"><h1>${t('工程与研究','Engineering & research')}</h1><div class="catalog-jumps"><a href="#projects/studies">${t('交互图解','Interactive studies')} ↓</a><a href="#projects/archive">${t('项目索引','Project index')} ↓</a></div></div>
    <section class="case-viewer" translate="no">
      <article class="case-current" aria-live="polite">
        <h2></h2><p></p><ol></ol><div class="case-jump"></div>
        </article>
      ${gallery(t,true)}
    </section>
    ${diagrams(t)}
    <section class="home-section"><div class="section-heading"><h2>${t('公开研究','Published research')}</h2></div>${projectCard()}</section>
    <section id="public-evaluation" class="home-section evidence" translate="no">
      <div class="section-heading"><h2>${t('模型评估','Model evaluation')}</h2></div>
      <div class="benchmarks">
      <a href="https://github.com/YueranCao2001/legalbert-kd-ner" target="_blank" rel="noopener noreferrer">
        <h3>${t('法律文本实体识别 · 知识蒸馏','Legal NER · Knowledge distillation')} ↗</h3>
        <p>${t('我比较了多种知识蒸馏方法。表现最好的学生模型比教师模型少约 39% 的参数，测试集 F1 从 0.7807 降至 0.6361。','I compared several distillation methods. The best student model used about 39% fewer parameters than its teacher, with a test F1 of 0.6361 versus 0.7807.')}</p>
        <div class="bench-measure"><span>LegalBERT</span><i style="--rate:100%"></i><b>108M</b></div>
        <div class="bench-measure"><span>${t('学生模型','Student')}</span><i style="--rate:61.48%"></i><b>66.4M</b></div>
        <small>${t('模型参数量','Model parameters')}</small>
      </a>
      <a href="https://github.com/YueranCao2001/Kaggle-EV-Purchase-Prediction" target="_blank" rel="noopener noreferrer">
        <h3>${t('表格预测 · 模型集成','Tabular prediction · Model ensemble')} ↗</h3>
        <p>${t('融合多组树模型的预测概率后，公开榜 ROC-AUC 比 CatBoost 基线高出 0.00328。','I combined the probabilities from several tree models. The ensemble improved public leaderboard ROC-AUC by 0.00328 over the CatBoost baseline.')}</p>
        <div class="bench-measure"><span>CatBoost</span><i style="--rate:94.111%"></i><b>0.94111</b></div>
        <div class="bench-measure"><span>${t('集成模型','Ensemble')}</span><i style="--rate:94.439%"></i><b>0.94439</b></div>
        <small>${t('公开榜 ROC-AUC · 0 至 1','Public ROC-AUC · 0 to 1')}</small>
      </a>
      </div>
    </section>
    <section id="public-experiments" class="home-section lab-link" translate="no"><h2>${t('大模型实验','Independent LLM experiments')}</h2><p>${t('我用同一批样本比较基座模型和微调模型，再逐题分析错因。以 48 道独立的图表题为例，统一答案格式后，基座模型答对 35 道，LoRA 微调后答对 44 道。把读数和计算分开测试后，我发现有些题两项数值都读对了，错误出在计算。','I compare base and fine-tuned models on the same examples, then examine where each answer went wrong. On 48 held-out chart questions with a fixed answer format, the base model answered 35 correctly and the model fine-tuned with LoRA answered 44 correctly. Testing each step separately revealed cases where the model read both values correctly but made an arithmetic error.')}</p>
      <div class="study-links">${studyLinks()}</div>
      <a href="#learning/practice%2FREADME.md">${t('浏览实验记录','Explore the experiments')} ↗</a></section>
    ${archive(t)}
  </div>`;
}
function studyLinks(){
  return projectIndex().map((p,i)=>`<a href="#learning/${encodeURIComponent(p.page)}"><small>${String(1+i).padStart(2,'0')}</small>${esc(p[lang])}<span>↗</span></a>`).join('');
}

function historyExtras(t){
 const pieces=[
  ['SurgClip · 第一作者','SurgClip · First author','CSCWD 2026','我在相同的视频帧上比较 CLIP 适配前后的阶段检索结果，另测 INT8 适配器的推理延迟，估算乘积量化后的向量存储量。论文、代码和评估方法均已公开。','I compared phase retrieval on the same video frames before and after adapting CLIP. I also measured INT8 adapter latency and estimated vector storage after product quantization. The paper, code and evaluation protocol are public.','#surgclip'],
  ['大模型训练与评测','LLM training and evaluation',t('独立实验','Independent experiments'),'我设计了多模态微调、意图路由、信息抽取、跨领域迁移、检索问答和本地推理的对照实验，分别评估任务准确率和服务延迟，并按类型分析错误。','I designed controlled experiments on multimodal fine-tuning, intent routing, information extraction, domain transfer, retrieval-based question answering and local inference. I measured accuracy and latency separately and analyzed errors by type.','#projects/experiments'],
  ['机器学习与模型效率','Machine learning and model efficiency',t('竞赛与模型实验','Competitions and benchmarks'),'我在表格数据上比较树模型与概率集成，在法律文本的命名实体识别任务中评估知识蒸馏，并测量剪枝和量化对卷积网络精度与 CPU 延迟的影响。','I compared tree models and ensembles on tabular data, evaluated knowledge distillation for named entity recognition in legal texts and measured how pruning and quantization affected CNN accuracy and CPU latency.','#projects/evaluation'],
  ['软件系统与沉浸式交互','Software systems and immersive interaction',t('工程实践','Engineering projects'),'我开发了支持断点续传的多线程文件传输服务，在 OpenGL 中实现层级建模和视点控制，还用 Unity 制作了可在 VR 头显上操作的交互原型。','I built a multithreaded service that resumes interrupted file transfers, implemented hierarchical models and camera controls in OpenGL and developed a VR prototype in Unity.','#projects/archive']
 ];
 const awards=[
  ['Kaggle',t('两枚竞赛铜牌','Two competition bronze medals')],
  ['MCM/ICM 2021',t('美国大学生数学建模竞赛 · Meritorious Winner','Meritorious Winner')],
  ['MCM/ICM 2022',t('美国大学生数学建模竞赛 · Honorable Mention','Honorable Mention')],
  [t('西交利物浦大学','Xi’an Jiaotong-Liverpool University'),t('暑期本科优秀研究项目奖','Outstanding Undergraduate Summer Research Award')],
  [t('乔治城大学','Georgetown University'),t('两次优秀助教奖 · 自然语言处理与大语言模型','Two Outstanding Teaching Assistant Awards · NLP and LLMs')]
 ];
 return `<section class="section career-extra" id="practice" aria-labelledby="practice-title" translate="no">
  <div class="section-mark"><h2 id="practice-title">${t('论文与项目实践','Research & projects')}</h2></div>
  <div class="section-body">${pieces.map(([z,e,k,zh,en,href])=>`<a href="${href}"><span>${k}</span><h3>${t(z,e)} <i aria-hidden="true">↗</i></h3><p>${t(zh,en)}</p></a>`).join('')}</div></section>
  <section class="section career-extra" id="honors" aria-labelledby="honors-title" translate="no"><div class="section-mark"><h2 id="honors-title">${t('荣誉与竞赛','Honors & awards')}</h2></div><dl class="section-body">${awards.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}</dl></section>`
}
function experience(){
  return `<div class="container history-page"><div class="page-heading"><h1>${t('个人经历','Experience')}</h1><nav class="catalog-jumps" aria-label="${t('经历章节','Experience sections')}"><a href="#experience/practice">${t('论文与项目','Research & projects')} ↓</a><a href="#experience/honors">${t('荣誉与竞赛','Honors')} ↓</a><a href="#education">${t('教育背景','Education')} ↓</a></nav></div>${fragments.experience}${historyExtras(t)}${fragments.education}</div>`;
}

function meta(){
  const titles={home:t('AI 与软件工程','AI & software engineering'),projects:t('研究与工程','Research & engineering'),experience:t('工作与经历','Experience'),learning:t('学习笔记','Learning notes'),contact:t('合作与工作机会','Collaboration & job opportunities'),surgclip:t('SurgClip · 视觉与语言','SurgClip · Vision & language')};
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
    case 'contact':main.innerHTML='<div class="container">'+'<div class="page-heading"><h1>'+t('合作与工作机会','Collaboration & job opportunities')+'</h1></div>'+fragments.contact+'</div>';break;
    case 'surgclip':main.innerHTML='<div class="container project-page"><a class="back-link" href="#projects">← '+t('研究与工程','Research & engineering')+'</a>'+fragments.project+'</div>';break;
    case 'learning':main.innerHTML='<div class="container" id="notes-mount"></div>';break;
  }
  translate(main);meta();
  if(current.view==='experience'){
    const roles=main.querySelectorAll('.experience-list>.experience');
    roles[2].id='teaching';
    const mark=$('.org-company'),lockup=document.createElement('span');
    lockup.className='company-lockup';
    mark.replaceWith(lockup);
    const type=mark.cloneNode(false);type.className='company-letters';
    lockup.append(mark,type);
  }
  if(current.view==='projects'){
    mountDiagrams($('.exhibit'),t);
    const stop=mountGallery($('.work-plate'),t,current.path,true);
    const unsubscribe=subscribeNotes(()=>{const holder=$('.study-links');if(holder)holder.innerHTML=studyLinks()});
    cleanup=()=>{stop();unsubscribe()};
  }
  if(current.view==='learning'){
    cleanup=mountNotes({container:$('#notes-mount'),lang,path:current.path,onNavigate:navigate,onReady:target=>requestAnimationFrame(()=>{
      if(revision!==renderVersion)return;
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'})}
      else scrollTo({top:scroll||0,behavior:'instant'});
      updateProgress();
    })});
  }else if(current.view==='home'){
    const stopStack=mountAtlas($('#skills'),t);
    const unsubscribe=subscribeNotes(()=>{const list=$('#latest-notes');if(list)list.innerHTML=latestNotes();const count=$('#study-count');if(count)count.textContent=t(projectIndex().length+' 组大模型实验',projectIndex().length+' LLM studies');});
    const stop=mountGallery($('.work-plate'),t,current.path);
    cleanup=()=>{stop();stopStack?.();unsubscribe?.();};
  }
  const stopViews=mountViews(main,current.view,t),stopPage=cleanup;
  cleanup=()=>{stopViews();stopPage?.()};
  if(animate&&!reduce.matches){main.classList.remove('page-enter');void main.offsetWidth;main.classList.add('page-enter');}
  requestAnimationFrame(()=>{
    if(revision!==renderVersion)return;
    if(focus){
      const title=(current.anchor&&document.getElementById(current.anchor)?.querySelector('h2,summary'))||$('h1',main);
      if(title){if(title.tagName!=='SUMMARY')title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    if(current.anchor&&(focus||!scroll)){
      const anchor=document.getElementById(current.anchor);
      anchor?.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
    }else if(current.view!=='learning'){scrollTo({top:scroll||0,behavior:'instant'});}
    updateProgress();
  });
}
function showToast(message){clearTimeout(toastTimer);const el=$('#toast');el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>{el.hidden=true;},3000);}
async function copy(value){try{await navigator.clipboard.writeText(value);return true;}catch{return false;}}
function setMetric(button){const card=button.closest('.result-card'),top5=button.dataset.retrievalMetric==='top5',base=top5?83.96:17.77,adapted=top5?96.18:51.55,delta=top5?'12.22':'33.78';for(const b of card.querySelectorAll('[data-retrieval-metric]'))b.setAttribute('aria-pressed',String(b===button));$('.score',card).innerHTML='+'+delta+'<small>pp</small>';const rows=card.querySelectorAll('.bar-row');for(const [i,value] of [base,adapted].entries()){$('strong',rows[i]).textContent=value.toFixed(2)+'%';$('.fill',rows[i]).style.width=value+'%';}const label=(top5?'Top-5':'Top-1')+t(' 准确率提升 ',' accuracy increase: ')+delta+t(' 个百分点；全量评估包含训练数据。',' percentage points; full-index evaluation includes training data.');card.setAttribute('aria-label',label);$('.metric-feedback',card).textContent=label;}
document.addEventListener('click',async event=>{const language=event.target.closest('[data-language]');if(language){const next=language.dataset.language;if(next!==lang){const y=scrollY;
const openStates=[...main.querySelectorAll('details')].map(d=>d.open);
lang=next;safeSet('portfolio-language',lang);history.replaceState({...history.state,portfolioScroll:y},'',routeURL(location.hash||'#'+current.view));render({scroll:y,animate:false});
main.querySelectorAll('details').forEach((d,i)=>{if(i<openStates.length)d.open=openStates[i]});$('[data-language="'+lang+'"]')?.focus({preventScroll:true});}return;}if(event.target.closest('[data-theme-toggle]')){theme=root.dataset.theme==='dark'?'light':'dark';safeSet('portfolio-theme',theme);applyTheme();return;}const metric=event.target.closest('[data-retrieval-metric]');if(metric){setMetric(metric);return;}const copyButton=event.target.closest('.copy-email');if(copyButton){showToast(await copy(copyButton.dataset.email)?t('邮箱已复制','Email copied'):t('请选中邮箱手动复制','Please select the address to copy it'));return;}if(event.target.closest('.share-project')){showToast(await copy(location.origin+basePath('surgclip'))?t('项目链接已复制','Project link copied'):t('请复制浏览器中的网址','Please copy the address from your browser'));return;}const a=event.target.closest('a[href^="#"]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.closest('#notes-mount'))return;if(a.classList.contains('skip-link')){event.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:'start'});return;}event.preventDefault();navigate(a.getAttribute('href'));});
function updateProgress(){progressFrame=0;const visible=current?.view==='surgclip'||current?.view==='learning'&&current.path;const el=$('#reading-progress');el.hidden=!visible;if(visible){const total=document.documentElement.scrollHeight-innerHeight;el.style.transform='scaleX('+Math.max(0,Math.min(1,total>0?scrollY/total:0))+')';}}
addEventListener('scroll',()=>{if(!progressFrame)progressFrame=requestAnimationFrame(()=>{updateProgress();savePosition();})},{passive:true});addEventListener('resize',updateProgress,{passive:true});systemDark.addEventListener('change',()=>{if(theme==='system')applyTheme();});addEventListener('popstate',event=>render({focus:true,scroll:event.state?.portfolioScroll||0}));addEventListener('hashchange',()=>{if(location.href!==renderedURL)render({focus:true,scroll:0});});try{history.scrollRestoration='manual'}catch{}
applyTheme();render({animate:false});
