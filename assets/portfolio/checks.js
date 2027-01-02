import {mountCadCheck} from './cad-check.js?v=prism-107';
import {mountJointCheck} from './joint-check.js?v=prism-101';
import {mountRecordCheck} from './record-check.js?v=prism-99';
import {plot,dispose} from './ink.js?v=prism-91';

let reviewStep=0;
function mountDocumentCheck(root,t){
  const items=[
    [t('定位原文','Source'),
     t('示例图纸中，内径和外径列在同一行。保留表头、页码和原图区域，工程师就能核对符号 d 指的是哪个尺寸。',
       'In this example, two dimensions share a row. The headers, page and image region show that the symbol d refers to the inside diameter.')],
    [t('并行核对','Parallel checks'),
     t('文字识别继续处理后续页面，视觉模型同步核对前页图表。待整份文件处理完，按部件和版本核对结果，冲突项交给工程师确认。',
       'While OCR reads later pages, a vision model checks earlier figures. Once all pages are in, the system reconciles results by part and revision and flags conflicts for an engineer.')],
    [t('耗时对照','Timing'),
     t('同一批文档，服务启动后关闭缓存，每版运行三次。以原版机器处理耗时的中位数为 100，并行版为 48.6。未计入人工复核时间。',
       'Each version ran three times on the same documents after startup, with caching off. Median machine time fell from 100 to 48.6 on a relative scale. The comparison excludes human review.')]
  ];
  root.innerHTML='<div class="trace-options" role="group" aria-label="'+t('审读流程','Review workflow')+'">'+
    items.map(([name])=>'<button type="button">'+name+'</button>').join('')+
    '</div><figure><div class="trace-plate"></div><figcaption aria-live="polite"></figcaption></figure>';
  const plate=root.querySelector('.trace-plate'),buttons=[...root.querySelectorAll('button')];
  const blue='var(--d-blue)',ink='var(--d-ink)',sea='var(--d-sea)',line='var(--d-hair)';
  const label=(x,y,text,c=ink,size=12,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}">${text}</text>`;
  const path=(d,c=blue)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="1.45"/>`;
  const box=(x,y,w,h,c=blue,filled=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke="${c}" fill="${filled?c:'none'}" stroke-width="1.25"/>`;
  function draw(i){
    let art='';
    if(i===0){
      art=path('M12 7H104L118 21V119H12Z M104 7V21H118 M22 27H69 M22 35H87 M22 94H90 M22 102H74',ink)+
        box(21,46,88,37,line)+path('M65 46V83M21 64H109',line)+box(21,46,44,37,blue)+
        label(43,60,t('内径','ID'),blue)+label(87,60,t('外径','OD'))+label(43,78,'d',blue)+label(87,78,'D')+
        path('M43 84V89H127L148 60H161M155 55L161 60L155 65')+
        box(168,29,120,66,sea)+label(228,48,t('内径','Inside diameter'),sea)+label(228,79,'d',ink,21)+
        label(228,114,t('第 4 页 · 表 2','Page 4 · Table 2'));
    }else if(i===1){
      art=label(9,16,t('文字识别','OCR'),blue,12,'start')+label(9,79,t('视觉复核','Vision'),sea,12,'start');
      for(let n=0;n<3;n++){
        const x=9+n*45;
        art+=box(x,24,39,25,blue)+label(x+19.5,41,'P'+(n+1),blue);
        art+=box(x+45,87,39,25,sea)+label(x+64.5,104,'P'+(n+1),sea);
      }
      art+=path('M29 49L73 86M74 49L118 86M119 49L163 86',line)+
        path('M139 36H201V68H218M213 63L218 68L213 73')+path('M184 99H201V68',sea)+
        box(222,43,74,50,ink)+label(259,63,t('核对部件','Part +'),ink)+label(259,80,t('及版本','revision'),ink);
    }else{
      art=label(7,17,t('机器处理耗时中位数','Median processing time'),ink,12,'start')+
          label(292,17,'−51.4%',sea,14,'end');
      [100,48.6].forEach((value,k)=>{
        const y=36+k*46,c=k?sea:blue;
        art+=label(7,y+15,k?t('并行版','Parallel'):t('原版','Baseline'),ink,12,'start')+
          box(65,y,184,21,line)+box(65,y,1.84*value,21,c,true)+label(293,y+15,value,c,13,'end');
      });
    }
    plot(plate,`<svg viewBox="0 0 300 128" role="img" aria-label="${items[i][0]}">${art}</svg>`,'docReview',i);
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
    root.querySelector('figcaption').textContent=items[i][1];
  }
  buttons.forEach((b,i)=>b.onclick=()=>draw(reviewStep=i));
  draw(reviewStep);
  return ()=>dispose(plate);
}

export function mountChecks(section,t){
  const examples={
    assembly:[mountCadCheck,t('工程设计 · 交互算例','Engineering design · Interactive example'),
      t('参数化设计工作台','Parametric design workspace'),
      t('调整跨度、安装限高或载荷，求解器会重新筛选截面，计入端板自重，并同步更新三维装配与图纸。','Change the span, height limit or load. The solver selects a new section, includes both end plates in the weight check and updates the model and drawing.')],
    retrieval:[mountDocumentCheck,t('工程文档 · 流程与实测','Engineering documents · Benchmark'),
      t('怎样加快审读，又能追溯每个数值？','How can a faster review preserve the source of each value?'),
      t('读完一页就把需要核对的图表交给视觉模型，无需等整份文件识别完。重叠的是两类计算，工程师仍能点回原页，核对尺寸、单位和适用条件。','The pipeline sends each flagged figure to a vision model as soon as its page is ready. OCR moves on to the next page. Engineers can still open the source to verify dimensions, units and applicability.')],
    integration:[mountJointCheck,t('联合验收 · 模拟数据','Joint acceptance · Simulated data'),
      t('各单元达标率都是 95%，全系统呢？','Each unit passes 95% of checks. How often do all three pass?'),
      t('三个单元各有 5 次越限。比较「首尾相接」和「间隔出现」，同时达标率都是 85%，最长连续越限却从 15 个采样点缩短到 5 个。也可以模拟缺测，查看验收统计如何变化。','Each unit exceeds its limit five times in 100 samples. Compare adjacent and spaced intervals. Both give an 85% joint pass rate, yet the longest run out of range drops from 15 samples to five. Remove a reading to see how missing data affects the count.')],
    systems:[mountRecordCheck,t('并发写入 · 算例','Concurrent updates · Example'),
      t('迟到的读数还能写入吗？','Can a delayed reading still be recorded?'),
      t('读取设备时，批记录中的字段 A 为空。改变等待期间的人工操作，比较同一个读数返回后，系统如何处理空值、人工录入和已签字的记录。','Field A is blank when a batch record requests a reading. Change what the operator does while the request is pending to see which value the system keeps when the same reading arrives.')]
  };
  let current=null,cleanup;
  return {
    show(id){
      if(current===id)return;
      cleanup?.();cleanup=null;current=id;
      section.replaceChildren();
      const example=examples[id];
      section.hidden=!example;
      if(!example)return;
      const [mount,tag,title,body]=example;
      section.innerHTML=`<div class="check-intro"><span>${tag}</span><h3 id="check-title">${title}</h3>${body?'<p>'+body+'</p>':''}</div><div class="check-demo index-viz"></div>`;
      cleanup=mount(section.lastElementChild,t);
    },
    destroy(){cleanup?.();cleanup=null}
  };
}
