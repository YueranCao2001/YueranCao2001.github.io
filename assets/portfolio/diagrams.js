// A workflow uses the four labels in its gallery entry. The final state can
// be changed independently to inspect an exception, comparison or alternative.
function examples(t){
  return {
    workspace:t([
      '如何防止旧模型覆盖新设计？',
      '从两份规格中读出孔径，保留原文和版本号，便于回到尺寸的出处。',
      '先把 2.4 cm 换算成 24 mm。新图纸标注 30 mm，确认采用新版后再提交。',
      'A、B 两版的建模任务并行运行。B 版先完成，修订号和任务租约都有效，系统保存了 30 mm 的模型。',
      '旧任务随后返回。即使计算成功，修订号也已过期，因此仍保留 30 mm 的模型。',
      '模拟租约过期','修订号虽然一致，执行节点的租约却已失效。结果暂不写回，等待有效任务完成。'
    ],[
      'Preventing stale results from overwriting a design',
      'Read the bore size from two specifications. Keep the source and revision with each value.',
      'Convert 2.4 cm to 24 mm. The new drawing says 30 mm, so the change needs confirmation before submission.',
      'Both jobs run in parallel. Revision B finishes first. Its revision and lease are valid, so the 30 mm model is saved.',
      'The older job finishes successfully, but its revision is stale. The 30 mm design stays in place.',
      'Expire the lease','The revision matches but the worker lease has expired. Hold the update until a valid job completes.'
    ]),
    generation:t([
      '逐句核对生成内容的出处',
      '两段原文分别说明了已确认的范围和计划中的测试。用 A、B 标记出处，方便逐句核对。',
      '草稿引用 A 说明范围已确认，引用 B 声称测试已经通过。保留原文，逐句比对这两项结论。',
      '检查每条引文。第二条只提到测试计划，无法证明测试已经通过。',
      '将“测试通过”改为“计划测试”，让结论与引文一致，保留修订记录。',
      '移除第二条引文','失去依据的句子留待复核，不自动补写结论。'
    ],[
      'Tracing a draft back to its sources',
      'Passage A confirms the scope. Passage B describes a planned test. Keep both IDs to trace each claim.',
      'The draft cites A for the agreed scope and B for a claim that the test passed. Compare both claims with the originals.',
      'The second passage describes a planned test. It does not establish that the test passed.',
      'Change “test passed” to “test planned” and record the edit alongside the citation.',
      'Remove citation B','With its source missing, the second claim stays open for review.'
    ]),
    retrieval:t([
      '检索命中之后，还要核对版本',
      '按条款拆分文档，给每一段保留权限、版本和页码。相同文字可能出现在多个版本里。',
      '第 12 页的条款已过期，第 41 页无权访问。其余两段按相关性重排，第 24 页排在首位。',
      '第 37 页只标出了装配图里的零件 B。要确认它用哪种螺栓，还需查看第 24 页第 8 条的规格说明。',
      '第 24 页第 8 条明确写着零件 B 使用 M8 螺栓。移除这一条，检查系统在证据不足时会不会猜测规格。',
      '移除有效证据','装配图只标出了零件 B。其余资料已过期或无权读取，无法从有效证据中确认螺栓规格。'
    ],[
      'A match can be out of date',
      'Split the document into clauses. Retain access rules, revision and page number for each passage.',
      'Exclude page 12 because it is outdated and page 41 because access is restricted. Page 24 ranks ahead of page 37.',
      'The drawing on page 37 identifies part B. Only clause 8 on page 24 specifies which bolt it takes.',
      'Clause 8 on page 24 specifies an M8 bolt for part B. Remove the clause to test how the system handles missing evidence.',
      'Remove valid evidence','The drawing identifies part B but omits the bolt size. With the other sources expired or restricted, the system cannot verify a size.'
    ]),
    vision:t([
      '同一帧，七条阶段描述',
      '同一帧手术画面对应七条候选描述。示例中，标注的正确答案是 D。比较两种模型时，图像和候选文本保持一致。',
      '把图像和七条完整描述编码为向量，在同一模型内比较图文相似度。',
      '按图文相似度排序后，正确描述 D 排在第三位。只看第一名会漏掉它，取前五名就能命中。',
      '在同一批 184,578 帧上，Top-1 从 17.77% 提升到 51.55%，提高 33.78 个百分点。评估包含训练帧。',
      '对比 Top-5','同一批帧的 Top-5 从 83.96% 提升到 96.18%，提高 12.22 个百分点。结果不能直接外推到未见视频。'
    ],[
      'One frame, seven descriptions',
      'In this example, D is the annotated match. Both models receive the same surgical frame and the same seven descriptions.',
      'Encode the frame and each sentence. Compare the image and text embeddings within each model.',
      'Description D ranks third by similarity. It counts as a Top-5 hit and a Top-1 miss.',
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
      '样品在 09:00 采集，结果在 11:00 发布。采样时间和结果可用时间相差两小时。',
      '同一时刻出现两条记录，另一个时刻却没有读数。分别标记重复与缺测，保留原始数据。',
      '把两路采样频率不同的信号放到同一时间轴。化验结果按发布时间对齐，不能提前记在采样时刻。',
      '回放 10:00 的预测。此时已有采样记录，但化验结果尚未发布，不能作为输入。',
      '推进至 11:00','化验结果现在可以用于新预测。回看 10:00 的输入，这条结果仍然排除在外。'
    ],[
      'Was the 9 am sample available at 10?',
      'The sample was collected at 09:00. The lab released the result two hours later, at 11:00.',
      'Two readings share a timestamp. Another reading is missing. Flag both issues and retain the raw records.',
      'Align two signals sampled at different rates. Place the lab result at release time, not collection time.',
      'Replay the 10:00 forecast. The sample had been collected, but the result was unavailable and must be excluded.',
      'Advance to 11:00','The new forecast can use the result. The 10:00 replay still excludes it.'
    ]),
    forecast:t([
      '预测在哪一步错过了转折？',
      '沿时间轴对齐两路读数，再按连续时段划分训练集与验证集。两边的取数窗口不能跨过分界线。',
      '在验证时段选定预测起点。只用框内已有的读数计算滚动特征，起点右侧的实测值暂时隐藏。',
      '从预测起点向后推演。蓝色虚线连接每一步的预测值，回放前先固定这条曲线。',
      '叠加后续实测值。实测值在第 3 步达到峰值，预测值到第 5 步才见顶，期间两条曲线迅速分离。',
      '隐藏后续实测值','只保留当时可见的历史读数和原始预测。虚线上的峰值仍在第 5 步。'
    ],[
      'When did the forecast miss the turn?',
      'Align both signals in time. Hold out a continuous period for validation and keep each window on its own side of the split.',
      'Set a cutoff within the validation period. Use only the highlighted readings to compute rolling features. Later observations remain hidden.',
      'The blue dots mark successive predictions. Freeze the dashed forecast line before replaying the observations.',
      'The observed signal peaks at step 3. The forecast peaks at step 5. The gap widens sharply between those two steps.',
      'Hide later readings','Review the history and original forecast without later observations. The predicted peak remains at step 5.'
    ]),
    decisions:t([
      '哪些方案符合约束？',
      '横轴表示调节成本，纵轴表示质量风险。六个点分别代表六组模拟策略，越靠左成本越低。',
      '加上风险上限。A 和 B 超出上限，暂时保留 C 至 F 四个方案。',
      '加入工况扰动，空心点表示扰动前的位置。方案 C 越过风险线，剩下 D、E、F 三个可行方案。',
      '在扰动后仍达标的方案中，D 最靠左，调节成本最低。这里只比较离线模拟结果。',
      '收紧风险上限','新的风险上限更低，D 和 E 不再达标。只剩成本更高的 F 符合要求。'
    ],[
      'Which options meet the risk limit?',
      'Plot six simulated policies against adjustment cost and quality risk. Lower-cost options lie farther left.',
      'Apply the risk limit. A and B exceed it, leaving four candidates from C to F.',
      'Simulate a disturbance. Hollow markers show the original positions. C crosses the limit, leaving D, E and F feasible.',
      'D is the leftmost feasible point after the disturbance. It has the lowest adjustment cost in this offline simulation.',
      'Tighten the limit','D and E exceed the new, lower risk limit. Only the more expensive F remains feasible.'
    ]),
    assembly:t([
      '改动孔径，检查轴孔配合',
      '轴径和孔径初始均为 24 mm，两条中心线重合。图中尺寸仅用于演示。',
      '将孔径从 24 mm 改为 26 mm。轴径保持 24 mm，同轴约束使孔和轴仍共用一条轴线。',
      '放大配合面的剖面。孔径与轴径相差 2 mm，单侧径向间隙为 1 mm。',
      '配合检查通过。逐项对照三维模型、计算书、图纸和物料清单，确认修订号均为 B，再提交签审。',
      '把孔径改为 22 mm','孔径比轴径小 2 mm，单侧产生 1 mm 干涉。暂停签审，先解决配合冲突。'
    ],[
      'Checking fit after a bore change',
      'Start with a 24 mm shaft and a 24 mm bore on the same centerline. All dimensions are illustrative.',
      'Increase the bore from 24 to 26 mm. A concentric constraint keeps the bore aligned with the unchanged 24 mm shaft.',
      'Inspect the magnified section. The 2 mm difference in diameter gives 1 mm radial clearance.',
      'The fit passes. Check that the model, calculations, drawing and parts list all carry revision B before submitting for review.',
      'Use a 22 mm bore','The bore is 2 mm smaller than the shaft. The resulting 1 mm radial interference puts the review on hold.'
    ]),
    graphics:t([
      '从车间外壳看到内部净距',
      '把车间外壳与三台设备放在同一坐标系中。外壳和设备分属两个图层。',
      '关闭外壳图层，露出三台设备。中间的设备更高，两侧分别留有通道。',
      '切换到俯视图。沿穿过三台设备的 A–A 线剖切，对比两处通道的净距。',
      '查看 A–A 剖面。左侧通道较窄，双向箭头标出了两台设备之间需要复核的净距。',
      '显示车间外壳','在同一剖面恢复墙体与屋顶，检查设备与建筑边界的关系。中间设备上方的净空最小。'
    ],[
      'From the shell to the aisle',
      'Position three units and the workshop shell in a shared coordinate system. The shell and equipment occupy separate layers.',
      'Hide the shell. The taller middle unit has an aisle on each side.',
      'Switch to plan view. The A–A cutting line crosses all three units and both aisles.',
      'Inspect section A–A. The left aisle is narrower. The double arrow marks the clearance to review between the two units.',
      'Show the shell','Restore the walls and roof in the same section. The middle unit has the least overhead clearance.'
    ]),
    systems:t([
      '签核后的记录怎样更正？',
      '两位操作员同时刷新 09:00 的读数。系统只查询一次，两人看到的原始值都是 B。',
      '对照原始读数 B，发现操作员在批记录中误填了 A。该记录已经签核，不能直接覆盖。',
      '追加更正记录，将 A 改为 B，注明“录入错误”。原值和首次签名保留，更正项等待复核。',
      '复核人确认更正值 B 与原始读数一致，重新签名。沿时间轴仍能查到原值 A 和更正原因。',
      '退回复核','更正项退回复核队列。原始读数、首次签名和修改理由均保留，修订值尚未获批。'
    ],[
      'Correcting a signed record',
      'Two operators refresh the 09:00 reading together. A single query returns B to both.',
      'The operator entered A instead of B in the batch record. The entry has already been signed and cannot be overwritten.',
      'Append a correction from A to B and record the entry error. The first signature stays on file while the change awaits review.',
      'The reviewer checks B against the source and signs again. The timeline retains A and the reason for the change.',
      'Return for review','The correction is back in review. The source reading, first signature and reason remain on file. The revised value is still pending.'
    ]),
    integration:t([
      '通信中断，还是正常时滞？',
      '以发出指令的时刻为零点，把设备应答和传感器读数对齐到同一条时间轴。',
      '设备已应答，传感器读数仍保持不变。应答只能说明指令已收到，不能说明响应已经完成。',
      '在模拟器里重放指令。读数在应答之后才开始变化，两条竖线之间是这段时滞。',
      '叠加现场复测与模拟回放的曲线。两次读数开始变化的时刻一致，可作为回归测试的参照。',
      '模拟应答缺失','没有收到应答，读数也没有变化。先检查通信链路。仅凭读数不变，无法判断设备状态。'
    ],[
      'A lost message or a delayed response?',
      'Set time zero at the command edge. Align the acknowledgement and sensor traces to that instant.',
      'The device has acknowledged the command, but the reading is still flat. The reply confirms receipt, not completion.',
      'Replay the command in a simulator. The gap between the two guides shows the delay from acknowledgement to the first change in the reading.',
      'Overlay the field retest on the simulation. Both readings start changing at the same time. Use that timing as a regression check.',
      'Drop the acknowledgement','There is no reply and the reading stays flat. Check the communication path first. The reading alone cannot establish the device state.'
    ]),
    transfer:t([
      '连接中断后从哪里继续？',
      '连接建立后，两端核对目标文件。图中用 12 KiB 的示例文件演示，每格代表 1 KiB，接收端从字节 0 开始写入。',
      '收到前 5 格时连接中断。接收端保留已写入的内容，记下下一个字节的偏移量 5,120。',
      '重连后从偏移量 5,120 处续传。前 5 格直接沿用，新收到的 4 格接在后面。',
      '12 格全部到齐，再核对文件长度和内容。两项都一致，接收端才确认完成。',
      '模拟校验失败','两端文件长度一致，但第 9 格的内容不同。校验未通过，保留异常记录，不标记完成。'
    ],[
      'Where should a transfer resume?',
      'Both ends identify the same sample file. Each block represents 1 KiB of a 12 KiB file. The receiver starts writing at byte zero.',
      'The connection drops after five blocks. Keep those bytes and save the next write offset of 5,120 bytes.',
      'Resume at byte offset 5,120. Four new blocks follow the five already on disk, without retransmitting them.',
      'All twelve blocks have arrived. Confirm completion only after both file length and contents match.',
      'Simulate a mismatch','The lengths match but block nine differs. Record the error and leave the transfer unverified.'
    ]),
    deployment:t([
      '离线环境如何验收？',
      '核对现场硬件、网络边界和运行依赖。现场无法联网下载，安装包必须带齐所需组件。',
      '将应用、模型、索引和运行依赖打入离线包，在清单中逐项注明版本。',
      '逐项比对清单和现场版本，再与用户一起验证核心流程，模拟中断后检查能否恢复。',
      '把版本清单、验收结果、未结事项和复测步骤一并移交，便于维护团队按同一环境复现。',
      '模拟索引版本不符','清单要求索引 v4，现场却是 v3。暂停交接，恢复匹配版本后重跑受影响的验收用例。'
    ],[
      'Acceptance in an offline environment',
      'Check hardware, network access and runtime dependencies. The site cannot fetch missing components, so the package must be self-contained.',
      'Bundle the application, model, index and runtime dependencies. Record each version in the manifest.',
      'Compare installed versions with the manifest. Test core workflows with users and verify recovery after an interruption.',
      'Give the maintenance team the manifest, test results, open items and steps for repeating the checks.',
      'Change the index version','The manifest calls for index v4 but the site has v3. Hold the handover, restore the correct version and repeat the affected tests.'
    ]),
    immersive:t([
      '手柄动作如何映射到虚拟场景？',
      '手柄射线命中材料 A。扣下扳机选中 A，旁边的材料 B 保持原位。',
      '把 A 绑定到手柄坐标系。手柄向右移动时，A 跟随移动，两者的相对位置保持不变。',
      '对照场景和头显画面。视图更新后，A 仍在手柄指向的位置，B 留在合成区内。',
      '将 A 放入已有 B 的合成区。两件材料合成一件物品，头显同步显示成功提示。',
      '移开一件材料','把 A 移出合成区，只留下 B。条件不满足，场景保留两件材料，等待再次放置。'
    ],[
      'How controller input changes a VR scene',
      'Aim at part A and press the trigger to select it. Part B stays in place.',
      'Attach A to the controller. As the hand moves right, A moves with it and their relative positions stay fixed.',
      'Compare the scene with the updated headset view. The ray still points to A, while B stays inside the crafting zone.',
      'Place A beside B in the crafting zone. The parts combine into one object and a confirmation appears in the headset.',
      'Move a part away','Move A outside the zone. B alone cannot trigger crafting, so both parts remain available for another attempt.'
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
      if(n===0){
        art=many(2,i=>{
          const x=11+i*229,c=i?a:muted,r=i?31:25;
          return box(x,9,208,186,c,bg,10)+text(x+20,37,i?'REV B':'REV A',c,'start',18)+
            text(x+188,37,t('规格书','Spec'),muted,'end')+L(x+15,50,x+193,50,line,1)+
            box(x+40,63,128,81,c,tint,4)+dot(x+104,103,r,c,bg)+L(x+104,57,x+104,149,muted,1,'5 4')+
            L(x+104-r,103,x+104+r,103,c,2)+path('M'+(x+111-r)+' 99l-7 4 7 4M'+(x+97+r)+' 99l7 4 -7 4',c)+
            text(x+104,178,i?'Ø 30 mm':'Ø 2.4 cm',ink,'middle',20);
        });
      }else if(n===1){
        art=text(30,26,t('原始标注','Source'),muted,'start')+text(287,26,t('统一单位','In millimeters'),muted)+
          label(16,40,150,'A   ·   2.4 cm',false)+arrow(174,57,212)+label(221,40,132,'24 mm',false)+
          label(16,92,150,'B   ·   30 mm',true)+arrow(174,109,212)+label(221,92,132,'30 mm',true)+
          path('M363 57H376V109H363',warn)+text(414,89,'+6 mm',warn)+
          box(16,148,425,45,a,tint)+text(228,177,t('工程师确认采用 B 版 · 30 mm','Engineer confirms Rev B  ·  30 mm'),a,'middle',18);
      }else if(n===2){
        art=text(16,25,t('后台建模','Model jobs'),muted,'start')+text(444,25,t('时间 →','Time →'),muted,'end')+
          L(17,36,443,36,line,1)+L(297,43,297,145,muted,1,'4 5')+
          text(15,74,'A · 24 mm',muted,'start')+text(15,127,'B · 30 mm',a,'start')+
          L(118,68,297,68,muted,6)+dot(118,68,5,muted)+L(297,68,347,68,muted,3,'4 6')+
          text(446,74,t('建模中','Running'),muted,'end')+L(178,121,297,121,a,6)+dot(178,121)+state(297,121,true)+
          text(446,127,t('先完成','Done first'),a,'end')+
          box(16,153,428,42,a,tint)+text(230,180,t('B 版 · 修订号一致，租约有效','Rev B  ·  Version matches, lease valid'),a);
      }else{
        art=text(16,25,t('写回前检查','Before saving'),muted,'start')+text(444,25,t('当前版本 B','Current · B'),ink,'end')+
          L(16,39,444,39,line,1)+text(19,75,t('任务版本','Job version'),ink,'start')+
          text(288,75,alt?'B = B':'A ≠ B',alt?a:warn,'middle',19)+state(418,69,alt)+
          text(19,121,t('任务租约','Job lease'),ink,'start')+text(288,121,alt?t('已过期','Expired'):t('有效','Valid'),alt?warn:a)+state(418,115,!alt)+
          box(14,148,432,44,warn,bg)+text(230,176,alt?t('暂停写回 · 等待有效任务','Write blocked  ·  Await valid job'):t('拒绝旧结果 · 保留 B 版 30 mm','Stale result blocked  ·  Keep B at 30 mm'),warn,'middle',17);
      }
      break;
    }
    case 'generation':{
      const changed=n===3&&!alt;
      art=text(100,24,t('参考原文','Source text'),muted)+
        text(342,24,[t('段落索引','Source IDs'),t('生成草稿','Draft'),t('逐条核验','Check claims'),alt?t('缺失引文','Missing source'):t('修订稿','Revision')][n],muted);
      for(let i=0;i<2;i++){
        const y=38+i*81,missing=i&&alt,error=i&&(n===2||alt),c=error?warn:a;
        const source=i?t('计划测试','Test planned'):t('范围已确认','Scope agreed');
        const result=missing?t('待复核','Review needed'):i&&!changed?t('测试通过','Test passed'):source;
        art+=box(8,y,185,66,missing?line:c,bg)+text(21,y+24,'§ '+(i?'B':'A'),c,'start',17)+
          text(100,y+51,missing?t('引文已移除','Source removed'):source,missing?muted:ink,'middle',17);
        if(missing)art+=L(200,y+33,246,y+33,warn,1.5,'5 6')+point(222,y+33,'?',warn);
        else art+=arrow(201,y+33,243,c);
        art+=box(251,y,201,66,n>1?c:line,n>1&&!error?tint:bg);
        if(!n)art+=text(351,y+39,i?t('B · 测试安排','B  ·  Test plan'):t('A · 范围说明','A  ·  Scope'),ink,'middle',18);
        else{
          art+=text(265,y+23,changed&&i?t('原稿：测试通过','Was: test passed'):'['+(i?'B':'A')+']',muted,'start',15)+
            text(265,y+49,result,error?warn:ink,'start',17);
          if(n>=2)art+=state(430,y+34,!error);
        }
      }
      break;
    }
    case 'retrieval':{
      const pages=['12','24','37','41'],clauses=['4','8','6','2'];
      if(n<2){
        const order=n?[1,2,0,3]:[0,1,2,3];
        art=text(18,22,t('页码与条款','Page / clause'),muted,'start')+text(221,22,t('版本','Revision'),muted)+
          text(385,22,n?t('重排结果','Rerank'):t('访问权限','Access'),muted)+L(12,32,448,32,line,1);
        art+=many(4,i=>{
          const j=order[i],y=39+41*i,ok=j===1||j===2,c=n?(ok?a:muted):ink;
          return (n&&ok?box(10,y,440,34,a,tint):'')+text(20,y+23,'P. '+pages[j]+'   § '+clauses[j],c,'start',17)+
            text(221,y+23,j===0?t('A · 过期','A · Expired'):t('B · 现行','B · Current'),n&&!j?warn:c)+
            text(385,y+23,n?(ok?'# '+(i+1):t('排除','Excluded')):j===3?t('受限','Restricted'):t('可读','Allowed'),n&&!ok||!n&&j===3?warn:c);
        });
      }else{
        art=text(15,23,t('零件 B 使用哪种螺栓？','Which bolt fits part B?'),ink,'start',18)+
          many(2,i=>{
            const y=36+i*50,match=!i&&!alt,c=match?a:muted;
            return box(10,y,440,42,match?a:line,match?tint:bg)+text(23,y+27,i?'P. 37  § 6':'P. 24  § 8',c,'start')+
              text(269,y+27,i?t('图示 · 零件 B','Drawing · Part B'):alt?t('已移除','Removed'):t('B · M8 螺栓','B · M8 bolt'),c,'middle',17)+
              (match?state(424,y+21,true):point(424,y+21,alt&&!i?'×':'?',muted));
          })+
          L(230,129,230,149,alt?warn:a,2)+box(10,149,440,46,alt?warn:a,bg)+
          text(230,178,n===2?t('仅第 24 页注明螺栓规格','Only page 24 gives the bolt size'):alt?t('证据不足 · 无法确定规格','Insufficient evidence  ·  No size'):t('使用 M8 螺栓  [第 24 页，§ 8]','Use an M8 bolt  [p. 24, § 8]'),alt?warn:a,'middle',17);
      }
      break;
    }
    case 'vision':{
      if(n===3){
        art=pair(['CLIP',t('适配后','Adapted CLIP')],alt?[83.96,96.18]:[17.77,51.55],100,'%',alt?'Top-5   +12.22 pp':'Top-1   +33.78 pp');break;
      }
      // Keep the same frame, candidate IDs and target D through all three views.
      const frame=()=>box(12,46,148,112,muted,bg,10)+
        path('M23 125Q41 98 78 111T148 111V146H23Z',line,1.5,'',tint)+
        path('M23 58L77 97L71 105L23 72Z',ink,2,'',tint)+path('M75 99L93 98M73 103L85 115',a,3)+
        path('M150 76L118 98L113 90L150 62Z',ink,2,'',tint)+path('M115 94L97 104M115 94L104 111',a,3)+
        dot(31,137,3,a)+L(43,137,137,137,muted,1)+L(43,137,73,137,a,3);
      const vectors=['1111100','1111000','1111100','1000010','1111010','1100000','1110010','1110000'];
      const vector=(x,y,j)=>many(7,k=>box(x+k*14,y,10,13,a,vectors[j][k]==='1'?a:tint,1));
      if(n===0){
        art=frame()+text(85,28,t('手术关键帧','Keyframe'),muted)+text(85,187,t('同一帧','Same frame'))+
          text(329,23,t('七条候选描述','Seven descriptions'),muted)+
          many(7,i=>text(221,48+i*24,'ABCDEFG'[i],i===3?a:muted)+L(242,43+i*24,242+[166,108,137,180,152,128,160][i],43+i*24,i===3?a:line,6))+
          state(442,115,true);
      }else if(n===1){
        art=text(94,26,t('图像向量','Frame vector'),muted)+vector(46,91,0)+
          text(94,143,t('图像编码','Image encoder'),muted)+text(341,26,t('文本向量','Text vectors'),muted)+
          many(7,i=>L(164,98,252,49+i*23,i===3?a:line,i===3?2:1.5)+text(271,55+i*23,'ABCDEFG'[i],i===3?a:muted)+vector(296,43+i*23,i+1));
      }else{
        art=text(13,23,t('相似度排序','Similarity rank'),muted,'start')+
          many(7,i=>text(19,49+i*24,i+1,muted)+text(57,49+i*24,'BADGFEC'[i],i===2?a:ink)+L(78,44+i*24,78+[168,150,134,130,113,106,53][i],44+i*24,i===2?a:line,8))+
          state(235,92,true)+text(361,48,t('正确描述 D','Target D'),a,'middle',19)+
          text(334,98,'Top-1',ink,'middle',18)+state(414,92,false)+text(334,145,'Top-5',ink,'middle',18)+state(414,139,true);
      }
      break;
    }
    case 'efficiency':{
      if(n>=2){
        const acc=n===2||alt;
        art=pair([t('仅剪枝','Pruned'),t('剪枝 + INT8','Pruned + INT8')],acc?[81.6,81.6]:[2.438,2.605],acc?100:3,acc?'%':' ms',acc?(alt?'CIFAR-10   Δ 0 pp':'CIFAR-10'):'CPU   +0.167 ms');break;
      }
      art=text(14,23,t('剪枝 50%','50% pruned'),muted,'start')+text(445,23,'ResNet-18   ·   CIFAR-10',muted,'end')+
        many(16,i=>{
          const kept=[0,2,5,7,9,10,12,15].includes(i);
          return box(17+i%4*25,56+Math.floor(i/4)*25,20,20,kept?ink:line,kept?ink:bg,3);
        })+arrow(124,103,152,muted)+box(161,50,116,105,muted,bg)+
        many(3,i=>box(178,64+i*29,82,19,muted,tint,3))+
        arrow(284,103,312,muted)+box(319,50,129,105,n?a:muted,n?tint:bg)+
        text(383,n?76:109,'FP32',n?muted:ink,'middle',19)+
        (n?path('M383 84V111m-6-6 6 6 6-6',a)+text(383,138,'INT8',a,'middle',21):'')+
        text(64,183,t('权重','Weights'),muted)+text(219,183,n?t('保持不变','Unchanged'):t('特征提取','Backbone'),muted)+
        text(384,183,t('全连接层','FC layer'),n?a:ink);
      break;
    }
    case 'alignment':{
      const xs=[102,250,398],clock=['09:00','10:00','11:00'];
      art=many(3,i=>text(xs[i],23,clock[i],muted)+L(xs[i],33,xs[i],164,line,1.4,'4 5'));
      const top=n===0?110:75;
      art+=L(102,top,398,top,a,2,'5 5')+dot(102,top)+dot(398,top,6,a,alt?a:bg)+
        text(102,top-23,t('采样','Sample'))+text(398,top-23,t('发布','Release'));
      if(!n){
        art+=path('M102 128v12h296v-12',muted,1.5)+text(250,165,t('相隔 2 小时','2 hours'),a);
      }else if(n===1){
        art+=L(102,126,398,126,line,2)+many(9,i=>i===2||i===6?'':dot(102+i*37,126,4,ink))+
          dot(176,118,5,warn)+dot(176,134,5,warn)+dot(324,126,7,warn,bg)+
          L(176,146,176,162,warn,1.5)+L(324,146,324,162,warn,1.5)+
          text(176,183,t('重复','Duplicate'),warn)+text(324,183,t('缺测','Missing'),warn);
      }else{
        art+=many(2,i=>{
          const y=108+i*39;
          return text(53,y+5,i?'B':'A',muted)+L(102,y,398,y,line,2)+
            many(i?5:9,j=>{const x=102+j*(i?74:37);return dot(x,y,4,x>250&&n===3&&!alt?line:ink)});
        });
        if(n===2)art+=text(250,190,t('共用时间轴','Shared time axis'),a);
        else{
          const x=alt?398:250;
          art+=L(x,alt?57:30,x,162,a,2.3)+state(250,top,false)+(alt?state(398,top,true):'')+
            text(250,190,alt?t('11:00 · 纳入结果','11:00 · Include result'):t('10:00 · 排除结果','10:00 · Exclude result'),alt?a:warn);
        }
      }break;
    }
    case 'forecast':{
      if(!n){
        art=text(132,25,t('训练时段','Training'))+text(345,25,t('验证时段','Validation'),a)+
          box(43,42,178,106,line,bg)+box(262,42,169,106,a,tint)+L(242,18,242,165,muted,1.5,'5 5')+
          text(20,79,'A',muted)+text(20,122,'B',muted);
        art+=many(10,i=>{
          const x=i<5?61+36*i:277+35*(i-5);
          return L(x,49,x,141,line,1,'4 4')+many(2,j=>dot(x,72+47*j+Math.sin(i*2+j)*12,4,i<5?muted:a));
        });
        art+=arrow(43,163,431,muted)+text(235,190,t('时间','Time'),muted);break;
      }
      const forecast=[87,72,62,48,42,64,72,83],actual=[87,74,59,86,104,113,109,134];
      const series=(vals,c,dash)=>path('M190 100'+vals.map((y,i)=>'L'+(220+i*30)+' '+y).join(''),c,2.5,dash)+
        many(8,i=>dot(220+i*30,vals[i],3,c));
      art=many(4,i=>L(16,42+i*36,443,42+i*36,line,1))+L(190,33,190,161,muted,1.5,'5 5')+
        text(189,21,t('起点','Cutoff'),muted);
      if(n===1)art+=box(83,50,107,99,a,tint,4)+text(130,186,t('滚动窗口','Rolling window'),a);
      art+=path('M17 140L33 119 51 132 71 102 91 110 110 81 130 98 151 70 170 85 190 100',ink,2.7)+dot(190,100,4);
      if(n===1)art+=many(5,i=>dot([91,110,130,151,170][i],[110,81,98,70,85][i],4));
      if(n>=2){
        art+=series(forecast,a,'6 5')+L(18,17,47,17,a,2.5,'5 4')+text(55,22,t('预测','Forecast'),a,'start')+
          text(190,186,t('步长','Step'),muted,'end')+many(8,i=>text(220+30*i,186,i+1,muted));
        if(n===3){
          art+=dot(340,42,8,a,'none');
          if(!alt)art+=series(actual,warn,'')+dot(280,59,8,warn,'none')+L(343,17,368,17,warn,2.5)+text(376,22,t('实测','Actual'),warn,'start');
        }
      }break;
    }
    case 'decisions':{
      const cap=alt?125:86,base=[43,63,108,133,139,154],shift=[43,63,68,105,109,143];
      if(n)art+=box(38,cap,399,164-cap,'none',tint,0);
      art+=path('M38 15V164H438M33 22l5 -7 5 7M432 159l6 5-6 5',muted,1.6)+
        text(50,23,t('风险','Risk'),muted,'start')+text(441,190,t('成本','Cost'),muted,'end');
      if(n)art+=L(38,cap,437,cap,warn,1.6,'6 4')+text(436,cap-8,t('上限','Limit'),warn,'end');
      if(n>=2)art+=text(428,23,n===2?t('扰动前 → 扰动后','Before → After'):alt?t('仅 F 达标','Only F qualifies'):t('最低成本 · D','Lowest cost · D'),a,'end');
      art+=many(6,i=>{
        const x=70+i*57,y=n>=2?shift[i]:base[i],ok=!n||y>=cap,selected=n===3&&i===(alt?5:3);
        let g='';
        if(n===2&&i>=2)g+=dot(x,base[i],5,muted,bg)+L(x,base[i]-5,x,y,muted,1.6);
        g+=dot(x,y,6,ok?a:warn,ok?a:bg)+text(x,190,String.fromCharCode(65+i),selected?a:muted);
        if(!ok)g+=L(x-4,y+4,x+4,y-4,warn,1.6);
        return g+(selected?dot(x,y,14,a,'none'):'');
      });break;
    }
    case 'assembly':{
      if(n===3&&!alt){
        const parts=[t('三维模型','Model'),t('计算书','Calculations'),t('图纸','Drawing'),t('物料清单','Parts list')];
        art=many(4,i=>{
          const y=9+i*48;
          return box(28,y,176,39,line,bg)+text(116,y+25,parts[i])+arrow(213,y+19,243,muted)+
            label(252,y+2,107,t('修订 B','Rev B'),true)+state(403,y+19,true);
        });break;
      }
      const hole=!n?48:alt?44:52,c=alt?warn:a;
      art=dot(106,93,78,muted,tint)+dot(106,93,hole,c,bg)+dot(106,93,48,ink,'none')+
        L(17,93,195,93,muted,1,'9 4')+L(106,5,106,180,muted,1,'9 4');
      if(n<2){
        art+=label(230,35,210,t('轴','Shaft')+' Ø24 mm',false)+
          label(230,89,210,t('孔','Bore')+(n?' Ø24 → Ø26 mm':' Ø24 mm'),n===1)+
          text(335,159,t('同轴约束','Concentric'),a);
        if(n)art+=path('M139 54l6 -6m-6 0h6v6M73 132l-6 6m6 0h-6v-6',a,2);
      }else{
        const edge=alt?104:60;
        art+=box(137,48,20,23,c,'none',2)+path('M157 48L231 13M157 71L231 147',muted,1.4,'4 5')+
          box(231,13,204,edge-13,c,tint,1)+box(231,82,204,65,ink,bg,1)+
          (alt?box(232,82,202,22,warn,warn,0):box(232,60,202,22,line,bg,0))+
          text(333,44,t('孔','Bore')+(alt?' Ø22':' Ø26'),c)+text(333,133,t('轴','Shaft')+' Ø24')+
          text(333,182,alt?t('干涉 1 mm','Interference 1 mm'):t('间隙 1 mm','Clearance 1 mm'),c)+
          text(106,193,alt?t('暂停签审','Review on hold'):t('剖面放大','Section detail'),c);
      }break;
    }
    case 'graphics':{
      const units=[[47,91,49],[178,68,78],[310,50,53]];
      if(n<2){
        art=path('M19 163H375L441 130H85Z',muted,1.5,'',bg)+
          many(3,i=>{const [x,w,h]=units[i];return cube(x,155-h,w,h,38)})+
          many(3,i=>{const [x,w]=units[i];return text(x+w/2,144,i+1,ink)});
        if(!n)art+='<g opacity=".8">'+path('M19 57H375L441 24H85Z',muted,1.6,'',tint)+
          path('M19 57V163M375 57V163M441 24V130M85 24V130H441',muted,1.5,'5 4')+'</g>';
        art+=text(230,193,n?t('设备层','Equipment only'):t('外壳与设备','Shell and equipment'),a);
      }else if(n===2){
        art=box(51,18,356,142,muted,bg,0)+many(3,i=>{
          const [x,w]=units[i];return box(x+32,43,w,83,a,tint,2)+text(x+32+w/2,71,i+1,ink);
        })+L(35,94,425,94,warn,2,'6 4')+text(21,100,'A',warn)+text(439,100,'A',warn)+
          text(230,189,t('俯视图 · 剖切线','Plan · Cutting line'),a);
      }else{
        art=L(51,148,407,148,muted,2)+many(3,i=>{
          const [x,w,h]=units[i];return box(x+32,148-h,w,h,a,tint,1)+text(x+32+w/2,135,i+1,ink);
        });
        if(alt)art+=path('M51 148V26H407V148',muted,3)+path('M244 26V70M239 34l5 -8 5 8M239 62l5 8 5-8',warn,2)+
          text(264,53,t('净空','Headroom'),warn,'start');
        else art+=path('M170 91V60M210 91V60M170 72H210M177 66l-7 6 7 6M203 66l7 6-7 6',warn,1.9)+
          text(190,48,t('通道净距','Aisle width'),warn);
        art+=text(230,184,t('A–A 剖面','Section A–A'),a);
      }break;
    }
    case 'systems':{
      if(!n){
        art=text(230,24,t('09:00 · 同时刷新','09:00 · Simultaneous refresh'),muted)+
          label(12,54,118,t('操作员 1','Operator 1'),true)+label(12,121,118,t('操作员 2','Operator 2'),true)+
          path('M130 71H151V138H130',a)+arrow(151,104,174)+label(178,87,122,t('查询 1 次','One query'),true)+
          arrow(306,104,335)+box(341,67,105,74,a,bg)+text(393,91,t('原始读数','Source'))+text(393,124,'B',a,'middle',25)+
          text(230,187,t('两人读取同一个值 B','Both operators see B'),a);
        break;
      }
      const rows=[
        ['09:00',t('设备读数','Source'),t('原始值 B','Reading B')],
        ['09:10',t('操作员签核','Operator'),t('录入 A · 已签核','Signed entry A')],
        ['09:15',t('更正原因','Correction'),t('A → B · 录入错误','A → B · Entry error')],
        ['',t('复核人','Reviewer'),alt?t('已退回 · 待复核','Returned for review'):n===2?t('待复核','Review pending'):t('已复签 B','Signed off on B')]
      ];
      const pending=n===2||alt;
      art=many(n===1?2:4,i=>{
        const [time,role,event]=rows[i],y=28+i*48,c=i===3&&pending?warn:i===1&&n===1?warn:i===n?a:muted;
        return (i?L(79,y-40,79,y-8,line):'')+dot(79,y,5,c,i===3&&pending?bg:c)+text(62,y+6,time,muted,'end')+
          text(98,y+6,role,ink,'start')+box(208,y-18,238,36,c,i===n?tint:bg)+text(223,y+6,event,c,'start')+
          (i===1||i===3?text(427,y+6,i===3&&pending?'…':'✓',c):'');
      });
      if(n===1)art+=path('M79 87V147H124',warn,1.6,'5 4')+point(140,147,'!',warn)+text(166,153,t('读数 B ≠ 录入值 A','Reading B ≠ entry A'),warn,'start');
      break;
    }
    case 'integration':{
      const names=t(['指令','应答','读数'],['Command','ACK','Reading']);
      const end=[176,257,439,439][n],reply=n>0&&!alt,rise=n>1&&!alt;
      art=many(3,i=>text(10,48+i*53,names[i],ink,'start')+L(102,48+i*53,443,48+i*53,line,1))+
        path('M103 48H147V22H'+end,a,3)+L(147,13,147,168,muted,1.5,'3 5')+text(147,190,'t = 0',muted)+
        (reply?path('M103 101H201V76H221V101H'+end,ink,3)+L(201,66,201,169,muted,1.5,'3 5')+dot(201,76,4):
          L(103,101,end,101,alt?warn:ink,2,alt?'6 5':''))+
        (rise?path('M103 154H293C315 154 319 124 367 124H439',a,3)+L(293,66,293,169,muted,1.5,'3 5')+dot(293,154,4):
          L(103,154,end,154,ink,2));
      if(!n)art+=text(290,189,t('按指令时刻对齐','Align at command'),a);
      else if(alt)art+=state(201,101,false)+text(320,84,t('未收到应答','No reply'),warn)+text(322,189,t('检查通信链路','Check connection'),warn);
      else if(n===1)art+=dot(201,154,5,a,bg)+text(352,83,t('已收到应答','Acknowledged'),a)+text(352,144,t('读数未变','No change'));
      else{
        art+=path('M201 179H293M207 174L201 179L207 184M287 174L293 179L287 184',a,1.8)+text(309,184,t('响应时滞','Response lag'),a,'start');
        art+=L(303,41,333,41,a,3)+text(343,47,t('模拟','Simulation'),a,'start');
        if(n===3)art+=path('M103 159H293C317 159 319 130 367 130H439',ink,2,'5 4')+L(303,63,333,63,ink,2,'5 4')+text(343,69,t('现场','Field test'),ink,'start');
      }
      break;
    }
    case 'transfer':{
      const count=[0,5,9,12][n];
      art=label(12,12,115,t('发送端','Sender'),true)+label(333,12,115,t('接收端','Receiver'),true)+
        (n===1?L(140,29,320,29,warn,2,'5 4')+state(230,29,false):arrow(140,29,320))+
        text(230,70,['12 KiB',t('中断 · 5 / 12 KiB','Interrupted · 5 / 12 KiB'),t('续传 · 9 / 12 KiB','Resumed · 9 / 12 KiB'),'12 / 12 KiB'][n],n===1?warn:ink);
      art+=many(12,i=>{
        const err=alt&&i===8,old=n===2&&i<5,c=err?warn:i<count?old?muted:a:line;
        return box(17+i*36,83,30,39,c,i<count&&!err?old?tint:c:bg,3)+(err?text(32+i*36,108,'×',warn,'middle',20):'');
      });
      if(!n)art+=path('M17 130V152H52',a)+text(65,158,t('起始偏移量 0 字节','Start at byte 0'),a,'start');
      if(n===1||n===2){
        art+=L(194,78,194,153,ink,2)+dot(194,151,3,ink)+text(102,149,t('已保存','Saved'),muted);
        if(n===2)art+=arrow(201,135,333)+text(266,157,t('新写入','New data'),a);
        art+=text(230,188,t('续传位置 · 5,120 字节','Resume offset · 5,120 bytes'),ink);
      }
      if(n===3)art+=state(47,164,true)+text(70,170,t('长度一致','Length OK'),a,'start')+state(222,164,!alt)+text(245,170,alt?t('第 9 格不符','Block 9 differs'):t('内容一致','Contents match'),alt?warn:a,'start');
      break;
    }
    case 'deployment':{
      if(!n){
        const items=t(['计算资源','网络边界','运行依赖'],['Hardware','Network','Dependencies']);
        const details=t(['核对处理器与内存','离线环境','随包安装'],['CPU & memory','Offline site','Bundle locally']);
        art=many(3,i=>{
          const y=12+i*63;
          return box(12,y,168,48,line,bg)+text(96,y+30,items[i])+arrow(190,y+24,236)+
            box(246,y,202,48,i===1?ink:a,i===1?bg:tint)+text(347,y+30,details[i],i===1?ink:a);
        });
        break;
      }
      if(n===3&&!alt){
        const notes=t(['版本清单','验收结果','未结事项','复测步骤'],['Manifest','Test results','Open items','Retest steps']);
        art=box(20,13,201,178,muted,bg)+many(4,i=>box(35,27+i*39,171,31,line,i===1?tint:bg)+
          text(48,48+i*39,notes[i],ink,'start')+path('M176 '+(40+i*39)+'h17m-17 6h11',a,2))+
          arrow(232,102,296)+path('M316 80H352L363 91H438V143H316Z',a,2,'',tint)+
          path('M316 99H438',a,1.5)+text(377,127,t('维护交接','Handover'),a);
        break;
      }
      const names=t(['应用','模型','索引','运行依赖'],['App','Model','Index','Runtime']);
      art=text(151,24,t('版本清单','Manifest'),muted)+text(272,24,n===1?t('离线包','Bundle'):t('现场版本','Installed'),muted);
      art+=many(4,i=>{
        const y=51+i*40,err=alt&&i===2,c=err?warn:a;
        return text(10,y+6,names[i],ink,'start')+box(108,y-15,86,30,line,bg)+text(151,y+6,'v'+(i+2))+
          arrow(201,y,223,c)+box(230,y-15,84,30,c,err?bg:tint)+text(272,y+6,'v'+(err?3:i+2),c);
      });
      if(n===1)art+=path('M322 36H333V186H322',muted,2)+text(391,106,t('离线安装','Offline'),ink)+text(391,130,t('文件齐备','installer'),a);
      else if(alt)art+=state(351,131,false)+text(408,137,t('不符','Mismatch'),warn)+text(389,179,t('暂停交接','On hold'),warn);
      else art+=box(332,36,116,150,line,bg)+state(390,61,true)+text(390,97,t('核心流程','Workflow'))+state(390,127,true)+text(390,165,t('中断恢复','Recovery'));
      break;
    }
    case 'immersive':{
      const hand=(x,y,ghost=false)=>{
        const c=ghost?line:ink;
        return path('M'+x+' '+y+'q-10-13 1-21l20-11q15-8 26 4l7 11q7 13-11 22l-14 34-15-5 5-29Z',c,2,ghost?'4 4':'',ghost?'none':tint)+dot(x+28,y-13,5,ghost?line:a);
      };
      const part=(x,y,id)=>cube(x,y,40,38,14,id==='A')+text(x+20,y+25,id,id==='A'?a:ink);
      if(n<2){
        const dx=n?87:0;
        art=box(312,45,123,119,muted,bg,10)+text(374,188,t('合成区','Crafting zone'),muted)+part(344,88,'B');
        if(n)art+=hand(20,104,true)+arrow(45,47,133)+arrow(170,47,258)+box(146,88,40,38,line,bg);
        art+=hand(20+dx,104)+L(74+dx,91,146+dx,107,a,2,n?'':'5 4')+
          part(146+dx,88,'A')+dot(146+dx,107,4)+text(154,188,n?t('手柄与 A 同步移动','Hand and A move together'):t('扣下扳机，选中 A','Trigger selects A'),a);
        if(!n)art+=text(112,53,t('指向射线','Controller ray'),muted)+L(111,64,111,95,line,1.5);
      }else if(n===2){
        art=text(105,25,t('场景','Scene'),muted)+text(347,25,t('头显画面','Headset view'),a);
        art+=box(8,43,196,136,line,bg,8)+box(251,43,196,136,a,tint,30)+arrow(212,111,243);
        art+=many(2,i=>{
          const x=i*243;
          return box(x+133,66,61,91,muted,bg,6)+hand(x+20,125)+L(x+74,112,x+83,108,a,2)+
            cube(x+83,92,32,32,11)+text(x+99,114,'A',a)+cube(x+144,92,32,32,11,false)+text(x+160,114,'B');
        });
      }else{
        art=box(12,11,436,181,line,bg,34)+box(184,46,213,108,alt?warn:a,'none',10)+
          text(290,35,t('合成区','Crafting zone'),muted);
        if(alt)art+=part(83,84,'A')+part(263,84,'B')+point(390,47,'!',warn)+text(230,181,t('A 在区域外，保留两件材料','A outside · Both parts retained'),warn);
        else art+=text(102,109,'A + B',ink,'middle',22)+arrow(143,102,211)+cube(251,78,55,55,25)+state(390,47,true)+text(230,181,t('合成成功 · 1 件物品','Crafted · 1 item'),a);
      }
      break;
    }
  }
  return '<svg viewBox="0 0 460 204" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
}

// The comparison can take a different path from the normal fourth step.
const alternateStep={
  workspace:['租约失效','Expired lease'],generation:['引文缺失','Missing source'],
  retrieval:['证据不足','No evidence'],vision:['Top-5 评估','Top-5'],
  efficiency:['精度复核','Accuracy'],alignment:['结果可用','Released'],
  forecast:['隐藏实测','Forecast only'],decisions:['收紧上限','Lower limit'],
  assembly:['干涉检查','Interference'],graphics:['净空检查','Headroom'],
  systems:['退回复核','Reopened'],integration:['应答缺失','No reply'],
  transfer:['校验失败','Mismatch'],deployment:['版本冲突','Conflict'],
  immersive:['缺少材料','Missing item']
};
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
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span></figcaption></figure>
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
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=alt?t('返回原结果','Original result'):info[5];
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    $('.flow-art').innerHTML=draw(id,stage,alt,t);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'&&stage>=2?t('CIFAR-10 · 公开实验结果','CIFAR-10 · Published benchmark'):
      id==='decisions'||id==='forecast'?t('模拟数据 · 离线演示','Simulated data · Offline example'):t('流程示意','Illustrative example');
    $('.flow-note').textContent=note;
  }
  const set=(i,state=false)=>{stage=i;alt=state;update()};
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i,i===3&&alt);
    btn.onkeydown=e=>{
      const idx={Home:0,End:3,ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4}[e.key];
      if(idx===undefined)return;
      e.preventDefault();steps[idx].focus({preventScroll:true});set(idx,idx===3&&alt);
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
