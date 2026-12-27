// A workflow uses the four labels in its gallery entry. The final state can
// be changed independently to inspect an exception, comparison or alternative.
function examples(t){
  return {
    workspace:t([
  "用一句话设计一块连接板",
  "“在连接板上开两个孔，孔径 2.4 厘米，两孔中心相距 40 毫米。”工作台从这句话里提取尺寸，在草图上标出孔径和孔距。",
  "先把孔径换算成 24 毫米。两孔中心相距 40 毫米，减去一个孔的直径，两孔之间还剩 16 毫米宽的材料。",
  "工程师确认尺寸后，建模程序在两个标记处切出通孔。图中蓝色圆柱表示要从板上去掉的部分。",
  "调整两孔的中心距。",
  "将孔距改为 20 mm",
  "孔距比孔径小了 4 毫米，两个孔连在了一起。橙色标出了重叠处。工作台提示工程师调整尺寸，再生成零件。"
], [
  "From a request to a 3D part",
  "“Drill two holes in the plate, each 2.4 cm across and 40 mm apart, center to center.” The workspace picks out both dimensions and marks them on a sketch for review.",
  "The diameter is 24 mm. Subtract it from the 40 mm center distance and 16 mm of material remains between the holes.",
  "Once the engineer confirms the sketch, the modeling tool cuts two through holes. The blue cylinders show the material removed.",
  "Adjust the center spacing.",
  "Try 20 mm spacing",
  "The holes now overlap by 4 mm, shown in orange. The workspace flags the conflict so the engineer can revise the spacing before generating the part."
]),
    generation:t([
  "测试真的通过了吗？",
  "请大模型把两条工作记录写成进度简报。记录 A 写着装配已完成，记录 B 只写了周五安排测试。",
  "模型把第一条写对了，第二条却写成了“测试已通过”。这句话看起来很自然，还附有引文 B。",
  "沿引文回到原文。B 说的是测试时间，没提测试结果。即使出处正确，也不能据此声称测试通过。",
  "把“测试已通过”改成“周五将测试”，保留原来的引文。现在，两句话都能在工作记录里找到依据。",
  "移除记录 B",
  "现在只剩装配记录可以查证。关于测试的句子标为待核对，等补充资料后再写进简报。"
], [
  "Did the test actually pass?",
  "A language model is drafting a progress update from two notes. Note A says assembly is complete. Note B schedules a test for Friday.",
  "The first sentence is accurate. The second claims the test passed and even cites note B.",
  "Read the draft beside its sources. Note B gives a date, but no result. A citation alone cannot support the claim.",
  "Replace “Test passed” with “Testing on Friday.” Both sentences now reflect what the notes actually say.",
  "Remove note B",
  "Only the assembly claim can be verified. The test statement stays out of the update until someone can check it."
]),
    retrieval:t([
  "零件 B 该用哪种螺栓？",
  "工程师在工作台里询问零件 B 的螺栓规格。系统找到四页相关资料，其中一页已过期，另一页需要额外权限。",
  "排除过期和无权读取的页面后，把直接涉及螺栓规格的第 24 页排在装配图之前。",
  "装配图只标出了零件 B 的位置。第 24 页第 8 条才给出了关键尺寸，螺栓规格为 M8。",
  "工作台给出 M8，并附上第 24 页第 8 条。工程师可以回到原文核实。假如资料里只有装配图呢？",
  "移除规格说明",
  "剩下的图纸上没有尺寸。系统明确说明无法确认规格，避免把猜测写进设计。"
], [
  "Which bolt fits part B?",
  "An engineer asks for the bolt size for part B. The search finds four relevant pages. One is outdated and another requires additional access.",
  "Of the two pages the engineer can use, page 24 ranks first because it covers bolt sizes. Page 37 is an assembly drawing.",
  "The drawing identifies part B, but only clause 8 on page 24 specifies the bolt size. It calls for M8.",
  "The answer is M8, with a page and clause number for verification. What if the drawing were the only available source?",
  "Remove the spec",
  "The remaining drawing gives no dimensions. The workspace reports that it cannot confirm a size rather than guessing."
]),
    vision:t([
  "一帧画面能认出手术阶段吗？",
  "模型要从七条手术阶段描述中选出与画面最接近的一条。图里用 A 到 G 代替完整描述，这一帧的标注答案是 D。",
  "模型把画面和七条描述分别转成一组数字，也就是向量。这样就能用同一把尺子比较图像和每段文字的相似程度。",
  "按相似度排序，D 排在第三。只取第一名会选错，取前五名则包含正确答案。",
  "在包含训练帧的 184,578 帧完整评估集上，适配后的模型把正确描述排在第一的比例从 17.77% 提高到 51.55%。",
  "改看前五名",
  "如果正确描述进入前五名就算命中，命中率从 83.96% 提高到 96.18%。这组结果不能代表模型在全新视频上的表现。"
], [
  "Can one frame reveal the surgical phase?",
  "The model chooses among seven phase descriptions. Here A through G stand for the full sentences, and D is the annotated match for this frame.",
  "The model turns the frame and each sentence into lists of numbers called vectors. Comparing these vectors gives a similarity score for each pairing.",
  "D ranks third. Taking the first result misses the correct description. Keeping the top five includes it.",
  "On all 184,578 frames, the adapted model placed the right description first 51.55% of the time, up from 17.77%. The evaluation includes training frames.",
  "Show Top-5",
  "When a match anywhere in the top five counts, accuracy rises from 83.96% to 96.18%. These scores do not measure performance on unseen videos."
]),
    efficiency:t([
  "换成 INT8，推理就会更快吗？",
  "先在同一台 CPU 上测一个已剪枝 50% 的 ResNet-18。模型从图像提取特征，最后一层根据这些特征判断图片类别。",
  "只对最后的全连接层做动态量化，让它用 8 位整数代替 32 位浮点数参与计算。前面负责提取特征的部分保持不变。",
  "在同一批 CIFAR-10 测试图片上，两种模型的分类准确率都是 81.6%。接下来比较处理一张图片需要多久。",
  "这次测试中，单次推理从 2.438 毫秒增至 2.605 毫秒。仅量化最后一层，在这台 CPU 上没有带来加速。",
  "再看准确率",
  "准确率相同，量化后每次推理却多用 0.167 毫秒。是否采用这个改动，还要看实际部署设备上的测试结果。"
], [
  "Did INT8 make inference faster?",
  "Start with a 50% pruned ResNet-18 on a CPU. The network extracts image features, then a final layer uses them to choose a class.",
  "Switch only the classifier from 32-bit floating point to dynamic 8-bit integer computation. The feature extractor stays unchanged.",
  "Both versions correctly classified 81.6% of the same CIFAR-10 test images. How long did each take to process an image?",
  "Latency rose from 2.438 to 2.605 ms per inference. Quantizing just the classifier gave no speedup on this CPU.",
  "Revisit accuracy",
  "Accuracy held steady while each inference took 0.167 ms longer. The target hardware matters when deciding whether to use this change."
]),
    alignment:t([
      '10 点做预测，能用早上送检的样品吗？',
      '样品在 9 点送检，实验室到 11 点才出结果。回放当天的预测时，得先弄清模型当时能看到哪些数据。',
      '先核对仪表记录。9:30 有两条读数，10:30 缺了一条。把这两处单独标出来，保留原始记录供复查。',
      '仪表 A 每 15 分钟记录一次，仪表 B 每 30 分钟记录一次。两路读数按时刻对齐，化验结果则放在报告出具的 11 点。',
      '把时间停在 10 点。两台仪表已经采集的读数可以使用，化验结果还要再等一小时。',
      '推进到 11 点','报告已经出具，11 点的预测可以使用这份结果。重新查看 10 点的预测，输入仍然只包含当时已有的读数。'
    ],[
      'Which results were available at 10 am?',
      'The sample went to the lab at 09:00. Its result arrived at 11:00. Replaying a forecast means reconstructing the information available when it ran.',
      'The raw log has two entries at 09:30 and none at 10:30. Flag both for review and preserve the original readings.',
      'Meter A records every 15 minutes and B every 30. Line up their readings and place the lab result at 11:00, when it became available.',
      'Stop the clock at 10:00. Both meters have reported, but the lab result is still an hour away.',
      'Advance to 11 am','The 11:00 forecast can use the report. The earlier forecast still uses only the readings available at 10:00.'
    ]),
    forecast:t([
      '模型把峰值预测晚了多久？',
      '要知道模型能不能提前预判走势，先用前一段记录训练模型，再把后一段完整留出来，模拟一次真实预测。',
      '在留出的时段里选定预测起点。只看蓝色范围内最近的一段读数，计算当前水平和变化趋势。',
      '从起点往后预测八步。虚线在第 5 步达到最高点。先保存这条预测曲线，再查看后续读数。',
      '实测曲线在第 3 步已经见顶，模型却还在预测上升。两条曲线的峰值相差两步，从第 3 步开始，两条曲线逐渐拉开距离。',
      '隐藏实测曲线','把视角切回做预测的那一刻。模型只看到了起点之前的上升趋势，预计到第 5 步才会转向。'
    ],[
      'How late was the predicted peak?',
      'Train on an earlier stretch of readings. Reserve the entire next period to see how well the model anticipates a change in direction.',
      'Choose a starting point in the reserved period. The highlighted readings give the model the recent level and trend.',
      'Forecast eight steps ahead. The dashed line peaks at step 5. Save the forecast before revealing the later readings.',
      'The measured series turns down at step 3 while the forecast keeps rising. The prediction is two steps late, and the gap widens after the turn.',
      'Hide observations','Return to the original forecast. The recent trend was upward, and the model expected it to turn at step 5.'
    ]),
    decisions:t([
      '哪种方案成本低，又能守住质量要求？',
      '先在离线仿真中比较六种调节方案。点越靠左，成本越低。点越靠下，质量风险越小。',
      '标出允许的最高风险。A 和 B 虽然便宜，却越过了上限。剩下的四种方案中，C 的成本最低。',
      '模拟生产条件发生波动。沿箭头看风险怎样变化，原本最便宜的可行方案 C 也超出了上限。',
      '波动之后，D、E、F 仍符合要求。其中 D 最靠左，说明在这次模拟中，选 D 的调节成本最低。',
      '降低风险上限','收紧质量要求后，D 和 E 都超过了新的上限。只剩 F 达标，满足要求的最低成本也随之上升。'
    ],[
      'Which plan costs least within the risk limit?',
      'Compare six operating plans in an offline simulation. Farther left means lower cost. Lower on the chart means less risk to quality.',
      'Set the maximum acceptable risk. A and B are inexpensive but exceed the limit. Of the four remaining options, C costs least.',
      'Simulate a change in operating conditions. The arrows trace the change in risk. C now crosses the limit.',
      'D, E and F still qualify. D sits farthest left, so it has the lowest adjustment cost in this simulation.',
      'Tighten the limit','A stricter limit rules out D and E. Only F qualifies, raising the minimum cost of meeting the requirement.'
    ]),
    assembly:t([
      '轴能穿过套筒吗？',
      '把轴和套筒分开看。轴径和孔径都标为 24 mm。按这两个尺寸计算，轴和孔壁之间没有预留间隙。',
      '保持轴径不变，把孔径扩大到 26 mm。两件零件沿同一条中心线装配，方便检查周围的间隙是否均匀。',
      '沿中心线剖开套筒。孔径比轴径大 2 mm，间隙分布在轴的两侧，所以每侧留出 1 mm。',
      '签审前再看图纸。正视图和侧面剖视图都要反映新的 26 mm 孔径，轴径仍为 24 mm。',
      '把孔径改为 22 mm','现在孔径比轴径小了 2 mm。橙色区域是两件零件重叠的部分，每侧干涉 1 mm，轴无法自由穿过。'
    ],[
      'Will the shaft fit through the sleeve?',
      'The shaft and the opening both measure 24 mm in diameter. At those nominal dimensions there is no clearance between the two surfaces.',
      'Widen the bore to 26 mm and leave the shaft unchanged. Align both parts on the same centerline to check the clearance all around.',
      'Cut through the centerline. The 2 mm difference in diameter leaves a 1 mm gap on each side of the shaft.',
      'Before sign-off, check the end view and the longitudinal section. Both should show the revised 26 mm bore and the original 24 mm shaft.',
      'Use a 22 mm bore','The bore is now 2 mm smaller than the shaft. The orange bands mark 1 mm of interference on each side. The shaft cannot slide through freely.'
    ]),
    graphics:t([
      '车间里哪条通道更窄？',
      '三台设备之间留有两条通道。从车间外侧看，屋顶和立柱挡住了部分设备，难以判断哪边空间更紧。',
      '隐藏屋顶和围护结构，保留设备的原始位置。中间的机组最高，左右两侧各有一条通道。',
      '从上方看，沿虚线切开车间。这个剖面同时穿过三台设备，能在同一位置比较两条通道。',
      '从正面看剖面。左侧两台设备之间的距离更短，安排维护作业时，要优先复核这里的通行空间。',
      '检查顶部净空','在剖面中恢复屋顶和墙体。中间机组距离屋顶最近，还需要核对上方有没有足够的检修空间。'
    ],[
      'Which aisle is narrower?',
      'Two aisles separate three machines. From outside the workshop, the roof and columns obscure the edges needed to compare the gaps.',
      'Hide the roof and walls without moving the equipment. The tallest unit is in the middle, with an aisle on either side.',
      'Look down on the floor plan. A section along the dashed line cuts through all three units and both aisles.',
      'In the section view, the left aisle is narrower. Check that space first when planning access for maintenance.',
      'Check headroom','Restore the roof and walls in the same section. The middle unit has the least headroom, so its overhead service space also needs a check.'
    ]),
    systems:t([
      '签字后发现数字填反了，怎么办？',
      '核对一份生产记录时，先查设备当时的读数。这个示例里，09:00 的仪表显示 68，系统也保存了这个数。',
      '把同一时刻的两份记录放在一起，就能看出差别。仪表读数是 68，操作员却在批次记录里填了 86，随后签了字。',
      '操作员补交更正说明，写明数字填反，申请把 86 改为 68。原始记录和签名仍可查阅。',
      '复核人调出 09:00 的读数，确认更正值与仪表一致后签字。记录显示 68，也能追溯到最初录入的 86。',
      '退回更正申请','如果更正原因写得不清楚，复核人可以退回申请。记录保留原值 86，拟改的 68 等待补充说明。'
    ],[
      'Correcting transposed digits after sign-off',
      'To check a batch entry, start with the instrument reading at the time. In this example, the gauge and the equipment log both show 68 at 09:00.',
      'Compare the two records for 09:00. The instrument logged 68, but the operator entered 86 and signed the batch record.',
      'The operator requests a change from 86 to 68 and explains that the digits were reversed. The original entry and signature remain on file.',
      'A reviewer checks the reading of 68 against the equipment log and signs the correction. The record now shows 68 and keeps 86 in its history.',
      'Return the request','If the explanation is incomplete, the reviewer can ask for details. The signed value stays at 86 until the change to 68 is approved.'
    ]),
    integration:t([
      '发出指令后，为什么仪表没动？',
      '联调时，仪表没有立刻变化。要判断设备是否收到了指令，先把指令、设备应答和仪表读数对齐，以发送时刻为零点。',
      '设备在第 1 秒发回应答，说明它收到了指令。此时读数仍然平稳，需要继续观察设备何时开始响应。',
      '在模拟器中重放同一条指令。读数到第 4 秒才开始变化，中间相隔的 3 秒就是收到应答后等待响应的时间。',
      '把复测曲线叠在模拟曲线上。两条曲线都从第 4 秒开始上升，说明这次等待符合预期。图中时间为示例值。',
      '模拟没有应答','如果既没收到应答，读数也没动，就无法确认指令是否送达。此时先检查通信链路。'
    ],[
      'Why hasn’t the gauge moved?',
      'A reading stays flat after a command. To see whether the device received it, line up the command, reply and sensor reading, starting at the instant the command was sent.',
      'The reply at one second confirms receipt. The sensor is still flat, so the next question is when the equipment actually responds.',
      'Replay the command in a simulator. The reading starts to rise at four seconds, three seconds after the reply.',
      'Overlay the retest. Both traces rise at four seconds, consistent with the expected delay. All timings here are illustrative.',
      'Remove the reply','With no reply and no change in the reading, receipt is uncertain. Check the communication link first.'
    ]),
    transfer:t([
      '断线后，文件还要从头传吗？',
      '发送一份 12 KiB 的示例文件。每格代表 1 KiB，接收端一边写入文件，一边记录已经保存的字节数。',
      '传完第 5 格时网络中断。前 5 KiB 已经写入磁盘，相当于 5,120 字节。接收端记住这个位置。',
      '重新连接后，发送端从第 6 格继续传。新收到的 4 格接在原有的 5 格之后，一共保存了 9 格。',
      '12 格都已收到。接收端再把文件长度和内容与原文件核对，两项都一致才确认传输完成。',
      '让第 9 格出错','文件长度仍然相同，但第 9 格的内容与原文件不符。校验发现了这个错误，系统不会把文件标记为已完成。'
    ],[
      'Does a dropped connection mean starting over?',
      'Send a 12 KiB file in this example. Each block represents 1 KiB. The receiver tracks how many bytes it has written to disk.',
      'The connection drops after block five. The receiver has saved 5 KiB, or 5,120 bytes, and remembers that position.',
      'On reconnection, the sender starts at block six. Four new blocks follow the five already on disk, bringing the total to nine.',
      'All twelve blocks have arrived. The receiver confirms completion after checking both file length and contents against the original.',
      'Change block nine','The file is the right length, but block nine differs from the original. The final check catches the error and the file remains unverified.'
    ]),
    deployment:t([
      '现场无法联网，软件怎么交付？',
      '现场服务器无法从外网下载文件。出发前先核对硬件配置和运行环境，列出安装时可能缺少的组件。',
      '把应用、模型、检索索引和运行所需的程序库放进同一份离线安装包。清单列出每一项的版本，方便现场逐项核对。',
      '安装后按清单核对四项版本。再和现场用户一起运行主要功能，模拟一次中断，确认服务恢复后还能继续工作。',
      '把安装清单、验收结果、遗留问题和复测步骤交给维护团队。以后更换服务器，团队可以照着记录重新验证。',
      '模拟缺少程序库','清单中列出的程序库没有装上。先从离线包补装，再重复功能和恢复测试，确认都通过后再交接。'
    ],[
      'Installing software without internet access',
      'An offline server cannot download missing components during installation. Check its hardware and software environment before the visit to identify what to bring.',
      'Bundle the application, model, search index and required libraries in one installer. List the version of each item so the team can check it on site.',
      'Match the four installed components to the list. Run the main workflow with users, interrupt the service and confirm that work can resume after recovery.',
      'Leave the installation list, test results, open issues and retest steps with the maintenance team. They can repeat the checks on a replacement server.',
      'Omit a library','A required library is missing. Install it from the offline bundle, then repeat the functional and recovery tests before handing over.'
    ]),
    immersive:t([
      '手柄抓住的物体，头显里跟上了吗？',
      '要在虚拟场景里合成一件物品，先用手柄指向蓝色方块，扣下扳机选中它。另一块材料已放在操作台上。',
      '手柄向右移动，方块也应移动相同的距离。虚线轮廓标出起点，方便检查方块有没有偏离手柄指向的位置。',
      '从头显里检查放置位置。方块应当悬在操作台上方，和台上的另一块材料同时出现在视野中。',
      '松开扳机，把方块放到操作台上。两块材料合成一个新零件，头显里只剩下一件成品。',
      '放到台面外','如果松开扳机时方块还在台面外，两块材料就会各自保留。重新抓起方块，仍然可以再试一次。'
    ],[
      'Does the virtual object follow your hand?',
      'To craft an item in VR, point the controller at the blue cube and squeeze the trigger to pick it up. The other part is already on the workbench.',
      'Move the controller to the right. The cube should travel just as far. Dashed outlines mark the starting positions so any drift is easy to spot.',
      'Check the placement in the headset. The cube should hover above the workbench, with the second part visible on the surface below.',
      'Release the trigger over the bench. The two parts combine, leaving a single finished component in the headset view.',
      'Drop it off the bench','If the cube lands outside the bench, both parts stay separate. Pick up the cube to try again.'
    ])
  };
}

// Diagrams use a stable drawing surface and the current palette, including
// non-colour cues for acceptance, warnings, missing data and comparisons.
function draw(id,n,alt,t,spacing=32){
  const a='var(--accent)',ink='var(--text)',muted='var(--muted)',line='var(--line)',bg='var(--surface)',tint='var(--accent-soft)',warn='var(--flag)';
  const many=(k,draw)=>Array.from({length:k},(_,i)=>draw(i)).join('');
  const path=(d,c=ink,w=2,dash='',fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" fill="'+fill+'"/>';
  const L=(x,y,X,Y,c,w,d)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,d);
  const text=(x,y,s,c=ink,align='middle',size=17.5)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
  const box=(x,y,w,h,c=line,f=bg,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.5"/>';
  const dot=(x,y,r=5,c=a,f=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>';
  const ellipse=(x,y,rx,ry,fill,c='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
  const point=(x,y,s,c=a)=>dot(x,y,13,c,bg)+text(x,y+6,s,c);
  const arrow=(x,y,X,c=a)=>L(x,y,X,y,c)+path('M'+(X-6)+' '+(y-5)+'l6 5-6 5',c);
  const state=(x,y,on)=>point(x,y,on?'✓':'×',on?a:warn);
  const label=(x,y,w,s,on)=>box(x,y,w,34,on?a:line,on?tint:bg,5)+text(x+w/2,y+23,s,on?a:muted);
  const steel='url(#wf-steel)',side='url(#wf-side)',blue='url(#wf-blue)',glass='url(#wf-glass)',amber='url(#wf-amber)',grid='var(--wf-grid)',teal='var(--wf-teal)';
  const shade=s=>'<g filter="url(#wf-shadow)">'+s+'</g>',shine=s=>'<g filter="url(#wf-glow)">'+s+'</g>';
  const group=(attr,s)=>'<g '+attr+'>'+s+'</g>';
  const move=(x,y,s)=>group('transform="translate('+x+' '+y+')"',s);
  const grad=(name,colors,x=1,y=1)=>'<linearGradient id="wf-'+name+'" x2="'+x+'" y2="'+y+'">'+colors.map((c,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const defs=grad('steel',['var(--wf-hi)','var(--wf-metal)','var(--wf-hi)','var(--wf-lo)'])+
    grad('glass',['var(--wf-paper)','var(--wf-ice)'])+
    grad('side',['#3964a6','#1a3e7d','#557ab0','#103661'],1,.18)+
    grad('blue',['#6cbcff','#3478e1','#184dac'],.45,1)+grad('amber',['#ffcf78','#e07a39','#b94914'])+
    grad('chrome',['#204572','#7095c2','#eaf5ff','#95b5df','#416298','#18375e'],0,1)+
    grad('bore',['#07192f','#426086','#8aaad7','#172f59','#0b213f'],1,0)+
    '<filter id="wf-shadow" x="-50%" y="-60%" width="200%" height="240%" color-interpolation-filters="sRGB"><feDropShadow dx="1" dy="5" stdDeviation="5" flood-color="#061e48" flood-opacity=".17"/></filter>'+
    '<filter id="wf-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
  function iso(x,y,w,h,z,active=false){
    const c=active?'#3268a9':'var(--wf-edge)';
    return path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c,1.2,'',active?blue:steel)+
      path('M'+x+' '+y+'l'+z+' -'+z/2+'h'+w+'l-'+z+' '+z/2+'z',c,1.2,'',active?'#92c3ff':glass)+
      path('M'+(x+w)+' '+y+'l'+z+' -'+z/2+'v'+h+'l-'+z+' '+z/2+'z',c,1.2,'',active?side:'var(--wf-lo)')+
      L(x+1,y+1,x+w-1,y+1,'#ffffff99',1.6);
  }
  const cube=iso;
  function dim(x1,x2,y,c=a){
    return L(x1,y,x2,y,c,1.6)+[x1,x2].map((x,i)=>L(x,y-6,x,y+6,c,1.6)+path('M'+x+' '+y+'l'+(i?-7:7)+' -3v6Z',c,1,'',c)).join('');
  }
  function chart(rows,values,max,unit,caption,slow=false){
    return many(2,i=>{
      const y=45+110*i,ratio=values[i]/max;
      const tone=i?(slow?warn:a):muted;
      return text(25,y,rows[i],tone,'start',19)+text(451,y,values[i]+unit,ink,'end',24)+
        box(25,y+17,426,21,'none','var(--wf-track)',4)+
        box(25,y+17,426*ratio,21,'none',i?(slow?amber:blue):'var(--wf-bar)',4)+
        many(9,j=>L(25+42.6*(j+1),y+17,25+42.6*(j+1),y+38,'#ffffff55',1));
    })+L(25,227,451,227,grid,1.4)+text(240,266,caption,slow?warn:a,'middle',19);
  }
  let art='';
  switch(id){
    case 'workspace':{
      const centers=[160,320],r=48;
      const metal='var(--wf-edge)';
      if(n===0||n===2){
        const cut=n===2,cy=cut?155:146;
        const plane=(s,d=0)=>group('transform="matrix(1 .27 -.62 .68 240 '+(cy+d)+')"',s);
        const rim=(x,y,k)=>'M'+(x-k)+' '+y+'a'+k+' '+k+' 0 1 0 '+(k*2)+' 0a'+k+' '+k+' 0 1 0 -'+(k*2)+' 0Z';
        const face='M-146 -88H146L160 -74V74L146 88H-146L-160 74V-74Z';
        const bores=[-80,80].map(x=>rim(x,0,r)).join('');
        const sides=path('M-160 -74V74L-146 88H146L160 74V-74L146 -88H-146Z',metal,1,'',side);
        art+=shade(plane(sides,29))+
          path('M34.12 '+(cy+7.12)+'l5.32 13.3v29l-5.32 -13.3z',metal,1,'','#6993ba')+
          path('M39.44 '+(cy+20.42)+'l292 78.84v29L39.44 '+(cy+49.42)+'z',metal,1,'',side)+
          path('M331.44 '+(cy+99.26)+'l22.68 -5.74v29l-22.68 5.74z',metal,1,'','#305889')+
          path('M354.12 '+(cy+93.52)+'l91.76 -100.64v29l-91.76 100.64z',metal,1,'','#193e71');
        if(cut)art+=plane(path(bores,metal,1,'','url(#wf-bore)')+
          '<clipPath id="wf-cut"><path d="'+bores+'"/></clipPath>'+
          group('clip-path="url(#wf-cut)"',path(rim(-59,34,r)+rim(101,34,r),metal,1,'',glass)));
        art+=plane('<path d="'+face+(cut?bores:'')+'" fill-rule="evenodd" fill="'+steel+'" stroke="'+metal+'" stroke-width="1.5"/>'+
          path('M-159 73L-145 86H145L159 73','#ffffffba',1.8)+
          [-80,80].map(x=>path(rim(x,0,50),cut?'#cce1ff':a,cut?2:1.8,cut?'':'6 5')+
            (cut?'':L(x-58,0,x+58,0,a,1.3,'7 4')+L(x,-58,x,58,a,1.3,'7 4'))).join(''));
        if(!cut){
          const y1=cy-21.6,y2=cy+21.6;
          art+=L(160,y1,160,39,a,1.3,'4 4')+L(320,y2,320,39,a,1.3,'4 4')+
            dim(160,320,42)+text(240,29,t('孔距 40 mm','Pitch 40 mm'),a)+dot(160,y1,3)+dot(320,y2,3)+
            path('M132 148L98 227H24',bg,4)+path('M132 148L98 227H24',a,1.8)+dot(132,148,3)+text(24,254,t('孔径 2.4 cm','Ø 2.4 cm'),a,'start',19);
        }else{
          art+=many(2,i=>{
            const x=centers[i],y=cy+(i?21.6:-21.6);
            return L(x,y-104,x,y+30,a,1.4,'5 6')+
              path('M'+(x-54)+' '+(y-81)+'v23a54 34 0 0 0 108 0v-23a54 34 0 0 1 -108 0',a,1.2,'','url(#wf-blue)')+
              ellipse(x,y-81,54,34,blue,a,1.3)+ellipse(x,y-81,48,29,'none','#9fdcff')+
              path('M'+(x-6)+' '+(y-15)+'l6 8 6-8',a,2);
          })+text(23,270,t('贯穿板厚','Through holes'),a,'start',18)+path('M26 240L84 174L114 160',bg,4)+path('M26 240L84 174L114 160',a,1.7)+dot(114,160,3);
        }
      }else{
        const pitch=n===3?spacing:40,gap=pitch-24,c=gap<=0?warn:a,dist=pitch*4,x1=240-dist/2,x2=240+dist/2;
        art=shade(box(80,61,320,176,metal,steel,10))+
          box(84,65,312,168,'#ffffff77','none',7)+
          many(2,i=>{
            const x=i?x2:x1;
            return dot(x,149,r+2,metal,tint)+dot(x,149,r,c,glass)+
              L(x,47,x,207,muted,1,'8 5')+L(x-59,149,x+59,149,muted,1,'7 5')+dot(x,149,2.3,c);
          })+dim(x1,x2,45,c)+text(240,30,pitch+' mm',c,'middle',19);
        if(gap<=0){
          const half=Math.sqrt(r*r-dist*dist/4);
          if(gap<0)art+=path('M240 '+(149-half)+'A48 48 0 0 1 240 '+(149+half)+'A48 48 0 0 1 240 '+(149-half)+'Z',warn,1.5,'',amber);
          else art+=dot(240,149,5,warn,amber);
          art+=L(240,151+half,240,250,warn,1.7);
        }else{
          const left=x1+r,right=x2-r;
          art+=box(left,132,right-left,34,'none','#4c96ff3d',0)+
            L(left,149,left,247,a,1.3,'5 3')+L(right,149,right,247,a,1.3,'5 3')+
            (gap>4?dim(left,right,245):arrow(left-23,245,left)+path('M'+(right+23)+' 245h-23l6 -5m-6 5l6 5',a,1.6));
        }
        const outcome=gap<0?t('重叠 ','Overlap ')+(-gap)+' mm':gap===0?t('两孔相切','Holes touch'):t('间隔 ','Gap ')+gap+' mm';
        art+=text(240,278,t('孔径 24 mm','Ø 24 mm')+'  ·  '+outcome,c,'middle',19);
        if(n===3)art+=state(426,149,gap>0);
      }
      break;
    }
    case 'generation':{
      const page=(x,y,w,h,title,color)=>shade(box(x,y,w,h,grid,glass,8))+
        path('M'+(x+w-28)+' '+y+'v27h28',line,1,'',steel)+
        text(x+16,y+32,title,color,'start',18)+L(x+16,y+47,x+w-16,y+47,grid,1.3);
      const sourceA=t('装配已完成','Assembly done'),sourceB=t('周五安排测试','Test set for Fri');
      const bad=t('测试已通过','Test passed');
      if(!n){
        art=shade(box(45,38,347,210,grid,steel,10))+page(66,53,347,218,t('工作记录','Team notes'),a)+
          L(105,110,105,239,line,2)+
          many(2,i=>point(105,135+78*i,i?'B':'A')+text(141,128+78*i,i?t('测试计划','Test schedule'):t('装配记录','Assembly log'),muted,'start')+
            text(141,158+78*i,i?sourceB:sourceA,ink,'start',21))+
          L(141,174,380,174,grid,1.2);
      }else{
        const corrected=n===3&&!alt,flagged=n===2||alt;
        art=page(14,34,192,228,t('原文','Source'),muted)+
          page(264,34,202,228,corrected?t('修订稿','Revision'):t('草稿','Draft'),a);
        for(let i=0;i<2;i++){
          const y=116+i*91,c=i&&flagged?warn:a;
          const left=i?(alt?t('引文缺失','Missing source'):sourceB):sourceA;
          const right=i?(alt?t('等待核对','Needs review'):corrected?t('周五将测试','Testing on Fri'):bad):sourceA;
          art+=text(32,y-7,'['+(i?'B':'A')+']',c,'start',16)+
           (n>=2&&i?box(23,y+4,173,32,'none',flagged?'var(--wf-alert)':tint,4)+box(274,y+4,181,32,'none',flagged?'var(--wf-alert)':tint,4):'')+
           text(32,y+27,left,alt&&i?warn:ink,'start',18)+
           L(204,y+17,264,y+17,c,1.7,alt&&i?'5 5':'')+
           (n===1?arrow(222,y+17,248,c):state(235,y+17,!flagged||!i))+
           text(284,y+27,right,c,'start',18);
          if(i&&corrected)art+=text(284,y-8,bad,muted,'start',16)+L(282,y-14,284+t(81,89),y-14,warn,1.5);
          else art+=text(284,y-7,i?'[B]':'[A]',c,'start',16);
        }
      }
      break;
    }
    case 'retrieval':{
      const bolt=(x,y)=>move(x,y,
        path('M-22 24H22V120L15 129H-15L-22 120Z','#365477',1.6,'','url(#wf-bore)')+
        many(10,i=>path('M-24 '+(48+i*7.3)+'l4 -3 44 -6v6l-44 7 -4 -1Z','#3c597c',1,'','url(#wf-chrome)'))+
        path('M-42 0L-19 15H19L42 0V24L19 37H-19L-42 24Z','#304c6d',1.4,'','url(#wf-bore)')+
        path('M-42 0L-19 -14H19L42 0L19 15H-19Z','#486482',1.2,'','url(#wf-chrome)')+
        path('M-21 0L-10 -6H10L21 0L10 7H-10Z','#8fa7bf',1.4,'','#182f50')+
        L(-19,17,-19,36,'#d7e6ff',1.4)+L(19,17,19,36,'#a0c6ec',1.4));
      const pos=alt?warn:a;
      art=shade(iso(36,186,124,34,51))+ellipse(124,173,28,13,'url(#wf-bore)',muted,1.3)+
        text(98,210,t('零件 B','Part B'),ink,'middle',17)+
        L(124,23,124,172,muted,1.5,'3 5')+shade(bolt(124,32))+
        dim(101,147,92,'#eaf8ff')+path('M148 92H191V113',pos,1.7)+
        text(192,137,n>=2&&!alt?'M8':'?',pos,'middle',21);
      const rows=[
        ['12',t('已过期','Expired')],['24',t('螺栓规格','Bolt size')],['37',t('装配图','Drawing')],['41',t('受限','Restricted')]
      ],which=n===0?[0,1,2,3]:n===1?[1,2]:[2,1];
      if(n===0)art+=text(245,36,t('检索到四页资料','Four matches'),ink,'start',19);
      if(n===1)art+=text(245,55,t('可用资料 · 按相关度','Ranked matches'),ink,'start',19);
      if(n===2||n===3)art+=text(245,55,t('核对规格','Check the size'),ink,'start',19);
      art+=which.map((j,i)=>{
        const y=n?78+68*i:53+54*i,hit=j===1&&!alt&&n,missing=j===1&&alt;
        const c=missing?warn:hit?a:muted;
        return box(237,y,226,n?53:42,hit?a:grid,hit?tint:glass,6)+
          text(248,y+(n?33:27),'p.'+rows[j][0],c,'start',16)+
          text(305,y+(n?33:27),missing?t('已移除','Removed'):hit&&n>=2?'§ 8   ·   M8':rows[j][1],c,'start',17)+
          (n===1?text(449,y+33,'#'+(i+1),a,'end',15):'');
      }).join('');
      if(n===3)art+=state(50,263,!alt)+text(78,269,alt?t('图纸没有标注规格，无法确认','No size on drawing · Cannot verify'):t('依据第 24 页第 8 条，选用 M8','M8 confirmed by page 24, clause 8'),pos,'start',18);
      else if(n)art+=text(350,242,n===1?t('只保留有效文档','Eligible pages only'):t('尺寸来自第 24 页','Size from page 24'),a);
      break;
    }
    case 'vision':{
      if(n===3){
        art=chart(['CLIP',t('适配后','Adapted CLIP')],alt?[83.96,96.18]:[17.77,51.55],100,'%',alt?t('Top-5 提高 12.22 个百分点','Top-5 gain  ·  12.22 pp'):t('Top-1 提高 33.78 个百分点','Top-1 gain  ·  33.78 pp'));break;
      }
      const lens='<defs><radialGradient id="wf-scope"><stop stop-color="#376d95"/><stop offset="1" stop-color="#06172e"/></radialGradient><clipPath id="wf-lens"><circle r="85"/></clipPath></defs>'+
        shade(dot(0,0,98,'#2d4d72','url(#wf-chrome)')+dot(0,0,92,'#9ebbe6','#182842')+dot(0,0,86,'#0c2944','url(#wf-scope)'))+
        group('clip-path="url(#wf-lens)"',
          path('M-93 5Q-25 -38 10 8Q41 -3 96 19V91H-93Z','#416a8b',1.2,'','#224363')+
          many(10,k=>path('M-95 '+(35+k*6)+'Q-46 '+(-55+k*9)+' 8 '+(29+k*6)+'T111 41','#4e7394',1))+
          path('M-92 -48L-15 -2L-22 9L-95 -28Z','#0b2138',1,'','url(#wf-chrome)')+
          path('M98 -32L30 5L22 -6L87 -54Z','#0b2138',1,'','url(#wf-chrome)')+
          path('M-19 3L4 0M-19 3L-2 17M27 0L6 5M27 0L14 18','#d7eeff',3)+
          dot(-19,3,5,'#caddfa','#395472')+dot(27,0,5,'#caddfa','#395472')+
          path('M-15 -12V-19H-6M16 -19H25V-12M-15 22V30H-6M16 30H25V22','#8bfed9',1.7)
        )+many(36,j=>{let u=j*Math.PI/18;return L(93*Math.cos(u),93*Math.sin(u),96*Math.cos(u),96*Math.sin(u),'#bed8fd',1)});
      if(!n){
        art=move(130,139,lens)+text(130,274,t('手术画面示意','Sample frame'),muted)+text(356,35,t('七条阶段描述','Seven descriptions'),muted)+
          many(7,i=>text(281,68+i*30,'ABCDEFG'[i],i===3?a:muted)+box(306,56+i*30,[120,103,112,107,133,81,106][i],10,'none',i===3?blue:'var(--wf-track)',4))+
          state(439,152,true)+text(358,281,t('标注答案 D','Reference D'),a);
      }else if(n===1){
        const v=['1111100','1111000','1111100','1000010','1111010','1100000','1110010','1110000'];
        const vector=(x,y,j)=>many(7,k=>box(x+k*16,y,12,17,'none',v[j][k]==='1'?blue:'var(--wf-track)',2));
        art=group('transform="translate(98 89) scale(.59)"',lens)+
          arrow(162,89,199)+iso(210,65,50,48,14,true)+text(235,96,'AI','#fff')+
          path('M235 113V178H97V199M92 194l5 5 5-5',a,1.7)+vector(44,210,0)+text(99,263,t('图像向量','Frame vector'),a)+
          many(7,i=>text(315,64+i*31,'ABCDEFG'[i],i===3?a:muted)+vector(336,50+i*31,i+1))+
          text(370,28,t('文本向量','Text vectors'),a)+
          many(7,i=>path('M160 219C265 219 243 '+(58+i*31)+' 296 '+(58+i*31),i===3?a:grid,i===3?2:1.1));
      }else{
        art=text(24,28,t('按相似度排序','Rank by similarity'),muted,'start')+
          many(7,i=>text(29,65+i*33,i+1,muted)+text(68,65+i*33,'BADGFEC'[i],i===2?a:ink)+box(91,51+i*33,[186,166,148,144,125,117,59][i],16,'none',i===2?blue:'var(--wf-bar)',3))+
          box(10,107,277,35,a,'none',6)+text(394,90,t('正确描述 D','Reference D'),a,'middle',18)+
          text(363,145,'Top-1',ink,'middle',19)+state(431,139,false)+text(363,201,'Top-5',ink,'middle',19)+state(431,195,true)+
          path('M294 44h8v160h-8',a,1.8);
      }
      break;
    }
    case 'efficiency':{
      if(n>=2){
        const acc=n===2||alt;
        art=chart([t('仅剪枝','Pruned'),t('剪枝后量化','Pruned + INT8')],acc?[81.6,81.6]:[2.438,2.605],acc?100:3,acc?'%':' ms',acc?(alt?t('准确率相同 · 速度没有提高','Same accuracy · No speedup'):'CIFAR-10'):t('单次推理增加 0.167 ms','Latency increased by 0.167 ms'),!acc);break;
      }
      const tile=(x,y,w,h,active)=>shade(iso(x,y,w,h,25,active)+
        many(9,i=>L(x+8+i*(w-16)/8,y+h+1,x+8+i*(w-16)/8,y+h+7,'#91a9c2',2))+
        many(4,i=>L(x-6,y+6+i*(h-12)/3,x,y+6+i*(h-12)/3,'#91a9c2',2)));
      art=text(24,33,'ResNet-18',ink,'start',20)+text(454,33,'CIFAR-10',muted,'end')+
        L(24,50,454,50,grid,1.3)+
        many(7,i=>path('M99 '+(110+i*14)+'H124L184 '+(86+i*14)+'H299L335 '+(110+i*14)+'H365',grid,1.8))+
        shade(iso(23,101,85,100,17))+many(16,i=>{
          const keep=[0,2,5,7,9,10,12,15].includes(i);
          return box(32+i%4*18,115+Math.floor(i/4)*20,12,13,'none',keep?'#1e447d':'#d7e6f344',2);
        })+tile(171,154,99,44,false)+tile(171,119,99,39,false)+tile(171,84,99,39,false)+
        many(5,i=>L(181+i*17,96,188+i*17,96,'#627e9e',2.4))+
        tile(337,102,100,100,!!n)+text(387,158,n?'INT8':'FP32',n?'#ffffff':ink,'middle',21)+
        text(68,243,t('剪枝 50%','50% pruned'),muted)+text(220,243,t('特征提取','Backbone'),muted)+
        text(389,243,t('全连接层','Classifier'),n?a:muted)+
        (n?text(390,273,'FP32 → INT8',a):'');
      break;
    }
    case 'alignment':{
      const xs=[113,275,437],now=alt?437:275;
      if(!n){
        // Physical sample and the signed report have different timestamps.
        const vial=path('M84 86H140V190Q140 207 112 207Q84 207 84 190Z',muted,1.4,'',glass)+
          path('M86 142Q99 136 113 142T138 142V190Q138 204 112 204Q86 204 86 190Z',a,1,'',blue)+
          many(6,i=>L(122,116+i*11,i%2?131:135,116+i*11,ink,1))+L(94,99,94,190,'#fff9',3)+
          box(80,72,64,25,muted,steel,5)+many(10,i=>L(85+i*6,77,85+i*6,91,muted,1));
        const report=box(296,59,127,150,line,steel,5)+box(305,67,108,134,line,bg,3)+
          box(333,54,51,18,muted,side,4)+many(3,i=>L(319,89+i*10,i===2?365:395,89+i*10,line,3))+
          many(5,i=>box(320+i*15,166-[18,35,25,41,33][i],9,[18,35,25,41,33][i],a,blue,1))+
          L(316,167,396,167,muted,1)+path('M322 189q21-18 12-4t14-3l7 4 12-2',a,1.7)+state(402,191,true);
        art=shade(vial+report)+text(112,36,t('样品送检','Sample sent'),muted)+text(359,36,t('化验报告','Lab report'),muted)+
          text(218,122,t('2 小时','2 hours'),a,'middle',20)+arrow(163,143,271)+
          text(112,258,'09:00',ink,'middle',25)+text(359,258,'11:00',a,'middle',25);break;
      }
      if(n===1){
        const values=[173,122,161,125,141,95,null,109,68];
        art=text(26,38,t('仪表 A','Meter A'),ink,'start',19)+text(454,38,t('每 15 分钟一次','15 min intervals'),muted,'end')+
          many(5,i=>L(56,68+34*i,438,68+34*i,grid,1))+many(9,i=>{
            const x=58+i*47;
            return L(x,60,x,218,grid,1,'3 5')+(i%2?'':text(x,245,['09:00','09:30','10:00','10:30','11:00'][i/2],muted));
          })+path('M58 173L105 122M199 125L246 141L293 95M387 109L434 68',a,2.7)+
          many(9,i=>i===6?'':dot(58+i*47,values[i],5,i===2?warn:a,bg))+
          dot(152,113,5,warn,bg)+box(138,95,28,84,warn,'none',14)+
          path('M293 95L340 102L387 109',muted,1.3,'4 6')+dot(340,102,9,warn,bg)+
          L(152,180,152,218,warn,1.5)+L(340,116,340,218,warn,1.5)+
          text(152,276,t('重复','Duplicate'),warn)+text(340,276,t('缺测','Missing'),warn);break;
      }
      const tracks=[ [141,119,136,120,128,108,null,114,97],[179,206,177,193,170] ];
      art=many(3,i=>text(xs[i],39,['09:00','10:00','11:00'][i],n===3&&xs[i]===now?a:muted,'middle',19)+
        L(xs[i],55,xs[i],231,grid,1.6,'4 4'))+
        many(3,i=>L(105,[76,153,219][i],444,[76,153,219][i],grid,1))+
        text(23,83,t('化验','Lab'),ink,'start')+text(23,126,t('仪表 A','Meter A'),ink,'start')+text(23,197,t('仪表 B','Meter B'),ink,'start')+
        L(113,76,437,76,muted,1.8,'5 5')+dot(113,76,6,muted,bg)+
        many(2,i=>tracks[i].map((y,j)=>{
          const dx=i?81:40.5,x=113+j*dx,c=n===3&&x>now?line:i?muted:a;
          if(!i&&j===6)return dot(x,111,7,n===3&&!alt?line:warn,bg);
          if(!i&&j===2)return dot(x,y,4,warn,bg)+dot(x,116,4,warn,bg);
          return (j&&(i||j!==3&&j!==7)?L(x-dx,tracks[i][j-1],x,y,c,2.3):'')+dot(x,y,4,c,bg);
        }).join(''));
      if(n===2)art+=text(276,68,t('送检后 2 小时','2 hours later'),muted)+state(437,76,true)+text(240,267,t('报告在 11:00 可用','Report available at 11:00'),a, 'middle',20);
      else art+=L(now,54,now,228,a,2.1)+state(275,76,false)+(alt?state(437,76,true):dot(437,76,7,muted,bg))+
        text(240,267,alt?t('11:00 · 已收到报告','11:00 · Report received'):t('10:00 · 仍在等报告','10:00 · Awaiting report'),alt?a:warn,'middle',20);
      break;
    }
    case 'forecast':{
      // X=196 is the last available reading, with eight equally spaced samples ahead.
      const past=[173,165,196,191,175,186,145,149,130,158,136,141,121];
      const proj=[102,87,78,72,64,77,89,118],obs=[103,88,76,127,164,180,168,199];
      const trail=(ys,start,delta)=>ys.map((y,i)=>(i?'L':'M')+(start+delta*i)+' '+y).join('');
      const backdrop=many(6,i=>L(26,58+i*34,454,58+i*34,grid,1))+many(17,i=>L(28+i*26,53,28+i*26,228,grid,1,'2 5'));
      if(n===0){
        const arc=trail([163,127,144,118,94,117,130,103,115,94,97,110,134,158,148,185,169,193,157,164,...past,...obs],32,10.4);
        art=backdrop+path('M235 54H451V228H235Z','none',0,'',tint)+
          path(arc+'V228H32Z','none',0,'',glass)+path(arc,ink,2.7)+L(235,46,235,233,a,2,'6 4')+
          text(128,35,t('训练时段','Training'),ink,'middle',19)+text(348,35,t('留出时段','Held out'),a,'middle',19)+
          path('M33 238v7h192v-7M245 238v7h202v-7',muted,1.3)+text(240,278,t('时间 →','Time →'),muted);break;
      }
      const hist=trail(past,28,14),predict=trail([121,...proj],196,31),reveal=trail([121,...obs],196,31);
      art=backdrop+path(hist+'V228H28Z','none',0,'',glass)+
        (n===1?path('M112 58H196V228H112Z',a,1.2,'5 5',tint):'')+path(hist,ink,2.6)+
        L(196,48,196,233,muted,1.5,'5 5')+dot(196,121,5,a,bg)+text(196,35,t('起点','Cutoff'),muted)+
        text(100,257,t('历史读数','History'),muted)+many(8,i=>text(227+i*31,257,i+1,muted));
      if(n===1){
        art+=many(7,i=>dot(112+i*14,past[6+i],4,a,bg))+text(331,136,t('后续读数隐藏','Readings hidden'),muted)+
          text(331,286,t('预测步数','Steps ahead'),muted,'middle',16);
      }else{
        art+=L(30,30,51,30,a,2.5,'5 4')+text(59,36,t('预测','Forecast'),a,'start')+
          path(predict,a,2.6,'6 5')+many(8,i=>dot(227+31*i,proj[i],i===4?6:3.5,a,bg))+
          L(351,76,351,230,a,1.4,'3 4')+shine(dot(351,64,10,a,'none'));
        if(n===3&&!alt)art+=group('opacity=".3"',path('M289 78L320 72 351 64V164L320 127 289 76Z','none',0,'',tint))+
          path(reveal,warn,2.7)+many(8,i=>dot(227+31*i,obs[i],i===2?6:3.5,warn,bg))+
          dot(289,76,10,warn,'none')+L(289,88,289,230,warn,1.4,'3 4')+
          L(345,30,369,30,warn,2.6)+text(377,36,t('实测','Actual'),warn,'start')+
          path('M289 204v16m0-8h62m0-8v16M295 208l-6 4 6 4M345 208l6 4-6 4',ink,1.7)+
          text(320,196,t('晚 2 步','+2 steps'),ink,'middle',18);
        else art+=text(318,178,n===2?t('第 5 步见顶','Peak at step 5'):t('仅看原始预测','Forecast only'),a,'middle',19);
      }break;
    }
    case 'decisions':{
      const cap=alt?188:122,base=[68,98,151,185,191,221],shift=[68,98,92,150,158,203],chosen=alt?5:3;
      art=many(6,i=>L(44,55+i*37,450,55+i*37,grid,1))+
        many(6,i=>L(73+i*64,50,73+i*64,239,grid,1,'2 5'))+
        text(27,35,t('质量风险','Quality risk'),muted,'start')+text(451,285,t('成本 →','Cost →'),muted,'end',16.5)+
        path('M44 47V240H451M39 54l5-7 5 7',muted,1.6);
      if(n)art+=path('M45 '+cap+'H449V239H45Z','none',0,'',tint)+L(46,cap,450,cap,warn,1.6,'6 5')+
        text(449,cap-10,t('上限','Limit'),warn,'end');
      if(n>=2)art+=text(450,35,n===2?t('波动前 → 波动后','Before → After'):alt?t('仅 F 达标','Only F qualifies'):t('最低成本 · D','Lowest cost · D'),a,'end',18);
      art+=many(6,i=>{
        const x=73+i*64,y=n>=2?shift[i]:base[i],ok=!n||y>=cap,selected=n===3&&i===chosen;
        let g='';
        if(n===2&&i>1)g+=dot(x,base[i],5,muted,bg)+L(x,base[i]-6,x,y+9,muted,1.8)+path('M'+(x-4)+' '+(y+15)+'l4-6 4 6',muted,1.6);
        if(selected)g+=L(x,y+16,x,235,a,2,'4 3')+shine(dot(x,y,14,a,'none'));
        g+=dot(x,y,7,ok?a:warn,ok?blue:bg)+text(x,257,String.fromCharCode(65+i),selected?a:ink,'middle',selected?20:17);
        if(!ok)g+=L(x-4,y+4,x+4,y-4,warn,1.6);
        return g;
      });
      break;
    }
    case 'assembly':{
      // A common axis and the same nominal diameters drive each projection.
      const bore=alt?22:n?26:24,hue=alt?warn:a;
      const ellipse=(x,y,rx,ry,f,c=muted,w=1.25)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
      const barrel=(x,end,r,fill)=>path('M'+x+' '+(149-r)+'H'+end+'a'+r*.37+' '+r+' 0 0 1 0 '+(r*2)+'H'+x+'Z',muted,1.1,'',fill)+
        L(x,149-r*.64,end,149-r*.64,'#ffffff90',2)+L(x,149+r*.61,end,149+r*.61,'#071c4044',3)+
        ellipse(x,149,r*.37,r,steel);
      if(n<2){
        const left=n?180:277,shaft=n?65:58,end=n?181:176,hole=bore*1.8;
        const bushing=barrel(left+26,380,70,steel)+barrel(362,388,75,side)+
          barrel(left,left+32,88,steel)+ellipse(left,149,29,79,'none',muted)+
          ellipse(left,149,22,59,steel)+ellipse(left,149,hole*.37,hole,side,a,2)+
          many(8,i=>{const v=i*Math.PI/4+.38;return ellipse(left+25*Math.cos(v),149+69*Math.sin(v),2.3,5,side,muted,.8)})+
          many(3,i=>L(377+i*5,79,377+i*5,219,'#ffffff42',.9));
        const axle=barrel(shaft,end,43.2,blue)+barrel(shaft+14,shaft+21,43.2,side)+
          ellipse(shaft,149,14,38,steel,a)+ellipse(shaft,149,2,5,side);
        art=shade(bushing+axle)+L(25,149,448,149,ink,1,'11 5 2 5')+
          path('M105 101L82 66H37',muted,1.3)+text(34,50,t('轴','Shaft')+'  Ø24',ink,'start',20)+
          path('M'+left+' 101L'+(left+42)+' 51H441',a,1.4)+text(439,37,t('孔','Bore')+'  Ø'+bore,a,'end',20)+
          text(242,272,n?t('孔径增大 2 mm','Bore widened by 2 mm'):t('直径相同 · 间隙为零','Equal diameters · No clearance'),ink,'middle',19);
        if(!n)art+=arrow(201,168,232,a);
        break;
      }
      if(n===3&&!alt){
        art=text(113,40,t('端视图','End view'),muted)+text(340,40,t('剖视图','Section'),muted)+
          dot(114,144,77,muted,steel)+dot(114,144,69,muted,'none')+
          many(8,i=>{const v=i*Math.PI/4+.38;return dot(114+61*Math.cos(v),144+61*Math.sin(v),3.5,muted,bg)})+
          dot(114,144,45.5,a,bg)+dot(114,144,42,a,blue)+L(23,144,205,144,ink,1,'9 4')+L(114,57,114,232,ink,1,'9 4')+
          many(2,i=>path(i?'M257 189.5H411V207H282V221H257Z':'M257 98.5H411V81H282V67H257Z',muted,1.3,'',steel))+
          many(2,i=>many(12,j=>L(260+12*j,i?205:83,272+12*j,i?191:97,muted,.85)))+
          box(234,102,206,84,a,blue,2)+L(218,144,456,144,ink,1,'9 4')+
          many(2,i=>L(195,i?189.5:98.5,253,i?189.5:98.5,a,1,'3 5'))+
          path('M144 179L173 227V235H205',a,1.5)+path('M343 186V235H391',muted,1.4)+
          text(118,263,t('孔','Bore')+'  Ø26 mm',a,'middle',19)+text(344,263,t('轴','Shaft')+'  Ø24 mm',ink,'middle',19);break;
      }
      // End view and one enlarged radial section. Nominal geometry is concentric.
      art=dot(112,145,84,muted,steel)+dot(112,145,76,muted,'none')+
        many(8,i=>{const v=i*Math.PI/4+.38;return dot(112+67*Math.cos(v),145+67*Math.sin(v),4,muted,bg)})+
        dot(112,145,alt?48:52,hue,alt?amber:bg)+dot(112,145,alt?44:48,hue,blue)+
        L(20,145,205,145,ink,1,'8 4')+L(112,53,112,240,ink,1,'8 4')+
        dot(112,95,18,hue,'none')+path('M125 81L252 56M130 105L252 237',hue,1.25,'4 4')+
        text(349,35,t('单侧放大','Radial detail'),muted)+
        box(252,55,195,182,muted,bg,2)+box(252,55,195,68,muted,steel,2)+
        many(11,i=>L(256+i*17,110,270+i*17,95,muted,.9))+
        box(252,169,195,68,a,blue,2)+box(252,123,195,46,hue,alt?amber:bg,0)+
        path('M270 125V167M265 132l5-7 5 7M265 160l5 7 5-7',ink,1.6)+
        box(290,65,120,28,'none',bg,2)+box(290,190,120,28,'none',bg,2)+
        text(350,85,t('孔','Bore')+'  Ø'+bore,ink,'middle',18)+
        text(350,210,t('轴','Shaft')+'  Ø24',ink,'middle',18)+
        text(360,152,'1 mm',alt?'#422308':a,'middle',20)+
        text(240,272,alt?t('单侧干涉 1 mm','Interference · 1 mm per side'):t('单侧间隙 1 mm','Clearance · 1 mm per side'),hue,'middle',20);
      break;
    }
    case 'graphics':{
      // Identical footprints in axonometric, plan and section views.
      const parts=[[55,86,70],[170,78,136],[305,55,83]];
      const unit=(x,w,h,i,depth)=>{
        const y=222-h,top=y+9,d=depth?42:0;
        const casing=(X,Y,W,H,D,on=false)=>depth?iso(X,Y,W,H,D,on):box(X,Y,W,H,muted,on?blue:steel,1);
        let m=casing(x,211,w,11,d,0)+many(2,j=>box(x+5+j*(w-14),218,9,5,muted,side,1));
        if(i===0){
          // A low drive unit with a fan shroud and a service grille.
          m+=casing(x+3,top,w-6,211-top,d,false)+
            dot(x+27,top+24,19,muted,side)+dot(x+27,top+24,15,line,'none')+
            many(8,j=>{const v=j*Math.PI/4;return L(x+27+5*Math.cos(v),top+24+5*Math.sin(v),x+27+13*Math.cos(v+.35),top+24+13*Math.sin(v+.35),line,2)})+
            dot(x+27,top+24,4,muted,steel)+
            many(7,j=>L(x+54,top+7+j*5.5,x+w-10,top+7+j*5.5,muted,1.5))+
            box(x+5,top-9,33,8,muted,side,1);
        }else if(i===1){
          // Two vertical vessels, linked by a common manifold.
          if(depth)m+=iso(x+2,top+15,w-4,99,d,true);
          m+=path('M'+(x+18)+' '+(top+18)+'V'+(top-4)+'h41v21',muted,9)+
            path('M'+(x+18)+' '+(top+18)+'V'+(top-4)+'h41v21',steel,5);
          m+=many(2,j=>{
            const X=x+3+j*40;
            return box(X+6,195,22,16,muted,side,2)+box(X,top+4,33,102,muted,j?steel:blue,15)+
              L(X+9,top+19,X+9,top+91,'#ffffff7f',3)+
              many(2,k=>box(X-1,top+25+k*52,35,6,muted,steel,1))+
              dot(X+17,top+49,6,muted,'#f6f9ff')+L(X+17,top+49,X+20,top+46,ink,1.3);
          });
        }else{
          m+=casing(x+3,y,w-6,211-y,d)+
            box(x+9,top,37,24,muted,side,2)+L(x+15,top+8,x+26,top+8,'#9dceff',2)+
            L(x+15,top+14,x+37,top+14,'#9dceff',2)+many(5,j=>L(x+12,top+37+j*5,x+w-12,top+37+j*5,muted,1.5));
        }
        return m;
      };
      const measure=(x,X,y,c)=>L(x,y,X,y,c,1.8)+path('M'+(x+6)+' '+(y-4)+'l-6 4 6 4M'+(X-6)+' '+(y-4)+'l6 4-6 4',c,1.5);
      if(n<2){
        const floor=path('M23 243H376L456 203H103Z',muted,1.3,'',glass)+
          many(11,i=>L(39+33*i,242,117+33*i,203,grid,1))+
          many(4,i=>L(39+18*i,235-9*i,392+18*i,235-9*i,grid,1));
        art+=shade(floor);
        if(!n)art+=path('M104 202V27H454V202Z',muted,1.1,'',glass)+
          many(10,i=>L(109+37*i,32,109+37*i,202,grid,1.2))+
          many(2,i=>L(104,62+25*i,454,62+25*i,muted,1.3))+
          many(10,i=>box(110+34*i,64,29,21,line,tint,1));
        else art+=many(2,i=>{
          const x=i?248:141,w=i?57:29;
          return path('M'+x+' 222h'+w+'l42-21h-'+w+'Z',i?a:warn,1.2,'',i?tint:amber);
        });
        art+=shade(parts.map(([x,w,h],i)=>unit(x,w,h,i,true)).join(''));
        if(!n)art+=many(4,i=>iso(25+114*i,73,8,168,6,false))+
          path('M25 76H375L454 36H105Z',muted,1.3,'',steel)+
          many(17,i=>L(29+21*i,74,103+21*i,37,muted,1))+
          path('M25 76H375V86H25Z',muted,1.4,'',side)+
          many(3,i=>path('M'+(30+114*i)+' 117l36-31h38l36 31',muted,3))+
          path('M375 76L454 36V203L375 243Z',muted,1.2,'',glass);
        art+=text(240,279,n?t('屋顶隐藏 · 两条通道','Roof hidden · Two aisles'):t('车间与设备','Workshop and equipment'),muted,'middle',19);
      }else if(n===2){
        art=path('M35 48H443V238H35Z',muted,1.5,'',glass)+
          many(10,i=>L(52+40*i,49,52+40*i,237,grid,1))+
          many(4,i=>L(36,80+40*i,442,80+40*i,grid,1))+
          many(2,i=>many(4,j=>box(46+125*j,45+187*i,10,10,muted,side,1)))+
          parts.map(([X,w,h],i)=>{
            const x=X+28;
            return shade(box(x,94,w,88,muted,steel,3))+
              (i===1?many(2,j=>dot(x+19+40*j,139,16,muted,j?steel:blue)+dot(x+19+40*j,139,6,muted,glass)):
                many(6,j=>L(x+9,107+j*12,x+w-9,107+j*12,muted,1.2)))+
              text(x+w/2,80,'0'+(i+1),ink);
          }).join('')+
          L(44,139,436,139,warn,2.5,'11 5 2 5')+text(49,128,'A',warn)+text(431,128,'A',warn)+
          measure(169,198,201,warn)+measure(276,333,201,a)+
          text(240,272,t('俯视图 · A–A 剖切位置','Plan · Section A–A'),ink,'middle',19);
      }else{
        const off=28;
        art=path('M36 224H443V234H36Z',muted,1.2,'',steel)+
          many(24,i=>L(38+16.7*i,233,46+16.7*i,225,muted,1));
        if(alt)art+=path('M38 223V49H441V223M41 60H439',muted,6)+
          many(16,i=>path('M'+(44+24*i)+' 59l12-11 12 11',muted,1.5));
        art+=parts.map(([x,w,h],i)=>unit(x+off,w,h,i,false)).join('');
        if(alt)art+=path('M236 65V83M232 69l4-5 4 5M232 79l4 5 4-5',warn,2)+
          path('M242 74H334l12 15',warn,1.6)+text(364,109,t('净空','Headroom'),warn);
        else art+=L(169,97,169,206,warn,1)+L(198,97,198,206,warn,1)+
          L(276,97,276,206,a,1)+L(333,97,333,206,a,1)+path('M169 109H79V90',warn,1.4)+text(79,76,t('较窄','Narrower'),warn,'middle',19)+
          measure(169,198,188,warn)+measure(276,333,188,a);
        art+=text(240,273,alt?t('A–A 剖面 · 顶部净空','Section A–A · Headroom'):t('A–A 剖面 · 通道净距','Section A–A · Aisle widths'),ink,'middle',19);
      }
      break;
    }
    case 'systems':{
      const fixed=n===3&&!alt,flag=n===1||alt,cc=fixed?a:flag?warn:ink;
      const cx=118,cy=136,polar=(v,r)=>[cx+r*Math.cos((.75+1.5*v/100)*Math.PI),cy+r*Math.sin((.75+1.5*v/100)*Math.PI)];
      const ring=(v,w,r,c,width)=>path('M'+polar(v,r)+'A'+r+' '+r+' 0 '+(w-v>66.67?1:0)+' 1 '+polar(w,r),c,width);
      art=shade(path('M102 209H134V249H102Z',muted,1,'',steel)+box(93,229,50,12,muted,steel,3)+dot(cx,cy,91,muted,side)+dot(cx,cy-2,88,line,steel))+
        dot(cx,cy,79,muted,bg)+ring(0,100,69,line,5)+ring(0,68,69,a,5)+
        many(51,i=>L(...polar(i*2,62),...polar(i*2,i%5?58:51),i<=34?a:muted,i%5?1:2))+
        many(4,i=>dot(...polar(i*100/3,84),2.5,muted,steel))+
        path('M112 134L'+polar(68,66)+'L122 141Z',a,2,'',blue)+dot(cx,cy,9,a,steel)+dot(cx,cy,3,a)+
        text(cx,181,'68',a,'middle',29)+text(cx,33,t('仪表读数','Instrument'),muted)+text(cx,274,'09:00',ink,'middle',20);
      const signature=(x,y)=>'<g transform="translate('+x+' '+y+')">'+path('M0 12Q19-14 9 15T27 6Q14 21 31 12T44 10Q36 18 55 12M9 21L63 12',a,2)+'</g>';
      art+=shade(box(242,60,206,190,line,steel,9)+box(238,54,206,190,line,glass,9)+box(233,48,206,190,line,bg,9))+
        box(297,41,79,14,muted,steel,5)+text(336,84,n?t('电子批记录','Batch record'):t('设备日志','Equipment log'),ink,'middle',19)+
        L(251,96,421,96,line,1.5)+text(251,127,'09:00',muted,'start')+text(390,129,n?'86':'68',n?warn:a,'end',25);
      if(!n){
        art+=state(415,120,true)+many(26,i=>L(254+6.4*i,163+Math.sin(i*.37)*8,254+6.4*(i+1),163+Math.sin((i+1)*.37)*8,a,2))+
          text(336,214,t('读数已保存','Reading saved'),a);
      }else{
        art+=L(250,169,421,169,line,1)+signature(337,141)+text(251,160,t('签名','Signed'),muted,'start',16);
        if(n===1)art+=state(415,120,false)+text(336,210,t('录入有误','Digits reversed'),warn,'middle',19);
        else art+=text(251,198,t('更正','Correction'),muted,'start')+text(411,199,'68',a,'end',24)+
          text(251,224,t('数字填反','Reversed'),muted,'start',15.5)+(fixed?signature(367,203):'');
      }
      art+=text(338,274,[t('已核对','Match'),t('68 ≠ 86','68 ≠ 86'),t('等待复核','Awaiting review'),alt?t('已退回 · 仍为 86','Returned · still 86'):t('复核通过 · 68','Approved · 68')][n],cc,'middle',19);
      break;
    }
    case 'integration':{
      const X=v=>126+44.5*v,cut=X(4),ack=X(1),end=X([.65,2.2,7,7][n]),reply=n>0&&!alt,respond=n>1&&!alt;
      art=box(104,48,349,190,line,glass,10)+many(8,j=>L(X(j),53,X(j),233,line,1,'3 5'))+
        many(3,i=>L(110,97+i*61,447,97+i*61,line,1)+text(21,88+i*61,t(['指令','应答','读数'],['Command','Reply','Reading'])[i],muted,'start',16))+
        many(8,i=>text(X(i),259,i===7?'7 s':i,muted,'middle',16))+
        L(126,52,126,234,muted,1.4,'4 4')+path('M110 97H126V68H'+end,a,3.5)+shine(dot(126,68,4.5))+
        text(22,32,[t('发送指令','Command sent'),t('确认收到了吗？','Did it arrive?'),t('模拟回放','Simulation'),alt?t('通信检查','Connection check'):t('复测对比','Retest')][n],ink,'start',19);
      if(reply)art+=path('M110 158H'+ack+'V129h15v29H'+end,ink,3.2)+dot(ack,129,4,ink)+L(ack,112,ack,237,ink,1.5,'4 5');
      else art+=L(110,158,end,158,alt?warn:ink,2.6,alt?'5 5':'');
      art+=L(110,219,respond?cut:end,219,a,3.3);
      if(respond){
        art+=box(ack,174,cut-ack,60,'none',tint,0)+L(ack,219,cut,219,a,3.3)+L(cut,107,cut,237,a,1.4,'4 4')+
          path('M304 219C325 219 335 181 367 181H438',a,3.5)+shine(dot(cut,219,4.5))+
          path('M177 193H298M183 188L177 193 183 198M292 188L298 193 292 198',ink,1.5)+
          box(215,179,47,28,line,bg,12)+text(238,199,'3 s',ink,'middle',18);
        if(n===3)art+=path('M110 224H304C327 224 335 188 367 188H438',ink,2.4,'5 5')+
          L(208,26,228,26,a,3)+text(235,32,t('模拟','Simulated'),a,'start',16)+
          L(333,26,353,26,ink,2,'4 4')+text(359,32,t('复测','Retest'),ink,'start',16);
      }else if(alt)art+=state(ack,158,false)+text(312,143,t('没有应答','No reply'),warn);
      else if(n===1)art+=text(358,144,t('第 1 秒收到应答','Reply at 1 s'),ink)+text(348,205,t('读数还没变','No change'),a);
      art+=text(267,280,[t('从发出指令开始计时','Time from command'),t('等待读数变化','Waiting for the sensor'),t('经过 3 秒，读数开始变化','Reading rises 3 s after reply'),alt?t('无法确认指令是否送达','Delivery unconfirmed'):t('两条曲线均在第 4 秒上升','Both traces rise at 4 s')][n],alt?warn:muted,'middle',16.5);
      break;
    }
    case 'transfer':{
      const received=[0,5,9,12][n],bad=n===1||alt,cc=bad?warn:a;
      const server=(x,y)=>shade(iso(x,y,80,79,23))+
        many(3,i=>box(x+5,y+6+i*23,70,18,muted,side,3)+many(8,k=>L(x+11+k*4,y+11+i*23,x+11+k*4,y+19+i*23,line,1.3))+
          dot(x+65,y+15+i*23,2.2,a,glass))+
        L(x+91,y+9,x+91,y+56,muted,1.2);
      art=server(32,61)+server(350,61)+text(83,34,t('发送端','Sender'),ink)+text(398,34,t('接收端','Receiver'),ink)+
        L(136,98,347,98,line,9)+L(136,98,347,98,bad?warn:a,2,'3 6')+
        text(242,69,n===1?t('中断','Disconnected'):n===3?alt?t('校验失败','Mismatch'):t('校验通过','Verified'):n===2?t('继续传输','Resuming'):t('连接建立','Connected'),cc,'middle',18);
      if(n===1||n===3)art+=state(241,98,!bad);
      else art+=many(3,i=>iso(167+i*51,90,22,18,8,true))+path('M328 90l10 8-10 8',a,2.6);
      art+=text(242,143,received+' / 12 KiB',ink,'middle',20)+
        many(12,i=>{
          const x=29+i*35,highlight=n===2&&i>=5&&i<9,error=i===8&&alt;
          if(i>=received)return box(x,180,27,40,line,glass,4);
          return iso(x,180,27,40,7,highlight||n===3&&!error)+
            (error?box(x+1,181,25,38,warn,amber,3)+path('M'+(x+7)+' 193l13 14m0-14l-13 14',ink,2.5):
             many(3,j=>L(x+7+6*j,189,x+7+6*j,198,line,1.4)));
        });
      if(n===1||n===2)art+=path('M200 227v15h40v10',a,1.6)+dot(200,227,3.2,a);
      if(alt)art+=path('M322 227v15h-82v10',warn,1.6)+dot(322,227,3.2,warn);
      art+=text(240,275,[t('每格 1 KiB','1 KiB per block'),t('已保存 5,120 字节','5,120 bytes saved'),t('保留 5 格，新增 4 格','5 saved + 4 new blocks'),alt?t('第 9 格内容不符','Block 9 differs'):t('文件长度和内容均一致','Length and contents match')][n],cc,'middle',19);
      break;
    }
    case 'deployment':{
      // The same four components move from the installer to the on-site server.
      const parts=t(['应用','模型','索引','程序库'],['App','Model','Index','Library']);
      const fan=(cx,cy)=>dot(cx,cy,18,muted,bg)+many(8,i=>'<g transform="rotate('+i*45+' '+cx+' '+cy+')">'+path('M'+cx+' '+cy+'q-9-9 -3-15q7 0 7 5l-4 10Z',line,.6,'',side)+'</g>')+dot(cx,cy,4,muted,steel);
      const rack=()=>shade(iso(289,83,122,142,33))+
        many(4,i=>{const y=91+23*i,fail=alt&&i===3;
          return box(295,y,110,20,fail?warn:muted,fail?amber:side,3)+
            many(10,k=>L(303+k*4,y+5,303+k*4,y+15,line,1.4))+
            box(351,y+6,21,8,line,bg,1)+dot(393,y+10,3,fail?warn:a,fail?warn:glass);
        })+fan(323,200)+fan(377,200)+many(6,i=>L(419,159+i*7,437,150+i*7,muted,1.2));
      const page=(x,y)=>shade(box(x+10,y+9,196,157,line,steel,8)+box(x+5,y+5,196,157,line,glass,8)+
          box(x,y,196,157,line,bg,8))+box(x+70,y-4,56,11,muted,steel,4);
      if(!n){
        art=rack()+text(110,39,t('外部网络','Internet'),muted)+text(365,39,t('现场服务器','On-site server'),ink)+
          shade(path('M54 169C11 162 20 112 59 109C65 53 152 58 159 117C203 116 209 173 163 173H59Z',muted,1.8,'',steel))+
          path('M85 133l24-23 23 23M109 111v46',a,3)+path('M203 143H281',warn,2.2,'5 6')+
          state(242,143,false)+text(111,214,t('无法下载','No downloads'),warn)+
          text(240,271,t('先核对硬件和运行环境','Check hardware and software first'),ink,'middle',19);
      }else if(n===1){
        art=page(25,71)+text(124,40,t('安装清单','Version list'),ink)+text(360,40,t('离线安装包','Offline installer'),a)+
          many(4,i=>{
            const y=97+34*i;
            return text(41,y,parts[i],ink,'start',17)+text(195,y,'v'+(i+2),a,'end',17)+
              (i<3?L(40,y+10,206,y+10,line,1):'')+
              path('M232 '+(y-6)+'H255L288 '+(y+12),muted,1.4,'4 4');
          })+
          shade(iso(293,202,107,21,32))+many(4,i=>{const y=183-i*34;return iso(293,y,107,18,32,i===3)+
              L(302,y+9,331,y+9,line,2)+many(3,j=>dot(372+j*8,y+9,1.6,muted,glass))})+
          text(240,272,t('四项安装文件，全部随包带到现场','All four components travel together'),ink,'middle',19);
      }else if(n===2||alt){
        art=rack()+page(24,68)+text(122,39,t('逐项核对','Installation check'),ink)+text(367,39,t('现场安装','Installed'),muted)+
          many(4,i=>{
            const bad=alt&&i===3,y=99+34*i;
            return text(41,y,parts[i],bad?warn:ink,'start',17)+text(143,y,bad?t('缺失','Missing'):'v'+(i+2),bad?warn:muted,'middle',16)+state(200,y-5,!bad);
          })+arrow(239,147,277,alt?warn:a);
        if(!alt)art+=state(77,265,true)+text(99,271,t('功能通过','Workflow OK'),ink,'start')+
          state(268,265,true)+text(290,271,t('恢复通过','Recovery OK'),ink,'start');
        else art+=text(240,272,t('补装程序库，再复测','Install the library and retest'),warn,'middle',19);
      }else{
        art=page(24,68)+text(121,39,t('交接资料','Handover notes'),ink)+
          many(4,i=>{const y=99+i*34;return state(50,y-6,true)+text(76,y,t(['安装清单','验收结果','遗留问题','复测步骤'],['Install list','Test results','Open issues','Retest steps'])[i],ink,'start')})+
          arrow(238,144,280)+shade(path('M291 207V94Q291 86 299 86H338L352 98H427Q435 98 435 106V206Z',muted,1.5,'',side)+
          box(304,107,121,84,line,bg,4)+box(311,113,122,82,muted,glass,4)+path('M292 210L307 136Q309 129 317 129H448L432 206Q431 213 423 213H300Z',a,1.5,'',blue))+
          L(331,148,399,148,line,3)+L(329,157,377,157,line,2)+text(369,242,t('维护团队','Maintenance'),a)+
          text(240,279,t('按记录复现现场环境','Ready to repeat the checks'),ink,'middle',18);
      }
      break;
    }
    case 'immersive':{
      // The controller moves exactly as far as the held part. The visor frames the user's view.
      const hand='M53 66C49 40 75 24 102 35Q120 43 114 61Q109 80 87 88L72 156Q69 176 49 176Q28 175 34 149L49 91Q55 79 53 66Z';
      const ring='M30 71C17 53 30 28 54 17C84 3 123 4 138 25C150 46 132 70 102 80C78 88 43 87 30 71Z';
      const grip=shade(path(ring,muted,1.3,'',steel)+path('M42 64C31 49 44 33 63 25C88 14 115 16 126 31C136 45 119 61 100 69C79 76 53 78 42 64Z',muted,1,'',bg)+
        path('M87 76Q111 78 98 99L82 106Z',muted,1.5,'',side)+path(hand,muted,1.5,'',steel)+
        path('M43 134L57 89Q62 81 73 91L57 158Q49 166 42 155Z',line,1,'',side)+
        path('M70 80Q82 92 103 73T113 48Q101 31 75 41Q47 51 70 80Z',muted,1.5,'',side)+
        dot(81,55,10,muted,steel)+dot(81,52,7,line,side)+dot(99,57,4,line,steel)+dot(91,69,4,a,glass)+
        path('M27 60C32 87 75 92 111 75',muted,4)+path('M28 58C34 82 74 88 110 73',steel,3)+
        path('M42 169Q26 194 61 187Q73 183 62 175',muted,1.5));
      const controller=(x,y)=>'<g transform="translate('+x+' '+y+') scale(.76)">'+grip+'</g>';
      const block=(x,y)=>shade(iso(x,y,48,47,17,true))+L(x+8,y+10,x+8,y+36,line,1.5)+
        L(x+14,y+10,x+14,y+36,line,1.5)+many(3,i=>dot(x+27+i*6,y+37,1.2,line,bg));
      const bench=(x,y,w)=>shade(iso(x,y,w,15,24))+
        L(x+7,y+8,x+w-8,y+8,a,1.7)+many(2,i=>box(x+10+(w-38)*i,y+15,18,7,muted,side,2));
      const disk=(x,y)=>shade(path('M'+(x-26)+' '+(y-14)+'a26 11 0 0 1 52 0v14a26 11 0 0 1 -52 0Z',muted,1.4,'',side)+
        '<ellipse cx="'+x+'" cy="'+(y-14)+'" rx="26" ry="11" stroke="'+muted+'" fill="'+steel+'"/>'+
        '<ellipse cx="'+x+'" cy="'+(y-14)+'" rx="13" ry="5" stroke="'+muted+'" fill="'+bg+'"/>');
      if(n<2){
        const shift=n?83:0;
        art+=text(240,35,n?t('向右平移','Move to the right'):t('按下扳机，选中方块','Squeeze the trigger to select'),ink,'middle',19)+
          bench(310,204,121)+disk(395,194)+text(378,264,t('操作台','Workbench'),muted);
        if(n===1)art+='<g transform="translate(12 85) scale(.76)">'+path(hand,muted,1.4,'5 5')+path(ring,muted,1.4,'5 5')+'</g>'+
          path('M192 100h48v47h-48Z',muted,1.5,'4 5')+arrow(62,62,145)+arrow(204,62,287);
        art+=controller(12+shift,85)+shine(L(116+shift,112,192+shift,124,a,2.4,'5 5'))+block(192+shift,100)+
          dot(192+shift,124,4,a,bg)+text(133,263,n?t('移动距离相同','Equal travel'):t('手柄','Controller'),a);
      }else{
        art+=shade(path('M28 134Q28 69 92 63Q239 46 388 63Q452 69 452 134V184Q448 237 390 238L292 235Q275 235 259 214Q240 193 221 214Q205 235 188 235L87 238Q32 238 28 184Z',muted,1.6,'',steel)+
          path('M44 134Q44 82 98 78Q240 61 382 78Q436 82 436 134V180Q432 222 383 222H291L259 198Q240 183 221 198L189 222H93Q47 222 44 180Z',muted,2,'',glass))+
          box(215,55,50,8,muted,side,4)+dot(240,59,2.3,a)+
          path('M73 133V111Q73 100 88 100H104M399 133V111Q399 100 384 100H368M73 168V187Q73 201 87 201H103M400 168V187Q400 201 385 201H369',a,1.7)+
          text(240,32,t('头显视角','Headset view'),ink,'middle',19)+bench(253,182,122);
        if(n===2||alt){
          art+=disk(343,173)+block(alt?131:271,alt?145:101);
          if(!alt)art+=L(126,176,271,125,a,2,'5 5')+dot(271,125,4,a,bg)+path('M291 153v19m-6-6 6 6 6-6',a,2);
          else art+=state(223,134,false);
        }else art+=disk(317,168)+block(292,108)+state(185,138,true);
        art+=text(240,274,n===2?t('方块悬在台面上方','Cube above the bench'):alt?t('方块落在台外 · 未合成','Off the bench · still separate'):t('合成完成 · 一件成品','Assembled · one component'),alt?warn:a,'middle',19);
      }
      break;
    }
  }
  return '<svg viewBox="0 0 480 300" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><defs>'+defs+'</defs>'+art+'</svg>';
}

const alternateStep={
 "workspace": [
  "孔位重叠",
  "Overlap"
 ],
 "generation": [
  "缺少记录",
  "Missing note"
 ],
 "retrieval": [
  "证据不足",
  "No evidence"
 ],
 "vision": [
  "前五命中率",
  "Top-5"
 ],
 "efficiency": [
  "复核准确率",
  "Accuracy"
 ],
 "alignment": [
  "十一点回放",
  "11:00 replay"
 ],
 "forecast": [
  "仅看预测",
  "Forecast only"
 ],
 "decisions": [
  "收紧上限",
  "Tighter limit"
 ],
 "assembly": [
  "干涉检查",
  "Interference"
 ],
 "graphics": [
  "顶部净空",
  "Headroom"
 ],
 "systems": [
  "退回申请",
  "Returned"
 ],
 "integration": [
  "应答缺失",
  "No reply"
 ],
 "transfer": [
  "校验失败",
  "Mismatch"
 ],
 "deployment": [
  "缺少组件",
  "Missing file"
 ],
 "immersive": [
  "落在台外",
  "Off target"
 ]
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
      ${[0,1,2,3].map(i=>'<button type="button" data-step="'+i+'"><small>'+pad(i+1)+'</small><span></span></button>').join('<i aria-hidden="true"></i>')}
    </div>
    <div class="flow-stage">
      <div class="flow-copy">
        <h3></h3>
        <div class="pitch-control" hidden>
          <label for="plate-pitch">${t('调整两孔的中心距','Adjust center spacing')}<output for="plate-pitch"></output></label>
          <input type="range" min="18" max="44" step="1" value="32" id="plate-pitch">
        </div>
        <p aria-live="polite"></p>
        <div class="flow-actions"><button type="button" data-advance></button><button type="button" data-compare></button></div>
      </div>
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span></figcaption></figure>
    </div>
  </section>`;
}
export function mountDiagrams(root,t,stories){
  const entries=examples(t),$=s=>root.querySelector(s),opts=$('select');
  const steps=Array.from(root.querySelectorAll('[data-step]'));
  const range=$('#plate-pitch'),control=$('.pitch-control');
  let id,stage=0,alt=false,spacing=32;
  range.oninput=()=>{
    spacing=Number(range.value);
    alt=spacing<=24;
    update();
  };
  function update(){
    const info=entries[id];
    const adjust=id==='workspace'&&stage===3;
    control.hidden=!adjust;
    progress.set(id,[stage,alt,spacing]);
    steps.forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===stage));el.toggleAttribute('data-done',i<stage)});
    if(!adjust){
      $('.flow-copy h3').textContent=info[0];
      $('.flow-copy p').textContent=info[alt?6:stage+1];
    }
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=alt?t('返回原结果','Original result'):info[5];
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    root.classList.toggle('adjusting',adjust);
    if(adjust){
      const distance=spacing-24;
      range.value=spacing;
      range.style.setProperty('--portion',((spacing-18)/26*100)+'%');
      range.setAttribute('aria-valuetext',spacing+' mm');
      $('output').textContent=spacing+' mm';
      $('.flow-copy h3').textContent=t('两个孔靠多近会连在一起？','How close can the holes be?');
      $('.flow-copy p').textContent=distance>0?
        t('孔径固定为 24 毫米。两孔中心相距 '+spacing+' 毫米，中间还剩 '+distance+' 毫米宽的材料。向左拖动滑块，看看这段间隔怎样变化。','Each hole is 24 mm across. At '+spacing+' mm between centers, '+distance+' mm of material remains. Move the slider left to close the gap.'):
        distance===0?t('孔距与孔径相等，两孔刚好相切。再靠近 1 毫米，两个孔就会连在一起。','The center distance equals the diameter. The holes just touch. Move them 1 mm closer and they overlap.'):
        t('中心距比孔径小 '+(-distance)+' 毫米，两个孔已经连在一起。橙色是重叠区域。要让两个孔分开，中心距必须大于 24 毫米。','The holes overlap by '+(-distance)+' mm, shown in orange. To keep them separate, move the centers more than 24 mm apart.');
      steps[3].lastElementChild.textContent=distance===0?t('两孔相切','Touching'):alt?t('孔位重叠','Overlap'):names[3];
      $('[data-compare]').textContent=alt?t('恢复 32 mm','Reset to 32 mm'):t('试试 20 mm','Try 20 mm');
    }
    $('.flow-art').innerHTML=draw(id,stage,alt,t,spacing);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'&&stage>=2?t('CIFAR-10 · 公开实验结果','CIFAR-10 · Published benchmark'):
      id==='decisions'||id==='forecast'?t('模拟数据 · 离线演示','Simulated data · Offline example'):
      id==='workspace'?t('设计示例 · 尺寸仅作演示','Illustrative dimensions'):
      id==='retrieval'?t('示例文档 · 虚构条款','Sample documents · Fictional clauses'):
      id==='vision'?t('检索示意 · 非真实手术画面','Retrieval example · Illustrated frame'):t('流程示意','Illustrative example');
    $('.flow-note').textContent=note;
  }
  const set=(i,state=false)=>{if(id==='workspace'&&i!==3)spacing=32;stage=i;alt=state;update()};
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i,i===3&&alt);
    btn.onkeydown=e=>{
      const idx={Home:0,End:3,ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4}[e.key];
      if(idx===undefined)return;
      e.preventDefault();steps[idx].focus({preventScroll:true});set(idx,idx===3&&alt);
    };
  });
  $('[data-advance]').onclick=()=>set((stage+1)%4);
  $('[data-compare]').onclick=()=>{if(id==='workspace')spacing=alt?32:20;set(3,!alt)};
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
    [stage,alt,spacing]=progress.get(id)||[0,false,32];
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update();
  };
}
