// A workflow uses the four labels in its gallery entry. The final state can
// be changed independently to inspect an exception, comparison or alternative.
function examples(t){
  return {
    workspace:t([
      '如何防止旧模型覆盖新设计？',
      '从两份规格中读出孔径，保留原文和版本号，便于回到尺寸的出处。',
      '先把 2.4 cm 换算成 24 mm。新图纸标注 30 mm，确认采用新版后再提交。',
      '两次建模可以并行。新版先完成，写回时检查修订号和任务租约。',
      '旧任务随后返回。即使计算成功，修订号也已过期，因此仍保留 30 mm 的模型。',
      '模拟租约过期','修订号虽然一致，执行节点的租约却已失效。结果暂不写回，等待有效任务完成。'
    ],[
      'Preventing stale results from overwriting a design',
      'Read the bore size from two specifications. Keep the source and revision with each value.',
      'Convert 2.4 cm to 24 mm. The new drawing says 30 mm, so the change needs confirmation before submission.',
      'Both jobs can run concurrently. The newer one finishes first. Check its revision and worker lease before saving.',
      'The older job finishes successfully, but its revision is stale. The 30 mm design stays in place.',
      'Expire the lease','The revision matches but the worker lease has expired. Hold the update until a valid job completes.'
    ]),
    generation:t([
      '逐句核对生成内容的出处',
      '从参考文档选出两段资料，保留段落编号。后续每条结论都要能回到这些资料。',
      '模型根据资料生成草稿。保留原稿，方便对照生成内容和作者已有的表述。',
      '检查每条引文。第二条只提到测试计划，无法证明测试已经通过。',
      '将“测试通过”改为“计划测试”，让结论与引文一致，保留修订记录。',
      '移除第二条引文','失去依据的句子留待复核，不自动补写结论。'
    ],[
      'Tracing a draft back to its sources',
      'Select two passages and keep their identifiers so each claim can be checked against its source.',
      'Draft alongside the original. The author can compare generated prose with the text already on the page.',
      'The second passage describes a planned test. It does not establish that the test passed.',
      'Change “test passed” to “test planned” and record the edit alongside the citation.',
      'Remove citation B','With its source missing, the second claim stays open for review.'
    ]),
    retrieval:t([
      '检索命中之后，还要核对版本',
      '按条款拆分文档，给每一段保留权限、版本和页码。相同文字可能出现在多个版本里。',
      '先排除过期或无权访问的版本，再按问题相关性对其余段落重排。',
      '回到候选段落所在的原页，核对适用范围和限定条件。只有一段完整支持当前回答。',
      '返回有证据支撑的结论，并附上原文位置。切换到证据缺失的情形，观察回答如何变化。',
      '移除有效证据','剩余段落要么版本过期，要么只覆盖部分条件。系统拒绝给出确定答案。'
    ],[
      'A match can be out of date',
      'Split the document into clauses. Retain access rules, revision and page number for each passage.',
      'Exclude expired and inaccessible versions first, then rerank the remaining passages by relevance.',
      'Compare the scope and exceptions on the original page. Only one passage supports the full answer.',
      'Return the supported conclusion with a page reference. Remove that passage to test abstention.',
      'Remove valid evidence','The remaining passages are outdated or incomplete. The system withholds an unsupported answer.'
    ]),
    vision:t([
      '同一帧，七条阶段描述',
      '固定输入帧和七条文本候选，分别用原始 CLIP 和适配后的模型检索。',
      '把图像和七条完整描述编码为向量，在同一模型内比较图文相似度。',
      '按相似度排序。示意帧的正确描述位于第三位，因此计入 Top-5，但不计入 Top-1。',
      '在同一批 184,578 帧上，Top-1 从 17.77% 提升到 51.55%，提高 33.78 个百分点。评估包含训练帧。',
      '对比 Top-5','同一批帧的 Top-5 从 83.96% 提升到 96.18%，提高 12.22 个百分点。结果不能直接外推到未见视频。'
    ],[
      'One frame, seven descriptions',
      'Use the same frame and seven candidate descriptions with the original and adapted CLIP models.',
      'Encode the frame and each sentence. Compare the image and text embeddings within each model.',
      'Rank by similarity. The correct phase ranks third in this example, a Top-5 hit and a Top-1 miss.',
      'Top-1 rose from 17.77% to 51.55%, a gain of 33.78 percentage points on 184,578 frames including training data.',
      'Compare Top-5','Top-5 rose from 83.96% to 96.18%, a gain of 12.22 points. This evaluation includes training frames and does not measure performance on unseen videos.'
    ]),
    efficiency:t([
      '量化之后，CPU 推理更快了吗？',
      '选择已经剪枝 50% 的 ResNet-18 作为基线，固定 CIFAR-10 分类任务和测试环境。',
      '仅对全连接层做动态 INT8 量化，保留其余层的计算方式，便于比较这一项变化。',
      '在相同测试集上，两种配置的准确率均为 81.6%。',
      '单次 CPU 推理由 2.438 ms 变为 2.605 ms，增加 0.167 ms。这个结果只适用于该次测试环境。',
      '对比准确率','准确率持平，但量化版没有降低这次测试的 CPU 延迟。'
    ],[
      'Did quantization speed up inference?',
      'Start with a 50% pruned ResNet-18. Use the same CIFAR-10 task and test environment for both runs.',
      'Apply dynamic INT8 quantization only to the fully connected layer. Leave the rest of the network unchanged.',
      'Both configurations reached 81.6% accuracy on the same test set.',
      'CPU latency rose from 2.438 to 2.605 ms per inference, an increase of 0.167 ms on this test system.',
      'Compare accuracy','Accuracy held steady, but quantization did not reduce CPU latency in this benchmark.'
    ]),
    alignment:t([
      '十点做预测，能用九点的样品吗？',
      '样品在 09:00 采集，结果在 11:00 发布。采样时刻和数据可用时刻分别记录。',
      '标出重复读数与缺测时段。保留原始记录，避免清洗后无法回查。',
      '把不同采样频率的信号放到同一时间轴，保留结果真正可见的时间。',
      '回放截止到 10:00 的预测。样品已经采集，但结果尚未发布，不能作为特征。',
      '推进至 11:00','结果现在已经发布，可以用于新预测。十点的历史输入保持原样。'
    ],[
      'Was the 9 am sample available at 10?',
      'The sample was taken at 09:00 and reported at 11:00. Record both times.',
      'Flag duplicate and missing readings without discarding the raw records.',
      'Align signals sampled at different rates. Keep the actual release time for each result.',
      'Replay the forecast at 10:00. The sample exists but its result has not been published, so it is excluded.',
      'Advance to 11:00','The published result can now enter a new forecast. The historical input at 10:00 stays unchanged.'
    ]),
    forecast:t([
      '预测为何错过了转折点？',
      '以完整试验或连续时段划分训练和验证数据，避免一个窗口横跨两组。',
      '只用预测起点以前的读数计算滚动特征。竖线右侧的数据暂时不可见。',
      '用虚线画出当时给出的多步预测。先固定这条曲线，再查看实测值。',
      '叠加后来取得的读数。实际曲线先转向，随后预测误差扩大，值得回看转折附近的输入。',
      '隐藏实测曲线','保留预测起点当时能看到的信息和原始预测，便于独立判断。'
    ],[
      'When did the forecast miss the turn?',
      'Hold out complete trials or contiguous periods. No window should straddle training and validation.',
      'Build rolling features from past readings only. Values beyond the vertical cutoff are still hidden.',
      'The dashed line shows the multi-step forecast as issued. Freeze it before examining later readings.',
      'Overlay the observations. The measured signal turns first and the gap widens. Inspect inputs around the turn.',
      'Hide observations','Revisit the original forecast using only the information available at the cutoff.'
    ]),
    decisions:t([
      '哪些方案符合约束？',
      '把调节成本和质量风险放在同一张图上。每个点代表一组候选策略，越靠左成本越低。',
      '先剔除超过风险上限的策略。低成本并不能抵消违反约束带来的风险。',
      '在离线仿真中加入扰动，检查原本达标的策略是否仍有足够余量。',
      '从扰动后仍满足约束的方案中选出成本最低的一项。图中是模拟候选集，没有接入生产控制。',
      '收紧风险上限','原选择越过了更低的风险线。满足约束的候选减少，最低可行成本随之上升。'
    ],[
      'Which options are worth comparing?',
      'Plot adjustment cost against quality risk. Each point represents a candidate policy. Lower cost lies to the left.',
      'Discard policies above the risk limit, even when they cost less.',
      'Add disturbances in an offline simulation and check which policies retain a safety margin.',
      'Among feasible policies after the disturbance, select the least costly. The candidates are simulated and do not control live equipment.',
      'Tighten the limit','The previous choice now breaches the limit. Fewer policies qualify, raising the lowest feasible cost.'
    ]),
    assembly:t([
      '改动孔径，检查轴孔配合',
      '以直径 24 mm 的轴为基准，先看孔与轴的中心线。图中尺寸仅用于演示。',
      '更新孔径后，按同轴约束重新定位配合面。轴径维持 24 mm。',
      '剖开装配体，比较孔径与轴径。孔径为 26 mm 时，单侧径向间隙为 1 mm。',
      '配合检查通过后，对照图纸、模型和物料清单的修订号，再提交签审。',
      '把孔径改为 22 mm','孔径小于轴径，单侧出现 1 mm 干涉。先处理冲突，再更新关联文件。'
    ],[
      'Checking fit after a bore change',
      'Start with a 24 mm shaft and the centerlines of the mating parts. Dimensions are illustrative.',
      'Update the bore and realign the mating faces about the same axis. Keep the shaft at 24 mm.',
      'Inspect the section. A 26 mm bore around a 24 mm shaft gives 1 mm radial clearance.',
      'With the fit verified, compare the revisions of the drawing, model and parts list before review.',
      'Use a 22 mm bore','The shaft exceeds the bore by 2 mm in diameter, producing 1 mm radial interference. Resolve it before releasing the files.'
    ]),
    graphics:t([
      '从车间外壳看到内部净距',
      '把设备和建筑轮廓放入同一坐标系，保留可单独开关的图层。',
      '隐藏外壳，观察设备分布。相同材质的静态几何可以合并绘制。',
      '切换到俯视图，沿通道检查遮挡。两台设备之间的距离现在可以直接比较。',
      '剖切穿过相邻单元的区域，标记最窄的通道，供布局评审。',
      '显示外壳','恢复外部轮廓，对照设备与厂房边界的位置。'
    ],[
      'From the shell to the aisle',
      'Place the building and machinery in a common coordinate system. Keep their layers independently visible.',
      'Hide the shell to reveal the layout. Static geometry with matching materials can be batched for rendering.',
      'Switch to plan view to inspect obstructions and compare the gap between two units.',
      'Cut through adjacent units and mark the narrow aisle for review.',
      'Show the shell','Restore the envelope to compare equipment positions with the building boundary.'
    ]),
    systems:t([
      '签核后的记录怎样更正？',
      '把设备读数和操作时间对齐，同一时刻的重复查询共用一次读取。',
      '按角色填报并签核，保留当时提交的原值。',
      '更正时新增一条记录，写明原因并保留原值。受影响的签核回到待复核状态。',
      '复核人对照两次记录后重新签名。原值、更正与签核仍可按时间回查。',
      '退回复核','记录重新进入待复核队列，之前的签名和修改理由仍保存在历史中。'
    ],[
      'Correcting a signed record',
      'Align readings and operator actions on a timeline. Coalesce duplicate requests for the same reading.',
      'Submit and sign the record under the assigned role. Preserve the original value.',
      'Append a correction with a reason. The affected sign-off returns to review.',
      'A reviewer compares both entries and signs again. The original value, correction and signatures remain traceable.',
      'Return for review','The record returns to review while earlier signatures and the reason for the change remain in the history.'
    ]),
    integration:t([
      '通信中断，还是正常时滞？',
      '把指令、设备应答和传感器读数放在同一条时间轴上，以发出指令的时刻为起点。',
      '应答已经到达，读数仍未变化。先核对应答时刻，再判断是否需要排查通信。',
      '在模拟器中重放相同输入。读数经过一段延迟后才发生变化。',
      '复测曲线与回放一致，记录这段响应延迟，作为后续回归测试的参照。',
      '模拟应答缺失','没有收到应答时，先检查通信链路。单凭读数不变还不能确定设备状态。'
    ],[
      'A lost message or a delayed response?',
      'Align command, acknowledgement and measurement traces at the instant the command is sent.',
      'The acknowledgement arrives before the reading changes. Check its timestamp before investigating the connection.',
      'Replay the input in a simulator. The measured response begins after a delay.',
      'The retest follows the replay. Record the lag as a reference for regression tests.',
      'Drop the acknowledgement','No acknowledgement arrives. Check the communication path first. A flat reading alone cannot establish device state.'
    ]),
    transfer:t([
      '连接中断后从哪里继续？',
      '建立连接并确认目标文件。接收端维护已写入的字节位置。',
      '模拟连接在传输途中断开。接收端保留已完成的部分和下一次写入位置。',
      '重新连接后，从记录的偏移量继续写入，避免重复传输已经收到的内容。',
      '接收完成后校验文件内容。进度到达末尾只是完成传输的条件之一。',
      '模拟校验失败','文件长度符合预期，但内容校验失败。保留异常记录，不能标记为完成。'
    ],[
      'Where should a transfer resume?',
      'Open the connection and identify the file. The receiver tracks the byte offset written to disk.',
      'Interrupt the stream partway through. Keep the received bytes and the offset of the next write.',
      'Reconnect at the saved offset to avoid resending completed segments.',
      'Verify file contents after the last byte arrives. A full progress bar alone cannot establish integrity.',
      'Simulate a mismatch','The length matches, but the content check fails. Record the error and withhold completion.'
    ]),
    deployment:t([
      '离线环境如何验收？',
      '核对现场计算资源与网络边界，确认安装和运行需要的依赖。',
      '把应用、模型和索引的版本写入清单，打包离线运行需要的文件。',
      '逐项比对安装版本，运行核心流程和中断恢复用例，并记录结果。',
      '把核验结果、未结事项和复测步骤交给维护团队，保存对应版本的清单。',
      '模拟索引版本不符','索引版本与清单不一致。先恢复匹配版本，再重复受影响的验收用例。'
    ],[
      'Acceptance in an offline environment',
      'Check hardware, connectivity and runtime dependencies at the installation site.',
      'Package the application, model and index with an explicit version manifest.',
      'Compare installed versions with the manifest. Exercise core operations and recovery after interruption.',
      'Hand over results, open items and retest instructions alongside the matching manifest.',
      'Change the index version','The index no longer matches the manifest. Restore the matching version and repeat the affected checks.'
    ]),
    immersive:t([
      '一次拿取怎样变成画面反馈',
      '读取手柄指向与扳机输入，检查射线是否命中可以拿取的物品。',
      '将选中物品挂到手柄坐标系下。手柄移动时，物品跟随更新。',
      '更新视图和物体变换，检查头显中的位置是否与拿取动作一致。',
      '将两件材料放入指定区域，核对合成结果和手柄反馈是否同时出现。',
      '移开一件材料','合成条件没有满足，保留原有材料并等待下一次操作。'
    ],[
      'From controller input to visual feedback',
      'Read the controller ray and trigger. Check whether the ray hits a grabbable object.',
      'Attach the object to the controller transform so it follows the hand.',
      'Update the camera and object transforms. Compare the displayed pose with the grab.',
      'Place two components in the target zone. Check the combined object and the feedback in the headset.',
      'Move a part away','The combination rule is no longer satisfied. Keep both components available for another attempt.'
    ])
  };
}

// Diagrams use a stable drawing surface and the current palette, including
// non-colour cues for acceptance, warnings, missing data and comparisons.
function draw(id,n,alt,t){
  const a='var(--accent)',ink='var(--text)',muted='var(--muted)',line='var(--line)',bg='var(--surface)',tint='var(--accent-soft)',warn='var(--flag)';
  const many=(k,draw)=>Array.from({length:k},(_,i)=>draw(i)).join('');
  const path=(d,c=ink,w=2,dash='',fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" fill="'+fill+'"/>';
  const L=(x,y,X,Y,c,w,d)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,d);
  const text=(x,y,s,c=ink,align='middle',size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
  const box=(x,y,w,h,c=line,f=bg,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.5"/>';
  const dot=(x,y,r=5,c=a,f=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>';
  const point=(x,y,s,c=a)=>dot(x,y,13,c,bg)+text(x,y+6,s,c);
  const arrow=(x,y,X,c=a)=>L(x,y,X,y,c)+path('M'+(X-6)+' '+(y-5)+'l6 5-6 5',c);
  const state=(x,y,on)=>point(x,y,on?'✓':'×',on?a:warn);
  const label=(x,y,w,s,on)=>box(x,y,w,34,on?a:line,on?tint:bg,5)+text(x+w/2,y+23,s,on?a:muted);
  const pair=(labels,vals,max,suffix,mark)=>many(2,i=>{
    const y=50+84*i,c=i?a:muted;
    return text(25,y,labels[i],c,'start',18)+text(435,y,vals[i]+suffix,ink,'end',21)+
      box(25,y+16,410,13,line,line,3)+box(25,y+16,410*vals[i]/max,13,c,c,3);
  })+text(230,192,mark,muted);
  function cube(x,y,w,h,z,active=true){
    const c=active?a:muted;
    return path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c,1.8,'',active?tint:bg)+
      path('M'+x+' '+y+'l'+z+' -'+z/2+'h'+w+'l-'+z+' '+z/2+'z',c,1.8,'',bg)+
      path('M'+(x+w)+' '+y+'l'+z+' -'+z/2+'v'+h+'l-'+z+' '+z/2+'z',c,1.8,'',active?tint:bg);
  }
  let art='';
  switch(id){
    case 'workspace':{
      const start=t('查阅','Source'),ok=t('已确认','Confirmed');
      if(n<2)art=label(20,36,135,n?'24 mm':'2.4 cm',false)+label(20,128,135,'30 mm',true)+
        path('M155 53H190L230 98 190 145H155',muted,2)+arrow(230,98,285)+box(290,68,150,60,a,tint)+
        text(365,105,n?ok:start,a)+text(86,24,'REV A',muted)+text(86,117,'REV B',a)+
        (n?point(230,98,'!',warn):dot(230,98));
      else art=text(132,24,t('任务进度','Job timeline'),muted)+L(81,36,334,36,line)+
        many(2,i=>{
          let y=85+70*i,x=i?156:82,X=i?260:n===3?324:212,wait=!i&&n===2,good=i&&!alt;
          return text(12,y+5,i?'30 mm':'24 mm',ink,'start')+L(x,y,X,y,i?a:muted,5)+dot(x,y,4,i?a:muted)+
            (wait?point(X,y,'…'):state(X,y,good))+text(449,y+5,wait?t('建模中','Running'):good?t('保留','Saved'):i?t('租约过期','Expired'):t('旧版本','Stale'),good?a:wait?muted:warn,'end');
        });
      break;
    }
    case 'generation':{
      for(let i=0;i<2;i++){
        let y=34+i*80,c=alt&&i?line:a;
        art+=box(15,y,117,55,c,bg)+text(32,y+24,'AB'[i],c,'start',18)+L(56,y+18,117,y+18,c,3)+L(31,y+37,101,y+37,c,3);
        if(n&&!alt||n&&!i)art+=L(132,y+27,215,y+27,i&&n===2?warn:a,2,'4 5');
      }
      art+=box(205,18,238,166,muted)+text(223,45,t('草稿','Draft'),muted,'start')+L(222,56,426,56,line);
      if(n)art+=text(223,85,t('条件已确认','Scope confirmed'),ink,'start')+text(223,142,n===3?(alt?t('待复核','Review needed'):t('计划测试','Test planned')):t('测试通过','Test passed'),n===2||alt?warn:ink,'start');
      if(n>1)art+=state(411,80,true)+state(411,137,n===3&&!alt);
      break;
    }
    case 'retrieval':{
      const sort=n?[1,2,0]:[0,1,2];
      art+=many(3,i=>{
        let j=sort[i],y=17+i*60,hit=j===1&&!alt,c=n?(hit?a:muted):muted;
        let status=n===0?'§ '+[4,8,6][j]:j===0?t('已过期','Expired'):j===2?t('部分相关','Partial'):alt?t('已移除','Removed'):t('现行','Current');
        return label(16,y,94,'P. '+[12,24,37][j],!!(n&&hit))+text(132,y+23,status,c,'start')+(n&&hit?path('M237 '+(y+17)+'H265V98H302',a,2.5,'5 4'):'');
      });
      art+=box(294,54,154,91,alt?warn:line)+text(371,83,t('引用来源','Citation'),muted)+text(371,120,n<2?'—':alt?t('拒答','Abstain'):'P. 24  § 8',alt?warn:a,'middle',19);
      if(n===3)art+=state(369,171,!alt);
      break;
    }
    case 'vision':{
      if(n===3){art=pair(['CLIP',t('适配后','Adapted CLIP')],alt?[83.96,96.18]:[17.77,51.55],100,'%',alt?'Top-5':'Top-1');break}
      art+=box(16,47,126,96,muted)+path('M17 121L59 76 86 103 109 82 141 121',a)+dot(101,69,7)+text(79,172,t('关键帧','Frame'),muted);
      if(n)art+=arrow(149,96,181)+many(9,i=>box(193,39+13*i,30,8,a,i%3?tint:a,1));
      for(let i=0;i<7;i++){
        let y=15+i*26,c=n===2&&i===2?a:muted;
        art+=text(285,y+10,n===2?i+1:String.fromCharCode(65+i),c)+L(308,y+4,308+(n===2?114-i*13:65+(i*19%51)),y+4,c,6);
        if(n===2&&i===2)art+=state(439,y+4,true);
      }
      break;
    }
    case 'efficiency':{
      if(n>=2){const acc=n===2||alt;art=pair([t('仅剪枝','Pruned'),t('剪枝 + INT8','Pruned + INT8')],acc?[81.6,81.6]:[2.438,2.605],acc?100:3,acc?'%':' ms',acc?(alt?'CIFAR-10 · Δ 0 pp':'CIFAR-10'):'CPU');break}
      for(let j=0;j<3;j++){
        let x=30+j*156;art+=many(16,i=>box(x+i%4*22,51+Math.floor(i/4)*22,16,16,i%2?line:a,i%2?bg:j===2&&n?a:tint,2));
        if(j<2)art+=arrow(x+95,92,x+139,muted);
        art+=text(x+42,168,j===2?(n?'FC · INT8':'FC · FP32'):j?'ResNet':'50%',j===2&&n?a:muted);
      }break;
    }
    case 'alignment':{
      const cut=alt?398:232;
      art+=many(3,i=>{const x=66+i*166;return text(x,28,(9+i).toString().padStart(2,'0')+':00',muted)+L(x,44,x,169,line,1.5,'4 5')});
      art+=L(66,86,398,86,a,2,'5 6')+dot(66,86)+dot(398,86,6,a,alt?a:bg)+text(66,67,t('采样','Sample'))+text(398,67,t('发布','Release'));
      if(n>=1)art+=many(9,i=>dot(66+i*41.5,136,4,i===3?warn:muted,i===3?bg:muted))+dot(n===1?158:149,136,4,n===1?warn:muted);
      if(n>=2)art+=L(cut,39,cut,161,a,2.5)+(n===3?state(398,136,alt):'');
      art+=text(230,192,n<2?t('采样与发布','Sample and release'):n===2?t('回放起点 10:00','Replay at 10:00'):alt?t('结果可用','Available'):t('结果未发布','Not yet available'),n===3&&!alt?warn:a);
      break;
    }
    case 'forecast':{
      art+=many(4,i=>L(20,25+i*40,440,25+i*40,line,1))+L(213,12,213,161,muted,1.4,'5 5')+path('M20 124L40 98 60 114 79 86 99 91 120 70 138 84 155 62 175 77 193 57 213 64',ink,3);
      if(n===1)art+=box(122,37,91,106,a,'none',4);
      if(n>=2)art+=path('M213 64L235 54 254 57 274 47 294 36 315 32 335 37 355 53 376 55 395 68 415 66 438 85',a,3,'6 6');
      if(n===3&&!alt)art+=path('M213 64L235 53 254 60 274 45 294 69 315 80 335 77 355 93 376 113 395 101 415 107 438 124',ink,3)+dot(274,45,6,warn,bg);
      if(alt)art+=dot(213,64,11,a,'none');
      art+=dot(213,64,4)+text(20,187,t('历史','History'),ink,'start')+text(213,187,t('预测起点','Cutoff'),muted)+text(440,187,t('预测','Forecast'),a,'end');break;
    }
    case 'decisions':{
      const cap=alt?124:89;
      art=path('M45 18V163H440',muted,1.7)+text(52,24,t('风险','Risk'),muted,'start')+text(441,191,t('成本','Cost'),muted,'end');
      if(n)art+=L(45,cap,439,cap,warn,1.5,'6 5')+text(434,cap-9,t('上限','Limit'),warn,'end');
      const rows=[42,75,98,121,119,149];
      art+=many(6,i=>{let x=79+i*60,y=rows[i]-(n>=2?[3,10,16,9,8,5][i]:0),ok=!n||y>=cap;
        return (n>=2?L(x,rows[i],x,y,muted,2):'')+dot(x,y,6,ok?a:muted,ok?a:bg)+(n===3&&i===(alt?5:3)?dot(x,y,14,a,'none'):'')+text(x,185,String.fromCharCode(65+i),muted);
      });break;
    }
    case 'assembly':{
      const hole=n===0?48:alt?44:52;
      const gap=hole-48,c=gap<0?warn:a;
      art+=dot(115,95,80,muted,tint)+dot(115,95,hole,c,bg)+dot(115,95,48,ink,'none')+
        L(23,95,207,95,muted,1,'8 4')+L(115,4,115,186,muted,1,'8 4');
      if(n>=2)art+=path('M156 68L231 16H421M156 121L231 168H421',line,1.5,'4 4')+
        box(245,24,174,48-gap*4,c,tint,1)+box(245,72,174,78,ink,bg,1)+
        (gap<0?box(246,72,172,16,warn,warn,1):'')+text(332,47,t('孔壁','Bore'),ink)+text(332,120,t('轴','Shaft')+' Ø24')+
        text(332,191,alt?t('干涉 1 mm','Interference 1 mm'):t('间隙 1 mm','Clearance 1 mm'),c);
      else art+=label(237,50,195,t('轴','Shaft')+'  Ø24 mm',false)+label(237,109,195,t('孔','Bore')+'  Ø'+(hole/2)+' mm',n===1);
      if(n===3)art+=state(208,29,!alt);
      break;
    }
    case 'graphics':{
      if(n<=1||alt){
        art=path('M33 128L170 50 425 106 285 184Z',muted,2,'',bg)+cube(95,98,75,32,40)+cube(210,128,69,30,44)+cube(262,82,73,28,41,false);
        if(n===0||alt)art+='<g opacity=".75">'+path('M33 63L170 4 425 58 285 121Z',a,2,'',tint)+path('M33 63V128L285 184V121L425 58V106L285 184',a,2)+'</g>';
        if(alt)art+=path('M33 128L285 184 425 106',a,3,'5 5');
      }else{
        art=box(24,15,412,153,muted,bg,1)+many(6,i=>box([42,199,317][i%3],i<3?31:103,[96,63,94][i%3],46,a,tint,2));
        if(n===3)art+=L(15,54,445,54,warn,2,'6 4')+path('M138 87L199 87m-7-5 7 5-7 5M145 82l-7 5 7 5',a,2)+text(168,193,t('通道净距','Aisle width'),a);
      }break;
    }
    case 'systems':{
      let states=t(['读数','签核','更正','复核'],['Reading','Signed','Edited','Review']);
      for(let i=0;i<4;i++){
        let y=29+46*i,on=i<=n,c=on?a:line;
        if(i)art+=L(34,y-37,34,y-9,c);
        art+=dot(34,y,6,c,on?c:bg)+text(60,y+5,states[i],on?ink:muted,'start');
        if(on)art+=box(170,y-18,267,36,c,bg)+text(188,y+5,i===0?'A · 09:00':i===1?'A · 09:10':i===2?'A → B · 09:15':alt?t('待复核','Review pending'):t('已复签','Signed again'),i===3&&alt?warn:a,'start')+text(420,y+5,i===2?'Δ':i===3&&alt?'…':'✓',a,'end');
      }break;
    }
    case 'integration':{
      const names=t(['指令','应答','读数'],['Command','ACK','Reading']);
      art+=many(3,i=>{
        let y=49+i*53;
        return text(10,y-5,names[i],ink,'start')+L(104,y,445,y,line,1)+(i===0?path('M107 49H162V22H442',a,3):
          i===1&&!alt?path('M107 102H202V76H229V102H442',ink,3):i===2&&n>1&&!alt?path('M107 155H272C316 155 300 122 365 125H442',a,3):L(107,y,442,y,muted,2,'5 5'));
      });
      art+=L(162,15,162,170,muted,1,'4 4');
      if(n>0)art+=alt?point(202,90,'?',warn):L(202,53,202,171,muted,1,'4 4')+dot(202,76);
      if(n>=2&&!alt)art+=L(272,95,272,171,muted,1,'4 4')+dot(272,155);
      if(n===3&&!alt)art+=path('M107 160H272C316 160 298 126 365 130H442',muted,2,'5 4');
      art+=text(275,194,t('时间','Time')+'  →',muted);break;
    }
    case 'transfer':{
      art=label(16,17,129,t('发送端','Sender'),true)+label(315,17,129,t('接收端','Receiver'),n>0)+
        (n===1?L(157,34,302,34,warn,2,'6 6')+point(230,34,'×',warn):arrow(157,34,302));
      art+=many(12,i=>{let done=i<[0,5,9,12][n],c=alt&&i===8?warn:done?a:line;return box(21+i*35,86,30,47,c,done?c:bg,3)});
      if(n===1||n===2)art+=path('M194 74v75',warn,2)+text(194,177,t('恢复位置','Saved offset'),warn);
      if(n===3)art+=state(147,170,!alt)+text(171,176,alt?t('内容不符','Mismatch'):t('校验通过','Verified'),alt?warn:a,'start');
      if(!n)art+=text(230,176,t('等待传输','Ready to send'),muted);break;
    }
    case 'deployment':{
      const names=t(['应用','模型','索引'],['Application','Model','Index']);
      art=text(190,27,t('清单','Manifest'),muted)+text(316,27,t('现场','Installed'),muted);
      art+=many(3,i=>{
        const y=i*52+46,err=alt&&i===2;
        return text(13,y+22,names[i],ink,'start')+label(147,y,86,n?'v'+(i+2):'—',n>0)+arrow(248,y+17,270,muted)+label(276,y,84,n<2?'—':'v'+(err?3:i+2),n===2)+(n===3?state(415,y+17,!err):'');
      });break;
    }
    case 'immersive':{
      const x=[180,236,304,324][n],y=[113,66,107,115][n];
      art=path('M82 164L222 84 432 120 291 196Z',line,1.5,'',bg)+path('M34 81q-9-14 8-24l27-12q18-5 27 9l6 14q6 12-10 22l-8 4-20 39-17-3 6-35Z',ink,2,'',tint)+dot(77,66,6);
      art+=L(99,64,x+15,y,a,2,'5 6')+box(276,72,139,88,muted,'none',10);
      if(n===3&&!alt)art+=cube(315,93,50,52,31)+state(406,65,true);
      else art+=cube(x,y,34,32,18)+cube(alt?210:358,120,29,24,16,false);
      if(n===2)art+=path('M289 36H263V62M390 36H416V62',a,2);
      if(alt)art+=point(406,65,'!',warn);break;
    }
  }
  return '<svg viewBox="0 0 460 204" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
}

const progress=new Map();
const pad=n=>String(n).padStart(2,'0');
export function diagrams(t,stories){
  const shortNames={workspace:'LLM workspace',generation:'LLM generation',retrieval:'Citation checks',vision:'Visual retrieval',efficiency:'Compression',alignment:'Data alignment',forecast:'Forecasting',decisions:'Simulation',assembly:'Assembly checks',graphics:'3D workshop',systems:'Batch records',integration:'Integration',transfer:'File transfer',deployment:'Deployment',immersive:'Graphics & VR'};
  const options=stories.map(([id,title],i)=>'<option value="'+i+'">'+pad(i+1)+'  '+t(title[0],shortNames[id]||title[1])+'</option>').join('');
  return `<section class="flow-lab" id="project-studies" translate="no" aria-labelledby="study-head">
    <header class="flow-header">
      <h2 id="study-head">${t('交互图解','Interactive workflow')}</h2>
      <div class="flow-picker">
        <button type="button" data-skip="-1" aria-label="${t('上一个项目','Previous project')}">←</button>
        <select aria-label="${t('选择图解项目','Select project')}">${options}</select>
        <button type="button" data-skip="1" aria-label="${t('下一个项目','Next project')}">→</button>
      </div>
    </header>
    <div class="flow-steps" role="group" aria-label="${t('切换流程步骤','Workflow steps')}">
      ${[0,1,2,3].map(i=>'<button type="button" data-step="'+i+'"><small>'+pad(i+1)+'</small><span></span></button>').join('')}
    </div>
    <div class="flow-stage">
      <div class="flow-copy">
        <h3></h3><p aria-live="polite"></p>
        <div class="flow-actions"><button type="button" data-advance></button><button type="button" data-compare></button></div>
      </div>
      <figure class="flow-plot"><div class="flow-art"></div><figcaption></figcaption></figure>
    </div>
  </section>`;
}
export function mountDiagrams(root,t,stories){
  const entries=examples(t),$=s=>root.querySelector(s),opts=$('select');
  const steps=Array.from(root.querySelectorAll('[data-step]'));
  let id,stage=0,alt=false;
  function update(){
    const info=entries[id];
    progress.set(id,[stage,alt]);
    steps.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===stage)));
    $('.flow-copy h3').textContent=info[0];
    $('.flow-copy p').textContent=info[alt?6:stage+1];
    $('[data-advance]').textContent=stage<3?t('下一步 →','Next step →'):t('从头查看 ↺','Restart ↺');
    $('[data-compare]').textContent=alt?t('返回原结果','Original result'):info[5];
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    $('.flow-art').innerHTML=draw(id,stage,alt,t);
    const note=id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'&&stage>=2?t('CIFAR-10 · 公开实验结果','CIFAR-10 · Published benchmark'):
      id==='decisions'||id==='forecast'?t('模拟数据 · 离线演示','Simulated data · Offline example'):t('流程示意','Illustrative example');
    $('figcaption').textContent=note;
  }
  const set=(i,state=false)=>{stage=i;alt=state;update()};
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i);
    btn.onkeydown=e=>{
      const idx={Home:0,End:3,ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4}[e.key];
      if(idx===undefined)return;
      e.preventDefault();steps[idx].focus({preventScroll:true});set(idx);
    };
  });
  $('[data-advance]').onclick=()=>set((stage+1)%4);
  $('[data-compare]').onclick=()=>set(3,!alt);
  function select(i){
    const before=root.getBoundingClientRect().top;
    const index=(i+stories.length)%stories.length;
    root.closest('.work-catalog').querySelector('[data-work="'+index+'"]').click();
    history.replaceState(history.state,'','#projects/'+stories[index][0]+'/flow');
    // Different summaries can have different heights. Keep the controls still.
    const delta=root.getBoundingClientRect().top-before;
    if(delta)scrollBy({top:delta,behavior:'instant'});
  }
  opts.onchange=()=>select(+opts.value);
  root.querySelectorAll('[data-skip]').forEach(el=>el.onclick=()=>select(+opts.value+Number(el.dataset.skip)));
  return (entry,index)=>{
    id=entry[0];opts.value=String(index);root.dataset.project=id;
    [stage,alt]=progress.get(id)||[0,false];
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update();
  };
}
