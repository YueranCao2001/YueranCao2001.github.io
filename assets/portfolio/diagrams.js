import {plot} from './ink.js?v=prism-29';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state is the alternative outcome. Plate spacing uses live dimensions.
function examples(t){
  return {
    workspace:{compare:t("将孔距改为 20 mm","Try 20 mm spacing"),steps:[
      t(["把设计意图拆成建模参数","工作台从自然语言中提取几何特征和尺寸，并把它们标在草图上。这个设计要求在同一块板上开两个孔，孔径为 2.4 厘米，中心距为 40 毫米。"],
        ["From a request to a dimensioned sketch","A modeling tool needs geometry, dimensions and units. The workspace maps the request onto a sketch of the plate, with two holes 2.4 cm in diameter and their centers 40 mm apart."]),
      t(["统一单位，算出孔间余量","草图里混用了厘米和毫米。把孔径换算成 24 毫米后，就能用中心距减去两个半径。两孔之间剩下 16 毫米的材料，这也是下一步核对模型的依据。"],
        ["Check the gap in a common unit","Converting the diameter to 24 mm puts both dimensions on the same scale. Subtracting the two radii from the 40 mm spacing leaves 16 mm of material between the holes."]),
      t(["把确认的尺寸交给建模工具","工程师核对参数后，建模程序沿两个孔的轴线将板材切穿。蓝色圆柱表示要去掉的体积，剖开的孔壁可以用来检查切削方向和深度。"],
        ["Cut the two through holes","Once the engineer confirms the dimensions, the modeling tool cuts along both axes. The blue cylinders show the volumes removed. The exposed walls show that both cuts pass through the plate."]),
    ]},
    generation:{compare:t("移除记录 B","Remove note B"),steps:[
      t(["先区分进展和计划","把多份记录整理成简报时，时间和完成状态会影响结论。记录 A 确认装配已经完成，记录 B 只说明测试安排在周五。两条记录分别支持不同的说法。"],
        ["Separate completed work from plans","A progress report needs to preserve the status of each event. Record A confirms that assembly is complete. Record B schedules a test for Friday and says nothing about its outcome."]),
      t(["让草稿保留每句话的出处","模型把两条记录压缩成简报，并在各句旁标出来源。草稿里出现了“测试已通过”，顺着标记 B 就能找到这句话需要核对的原文。"],
        ["Trace each claim to its source","The model drafts a short update and attaches a reference to each statement. The draft now says the test passed. Reference B points to the exact entry a reviewer needs to check."]),
      t(["核对引文能否支持结论","逐句对照后，装配进度与原文相符，测试结论却超出了记录 B 的内容。测试日期只能证明有这项安排，无法证明测试已经完成或通过。"],
        ["Does the citation support the claim?","The assembly update matches its source. The second citation is real, but a scheduled date establishes only that a test is planned. It provides no evidence of a passing result."]),
      t(["按证据修订简报","保留有依据的装配进度，把测试结果改回“周五将测试”。两句话仍分别指向 A 和 B，审核人可以逐条复查，也能看出哪项工作还有待完成。"],
        ["Revise the unsupported statement","Keep the assembly update and change the second claim to “Testing is scheduled for Friday.” Both references remain attached so a reviewer can verify what is complete and what is still pending."]),
      t(["缺少原文时，暂缓写入结论","移除记录 B 后，连测试日期也失去了依据。简报保留已经核实的装配进度，将测试安排标为待核对，等补齐原始记录后再更新。"],
        ["Flag the missing evidence","Without record B, even the Friday date is unverified. The report keeps the confirmed assembly update and flags the test for review until someone can supply the missing record."]),
    ]},
    retrieval:{compare:t("移除规格说明","Remove the spec"),steps:[
      t(["从问题中找出检索条件","查找技术参数，先明确部件和属性。以零件 B 的螺栓规格为例，检索命中了四页资料，其中有已过期的版本，也有当前用户无权查看的页面。"],
        ["Identify the part and the property","The question names a part and a property to look up. Four pages match the request for the bolt size for part B. One is out of date and another requires additional access."]),
      t(["先核对权限和版本，再排序","排除过期的第 12 页和当前用户无权查看的第 41 页。剩下两页中，第 24 页直接讨论螺栓规格，因此排在只展示装配关系的第 37 页之前。"],
        ["Filter eligible sources before ranking","Page 12 is obsolete and page 41 requires additional access. Of the remaining pages, the bolt specification on page 24 ranks above the assembly drawing on page 37."]),
      t(["定位能回答问题的条款","装配图标出了零件 B 的位置，却没有注明螺栓规格。第 24 页第 8 条明确要求使用 M8，可以作为这次选型的依据。"],
        ["Locate the clause that specifies M8","The drawing identifies part B but gives no bolt size. Clause 8 on page 24 explicitly calls for M8. That distinction determines which passage belongs in the answer."]),
      t(["让答案可以回到原文复核","工作台在 M8 旁附上第 24 页第 8 条，工程师可以回到原文复核适用条件。再移除这页规格说明，看看只剩装配图时，系统会怎样回答。"],
        ["Return a verifiable answer","The answer pairs M8 with page 24, clause 8. An engineer can check that the requirement applies to this part. Removing the specification tests what happens when that evidence disappears."]),
      t(["缺少规格说明，暂不选型","剩下的装配图只能确认零件位置。工作台提示需要补充有效的规格说明，暂不推荐螺栓尺寸，避免把未经核实的参数带入后续设计。"],
        ["Withhold the size when evidence is missing","Only the part location can be verified from the drawing. The system asks for a valid specification and leaves the size unresolved so an unverified dimension never enters the design."]),
    ]},
    vision:{compare:t("改看前五名","Show Top-5"),steps:[
      t(["把画面匹配转成排序问题","给定一帧视频，任务是从七条候选描述中找出最符合画面的一条。图中用 A 到 G 代替阶段描述，D 是人工标注的答案，供后面检验排序。"],
        ["Define the retrieval task","Given one video frame, the model ranks seven descriptions of surgical phases. The illustration abbreviates them as A through G. The annotation identifies D as the reference for evaluating the ranking."]),
      t(["让图像和文字可以直接比较","图像编码器提取画面特征，文本编码器分别处理七条描述。两类向量映射到同一空间后，每一对图文都能得到一个相似度分数。"],
        ["Encode both inputs in a shared space","Separate encoders turn the frame and the seven descriptions into vectors. Mapping them into a shared space makes it possible to score how closely each description matches the image."]),
      t(["看正确描述排在第几位","按相似度从高到低排列，正确答案 D 排在第三。只向用户展示第一项会错过它，展示五个候选则能找到它。两种使用方式需要分别评估。"],
        ["Inspect the rank of the correct match","D ranks third by similarity. A system that returns one answer would miss it, while a reviewer given five candidates would see it. These two uses call for different evaluation criteria."]),
      t(["只看首选，适配带来多大提升","在相同的 184,578 帧上，正确描述排第一的比例从 17.77% 升至 51.55%，提高 33.78 个百分点。评估集包含训练帧，结果只反映这组数据上的变化。"],
        ["Measure the gain at rank one","Across the same 184,578 frames, adaptation raised Top-1 accuracy from 17.77% to 51.55%, a gain of 33.78 percentage points. This set includes frames used for training."]),
      t(["扩大候选范围，重看命中率","允许从前五项里挑选时，命中率从 83.96% 升至 96.18%。这个指标衡量候选列表能否收录正确描述。要判断对新视频的效果，仍需用独立视频评估。"],
        ["Evaluate a shortlist of five","Top-5 accuracy rose from 83.96% to 96.18%. This measures how often the correct description reaches the shortlist. Performance on unseen footage would require a separate evaluation on held-out videos."]),
    ]},
    efficiency:{compare:t("再看准确率","Revisit accuracy"),steps:[
      t(["先固定模型和测试环境","压缩实验需要一个可比的起点。用已剪枝 50% 的 ResNet-18 作为基线，把特征提取和最终分类分开看，并在同一台 CPU 上测量推理表现。"],
        ["Establish a hardware baseline","The baseline is a ResNet-18 with 50% pruning. Separating feature extraction from the final classifier makes it possible to change one component and measure both versions on the same CPU."]),
      t(["只改分类层的计算精度","保留前面的特征提取网络，只对最后的全连接层做动态 INT8 量化。这样可以单独观察这一层从浮点计算切换到整数计算后，整个模型的表现如何变化。"],
        ["Quantize just the classifier","Dynamic INT8 quantization changes the final fully connected layer while leaving the feature extractor intact. This isolates the effect of changing one layer on the performance of the entire network."]),
      t(["在同一批图像上复测准确率","两版模型在 CIFAR-10 测试集上的分类准确率都是 81.6%。确认这项指标没有下降后，还要计入其余网络层的计算，比较整次推理耗时。"],
        ["Check accuracy on identical inputs","Both versions classified 81.6% of the CIFAR-10 test images correctly. With accuracy unchanged, the remaining question is how much time a complete pass through the network takes."]),
      t(["实测整次推理，延迟反而增加","在这台 CPU 上，单次推理从 2.438 毫秒增至 2.605 毫秒。只量化最后一层没有加快整个模型，部署时还得在目标设备上比较其他压缩方案。"],
        ["Measure latency across the full model","Inference time increased from 2.438 to 2.605 ms on this CPU. Quantizing the final layer alone gave no speedup. Other compression choices need benchmarking on the intended hardware."]),
      t(["准确率相同，该选哪一版？","两版准确率相同，量化版每次却多用 0.167 毫秒。如果部署目标是降低延迟，这次改动就没有达到要求。换一台设备或扩大量化范围后需要重新测试。"],
        ["Weigh accuracy against deployment cost","Accuracy held steady, but each inference took 0.167 ms longer. This configuration misses a latency reduction goal. Results could differ with another processor or a larger share of the network quantized."]),
    ]},
    alignment:{compare:t("推进到 11 点","Advance to 11 am"),steps:[
      t(["采样时间和可用时间要分开","样品在 9 点送检，报告到 11 点才出具。采样时间说明结果反映哪个时刻的情况，报告出具时间则决定模型何时可以使用这项结果。"],
        ["Record when each result becomes available","A sample goes to the lab at 09:00 and the report arrives at 11:00. One timestamp locates the observation in the process. The other determines when a forecast can use it."]),
      t(["给重复和缺失的读数做标记","沿时间轴检查每一路原始信号。9:30 有两条读数，10:30 却少了一条。先标明异常位置并保留原值，后续对齐时才知道哪些点需要复核。"],
        ["Flag duplicate and missing readings","The instrument logged two values at 09:30 and none at 10:30. Marking both exceptions and retaining the source readings makes it possible to review them after the streams are aligned."]),
      t(["把不同频率的信号放到同一时间轴","仪表 A 每 15 分钟记录一次，仪表 B 每 30 分钟一次。按各自的时间戳排列读数，同时将报告的可用时刻标在 11 点，保留这两小时的延迟。"],
        ["Align streams with different sampling rates","Instrument A reports every 15 minutes and B every 30. A shared timeline preserves both sampling intervals and places the lab report at 11:00, two hours after the sample was submitted."]),
      t(["还原上午十点能看到的数据","把预测时点设在 10 点。模型能用两台仪表截至此时已有的读数，化验结果还要等一小时。这样的回放能检验历史评估有没有用到未来信息。"],
        ["Reconstruct the inputs at 10:00","At 10:00 the forecast can use the readings already available from both instruments. The lab result is still an hour away. Replaying the cutoff exposes any use of future information in the evaluation."]),
      t(["报告到达后再更新输入","时钟推进到 11 点，新出具的报告可以参与这次预测。再回看 10 点，输入仍只包含当时已有的信息，后来补齐的数据不会改变之前的评估。"],
        ["Admit the report at 11:00","The new forecast can now use the lab result. Replaying the 10:00 forecast still produces the earlier set of inputs, keeping later arrivals out of the historical evaluation."]),
    ]},
    forecast:{compare:t("隐藏实测曲线","Hide observations"),steps:[
      t(["沿时间划出独立验证区间","用较早的一段记录训练模型，留出后面一段连续数据做验证。按时间划分可以保留完整的上升和回落过程，便于检查模型能否提前判断走势。"],
        ["Reserve a continuous evaluation period","The earlier observations train the model. A later, uninterrupted stretch is held back for evaluation so the test preserves the full rise and fall of the signal."]),
      t(["只用预测起点之前的信号","把预测起点固定在图中的竖线上。蓝色窗口圈出最近一段读数，用来估计当前水平和变化趋势。起点之后的实测值暂时隐藏，等预测完成再作比较。"],
        ["Set the forecast cutoff","The blue window contains recent readings available at the cutoff. They establish the current level and trend. Later measurements stay hidden until the forecast is ready to evaluate."]),
      t(["沿预测曲线找到预期转折","模型一次给出未来八步的预测。虚线先上升，在第 5 步达到峰值，随后回落。保留整条曲线，接下来就能分别检查峰值的大小和出现时间。"],
        ["Find the predicted turning point","The dashed line gives eight successive predictions. It rises to a peak at step five and then declines. Saving the full curve lets us compare both the height and timing of the peak."]),
      t(["实测峰值比预测早了两步","叠加实测曲线后可以看到，实际读数在第 3 步见顶，预测曲线却一直上升到第 5 步。这两步里，预测和实测的变化方向相反，只看平均误差容易忽略这次转折。"],
        ["The observed peak came two steps earlier","The measurements peak at step three while the forecast continues to rise until step five. The curves move in opposite directions during that interval, a timing error that an average score can obscure."]),
      t(["回到预测时刻，复查判断依据","隐藏实测值，再看起点附近的历史窗口。最近几次读数总体上升，预测也延续了这段趋势。评估其他工况时，可以同样检查模型是否经常把转折估得太晚。"],
        ["Review the pattern before the cutoff","With the observations hidden again, the forecast extends the recent upward trend. Repeating this comparison across operating conditions can reveal whether late turning points are a recurring problem."]),
    ]},
    decisions:{compare:t("降低风险上限","Tighten the limit"),steps:[
      t(["把成本和质量风险放在一起看","离线仿真给出六种调节方案。横轴表示调节成本，纵轴表示质量风险。靠左的方案更省成本，靠下的方案风险更低，下一步要先确定哪些方案符合要求。"],
        ["Compare cost and quality risk","Each point represents one of six simulated adjustments. Moving left lowers cost and moving down lowers quality risk. The first decision is which options meet the operating requirements."]),
      t(["用风险上限划定可行范围","水平线表示允许的最高风险。A 和 B 成本较低，但都越过了上限。当前条件下，从剩余的 C、D、E、F 中选择，成本最低的是 C。"],
        ["Apply the risk limit","The horizontal line marks the highest acceptable risk. A and B are inexpensive but exceed the limit. Under current conditions, C costs the least among the four remaining options."]),
      t(["模拟工况变化，检验方案余量","沿箭头看工况波动后各方案的风险变化。原本成本最低的可行方案 C 越过了上限。要判断哪个方案更稳妥，需要重新比较变化后仍符合要求的选项。"],
        ["Stress-test each option","The arrows show how simulated operating changes affect risk. C crosses the limit despite being the least expensive feasible option at the outset. The comparison now narrows to options that withstand the change."]),
      t(["达标方案中，D 的成本最低","波动后只有 D、E、F 仍在风险线下。三者中 D 最靠左，因此在这次模拟的成本和质量要求下，D 是成本最低的选择。收紧要求后，选择也会改变。"],
        ["Choose the lowest-cost feasible option","D, E and F remain below the limit. D sits furthest left, making it the lowest-cost choice for this simulation. The decision depends on how much risk the process can tolerate."]),
      t(["更严的质量要求改变了选择","风险上限下移后，D 和 E 被排除，只剩 F 满足要求。比较两次结果，可以看出降低允许风险需要付出的额外调节成本。"],
        ["A tighter limit changes the decision","Lowering the threshold rules out D and E, leaving only F. Comparing the two outcomes makes the extra cost of a stricter quality requirement visible."]),
    ]},
    assembly:{compare:t("把孔径改为 22 mm","Use a 22 mm bore"),steps:[
      t(["从装配关系找出关键尺寸","分解视图把轴和套筒沿共同轴线分开。两者的配合取决于轴的外径与孔的内径。图中两个公称尺寸都是 24 毫米，按标注值计算没有预留间隙。"],
        ["Identify the dimensions that govern fit","The exploded view separates the shaft and sleeve along a common axis. The shaft diameter and bore are both nominally 24 mm, leaving no clearance at the stated dimensions."]),
      t(["改变孔径，保留装配基准","保持轴径和中心线不变，把套筒孔径从 24 毫米增至 26 毫米。这样可以单独观察孔径变化对配合的影响，接下来沿轴线剖开检查。"],
        ["Resize the bore on the same axis","The bore increases from 24 to 26 mm while the shaft diameter and common axis stay fixed. The next section view isolates the effect of this one change on the fit."]),
      t(["把直径差换算成单侧间隙","剖面放大了轴与孔壁之间的空隙。孔径比轴径大 2 毫米，两者同心时，单侧间隙为 1 毫米。验收实际零件时还要核对尺寸公差。"],
        ["Calculate the radial clearance","The enlarged detail shows a 2 mm difference in diameter. With the shaft centered, that leaves 1 mm on each side. Acceptance of a manufactured part would also require checking tolerances."]),
      t(["用两个视图复核同一次变更","端视图显示轴和孔的相对位置，剖视图显示配合长度和间隙。签审前对照两张图，确认孔径已更新为 26 毫米，轴径仍为 24 毫米。"],
        ["Cross-check both drawing views","The end view shows concentricity. The section shows the clearance along the shaft. Before release, both views should reflect the same 26 mm bore and unchanged 24 mm shaft."]),
      t(["孔径过小，间隙变成干涉","把孔径缩至 22 毫米后，轴径反而大了 2 毫米。橙色区域标出每侧 1 毫米的几何干涉，按当前尺寸，轴无法自由穿过套筒。"],
        ["A smaller bore creates interference","With a 22 mm bore, the 24 mm shaft is now oversized. The orange region marks 1 mm of interference per side, preventing the shaft from sliding freely through the sleeve."]),
    ]},
    graphics:{compare:t("检查顶部净空","Check headroom"),steps:[
      t(["从车间全貌确定检查范围","布局评审要看设备之间是否留足操作和检修空间。三台设备之间有两条通道，从外部看，屋顶与立柱挡住了部分轮廓，无法直接比较净宽。"],
        ["Start with the full workshop layout","A layout review needs to account for access during operation and maintenance. Three machines form two aisles, but the roof and columns obscure the boundaries needed to compare their widths."]),
      t(["移除遮挡，保留设备位置","隐藏屋顶和外围结构，设备仍保留在模型中的原始位置。现在可以看清两条通道的边界，以及明显高于两侧设备的中间机组。"],
        ["Expose the equipment without moving it","Hiding the roof and enclosure leaves every machine in place. The two aisle boundaries are now visible, along with the extra height of the central unit."]),
      t(["从俯视图选取同一剖切位置","切换到俯视图，把剖切线设在同时穿过三台设备的位置。沿同一截面量取两条通道的宽度，可以避免从不同角度目测造成的偏差。"],
        ["Set the cut line in plan view","The dashed cut line crosses all three machines. Measuring both aisles at that section gives them a common reference and removes the distortion of a perspective view."]),
      t(["左侧通道需要优先复核","正面剖视图显示，左侧两台设备之间的净距更小。接下来应把这段净宽与通行和维护要求对照，再判断是否需要调整设备布置。"],
        ["Locate the narrower aisle","The section shows less space between the two machines on the left. That gap is the first one to check against access and maintenance requirements before changing the layout."]),
      t(["恢复屋顶，检查垂直净空","在同一剖面恢复建筑外壳，中间机组上方的空间最小。除了核对人员通道，还要为设备上方的维护操作和部件拆装留出足够高度。"],
        ["Check overhead clearance","Restoring the roof in the same section reveals the least headroom above the central unit. A maintenance review also needs to allow for work above the equipment and removal of components."]),
    ]},
    systems:{compare:t("退回更正申请","Return the request"),steps:[
      t(["从原始读数建立核对依据","核对生产记录时，先找出对应设备和采集时刻。图中仪表在 09:00 显示 68，系统保留了这次读数，后续可以据此查证人工填报的数值。"],
        ["Establish the source reading","A batch review starts with the instrument and the time of measurement. The system captured a reading of 68 at 09:00, providing a reference for checking the signed entry."]),
      t(["对照同一时刻的两份记录","仪表留存值是 68，已签字的批次记录却写成 86。把两份记录按时间对齐，就能定位差异，接下来要查明原因并保留原来的签字记录。"],
        ["Locate the discrepancy in the signed entry","The signed batch entry says 86 while the instrument recorded 68 at the same time. Matching the two timestamps isolates the discrepancy and preserves the original entry for investigation."]),
      t(["提交更正，保留原值和理由","操作员确认录入时把数字顺序写反，提交将 86 改为 68 的申请。原值、拟改值和更正原因一起交给复核人，原始签名仍可查阅。"],
        ["Document the proposed correction","The operator identifies transposed digits and requests a change from 86 to 68. The reviewer receives both values and the reason for the change, with the original signature still available."]),
      t(["复核通过后，新值生效","复核人调出 09:00 的原始读数，确认更正值与仪表一致并签字。当前记录显示 68，后续审查仍能查到最初填报的 86 及更正依据。"],
        ["Approve the change against source data","The reviewer verifies 68 against the 09:00 reading and signs the correction. The record now shows 68 while retaining the original 86 and the reason for the change."]),
      t(["退回申请，原记录继续有效","更正依据不充分时，复核人可以退回申请。此时已签记录仍是 86，拟改值 68 保留在申请中，待补充说明后再进入复核。"],
        ["Return the request for clarification","If the evidence is insufficient, the reviewer returns the request. The signed value remains 86. The proposed value of 68 stays with the request until the operator supplies a clearer explanation."]),
    ]},
    integration:{compare:t("模拟没有应答","Remove the reply"),steps:[
      t(["把指令、应答和读数放在一起","设备联调时，仪表在指令发出后没有立刻变化。以发送时刻为零点，把通信记录与传感器读数放到同一时间轴上，分别检查消息送达和设备响应。"],
        ["Put the command and signals on one clock","A sensor may stay flat after a command is sent. Using the send time as zero aligns the command, acknowledgment and sensor trace so delivery and physical response can be examined separately."]),
      t(["收到应答后，继续观察现场信号","第 1 秒出现应答，说明指令已经送达，但仪表读数仍未变化。判断延迟是否正常，需要一个可对照的响应时间，下一步用模拟器来测量。"],
        ["Confirm receipt before assessing the response","The acknowledgment at one second confirms delivery. The sensor is still flat. To interpret that delay, the next check is when a measurable response should normally begin."]),
      t(["用模拟回放测量响应延迟","在模拟器中重放同一条指令，读数到第 4 秒才开始上升。扣除等待应答的 1 秒，设备从确认收到指令到出现可见变化还需要 3 秒。"],
        ["Measure the delay in a replay","Replaying the command in the simulator produces a rise at four seconds. The acknowledgment arrived at one second, leaving a three-second interval before the first measurable change."]),
      t(["对照复测曲线，判断时滞是否正常","将现场复测结果与模拟曲线叠加。两条曲线都在第 4 秒开始上升，这次观察到的等待符合预期。若变化时刻不一致，就有了进一步排查的时间范围。"],
        ["Compare the field test with the replay","Both traces start rising at four seconds, so the observed delay matches the simulation in this example. A difference in onset would narrow the time window for further investigation."]),
      t(["应答缺失时，先核查通信","取消应答后，整段时间内也看不到读数变化。此时还不能确认指令是否送达，应先检查发送和接收两端的通信记录，再分析设备响应。"],
        ["Investigate a missing acknowledgment","The command has no acknowledgment and the sensor remains flat. Delivery is still unconfirmed. The first check is the communication log at each end before drawing conclusions about the equipment."]),
    ]},
    transfer:{compare:t("让第 9 格出错","Change block nine"),steps:[
      t(["用已写入的字节数记录进度","文件传输要能在断线后继续，双方就需要一个可靠的起点。图中把 12 KiB 的文件分成 12 格，每格 1 KiB。接收端按实际写入的字节数记录进度。"],
        ["Track progress in bytes written","Resuming a transfer requires a position both ends can trust. The diagram divides a 12 KiB file into twelve 1 KiB blocks. The receiver tracks how many bytes it has written."]),
      t(["连接中断，确认数据停在哪里","第 5 格写入后连接中断。接收端已经保存 5 KiB，也就是 5,120 字节。重连时使用这个位置，可以避免重复写入已经保存的内容。"],
        ["Find the last saved offset","The connection drops after the fifth block. The receiver has saved 5 KiB, or 5,120 bytes. That offset tells the sender where to resume without duplicating data."]),
      t(["从断点接上后续数据","双方确认偏移量后，发送端从第 6 格开始续传。蓝色的 4 格紧接在原有的 5 格之后，接收端现在累计写入 9 KiB，还差 3 KiB。"],
        ["Resume at the next byte","After both ends agree on the offset, transmission resumes with block six. Four new blocks follow the five already on disk, bringing the total to 9 KiB with 3 KiB remaining."]),
      t(["收齐文件后再校验内容","12 格全部收到后，接收端先核对文件长度，再把内容与源文件逐一比对。两项检查都通过，才将这次断点续传标记为完成。"],
        ["Verify the reassembled file","With all twelve blocks present, the receiver checks the length and then verifies the contents against the original. Both checks must pass before the resumed transfer is marked complete."]),
      t(["长度相同也可能出现内容错误","第 9 格发生变化后，接收端仍然收到了完整的 12 KiB。长度检查会通过，内容校验却能发现差异，因此文件仍不能标记为传输完成。"],
        ["Detect corruption despite a matching length","Changing block nine leaves the file at exactly 12 KiB. The length check passes, but the content check detects the mismatch and prevents the file from being marked complete."]),
    ]},
    deployment:{compare:t("模拟缺少程序库","Omit a library"),steps:[
      t(["从现场条件反推部署要求","目标服务器无法访问外网，安装时不能临时下载组件。先核对硬件、运行环境和网络限制，找出现场缺少的依赖，明确哪些文件必须随软件一起交付。"],
        ["Inventory the target environment","The server has no internet access during installation. Checking hardware, runtime versions and network limits in advance reveals which dependencies are missing and what the team must bring on site."]),
      t(["按版本清单准备离线安装包","应用、模型、检索索引和运行库需要配套使用。清单逐项记录版本，安装包收齐对应文件，让现场团队能够按同一份配置安装和复查。"],
        ["Bundle a reproducible installation","The application, model, search index and libraries must work together. A manifest records each version and the offline bundle includes the matching files so another team can reproduce the installation."]),
      t(["与用户验证功能和中断恢复","安装结束后，先对照清单核验四项版本，再与用户运行主要业务流程。模拟一次服务中断，检查系统恢复后能否继续完成刚才的操作。"],
        ["Test normal operation and recovery","After checking all four installed versions, the team runs the main workflow with users. A simulated interruption then tests whether work can continue once the service comes back."]),
      t(["把验收结果交给维护团队","交接材料把安装版本、验证结果和遗留问题对应起来，并写明复测步骤。遇到升级或更换服务器，维护团队可以重现当时的检查，判断环境变化带来的影响。"],
        ["Hand over a repeatable acceptance test","The handover links installed versions to test results, open issues and steps for retesting. After an upgrade or server replacement, maintainers can repeat the checks and compare outcomes."]),
      t(["补齐缺失的运行库，再次验收","核验清单时发现运行库缺失。先从离线包补装匹配的版本，再重新验证关键功能和服务恢复。只有两项检查都通过，才能把系统交给维护团队。"],
        ["Resolve a missing dependency","The manifest reveals a missing runtime library. Install the matching version from the offline bundle, then rerun the functional and recovery checks before handing the system over."]),
    ]},
    immersive:{compare:t("放到台面外","Drop it off the bench"),steps:[
      t(["让手柄指向明确的交互对象","虚拟场景中的一次抓取，要把手柄指向与物体选择对应起来。瞄准蓝色方块并扣下扳机，先选中它，操作台上的另一块材料则保持原位。"],
        ["Map the controller to a target","The controller ray identifies which object a grab should affect. Pulling the trigger selects the blue block while the second material stays on the workbench."]),
      t(["跟踪抓取后的位置变化","移动手柄时，被抓取的方块应保持与手柄的相对位置。虚线轮廓标出移动前的位置，用来判断物体的方向和位移是否与输入一致。"],
        ["Track the object through the movement","The held object should keep its position relative to the controller. The dashed outline marks the starting pose so the direction and distance of the movement can be checked against the input."]),
      t(["从头显视角核对落点","转到使用者实际看到的视角，检查两块材料的相对位置。蓝色方块应位于台面上方，另一块材料也在视野内，便于在松开扳机前判断落点。"],
        ["Check placement from the headset","The headset view shows what the user can judge before releasing the trigger. The held block should be above the workbench with the second material visible beneath it."]),
      t(["用场景变化确认合成成功","在目标区域内松开扳机，两块材料合成一个新零件。原来的两个物体随之消失，头显里只显示成品，使用者可以直接从画面确认操作结果。"],
        ["Show the result of a valid release","Releasing the block inside the target area combines the materials. A single finished part replaces the two original objects, giving the user visible confirmation that the action succeeded."]),
      t(["落在台面外时，保留两件材料","如果松开扳机时方块仍在台面外，合成条件就没有满足。两块材料各自保留，使用者可以重新抓取、调整位置再试一次。"],
        ["Keep both materials after a missed drop","A release outside the workbench leaves the materials separate. Both objects remain available so the user can pick the block up again, adjust its position and retry."]),
    ]},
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
      const page=(x,y,w,h,title,color)=>shade(
        path('M'+x+' '+y+'h'+(w-28)+'l28 27v'+(h-27)+'h-'+w+'Z',grid,1.5,'',glass))+
        many(4,i=>L(x+w-64+i*5,y+18,x+w-64+i*5,y+30,color,1.1))+
        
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
           many(3,j=>L(112+j*4,y-15+j*5,178+j*4,y-15+j*5,grid,1,'1 4'))+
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
        L(-19,17,-19,36,muted,1.25)+L(19,17,19,36,muted,1.25)+
        many(12,i=>path('M-24 '+(42+7.2*i)+'q21 13 48 -5',a,.95,'1 2'))+
        path('M-38 12L-18 25H18L38 12',a,1.12,'1 3'));
      const pos=alt?warn:a;
      art=shade(iso(36,186,124,34,51))+ellipse(124,173,28,13,'url(#wf-bore)',muted,1.3)+
        many(3,k=>ellipse(124,172+k*3,27-k*1.7,11-k*1.3,'none',a,.94))+
        text(98,210,t('零件 B','Part B'),ink,'middle',17)+
        L(124,23,124,172,muted,1.5,'3 5')+shade(bolt(124,32))+
        dim(101,147,92,a)+path('M148 92H191V113',pos,1.7)+
        text(192,137,n>=2&&!alt?'M8':'?',pos,'middle',21);
      const rows=[
        ['12',t('已过期','Expired')],['24',t('螺栓规格','Bolt size')],['37',t('装配图','Drawing')],['41',t('受限','Restricted')]
      ],which=n===0?[0,1,2,3]:n===1?[1,2]:[2,1];
      if(n===0)art+=text(245,36,t('四页相关资料','Four matches'),ink,'start',19);
      if(n===1)art+=text(245,55,t('可用资料 · 按相关度','Ranked matches'),ink,'start',19);
      if(n===2||n===3)art+=text(245,55,t('核对规格','Check the size'),ink,'start',19);
      art+=which.map((j,i)=>{
        const y=n?78+68*i:53+54*i,hit=j===1&&!alt&&n,missing=j===1&&alt;
        const c=missing?warn:hit?a:muted;
        return path('M237 '+y+'h208l18 18v'+(n?35:24)+'H237Z',hit?a:grid,1.35,'',hit?tint:glass)+
          path('M445 '+y+'v18h18',grid,1.15,'',steel)+
          L(294,y+10,294,y+(n?43:32),grid,1)+
          text(248,y+(n?33:27),'p.'+rows[j][0],c,'start',16)+
          text(305,y+(n?33:27),missing?t('已移除','Removed'):hit&&n>=2?'§ 8   ·   M8':rows[j][1],c,'start',17)+
          (n===1?text(450,y+35,'#'+(i+1),a,'end',15):'');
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
      const waterfall=(ys,x0,dist)=>many(ys.length-1,k=>many(3,l=>{
        const x=x0+dist*(k+l/3),y=ys[k]+(ys[k+1]-ys[k])*l/3;
        return L(x,y+4,x,223,muted,.74,'1 6');
      }));
      const backdrop=many(6,i=>L(26,58+i*34,454,58+i*34,grid,1))+many(17,i=>L(28+i*26,53,28+i*26,228,grid,1,'2 5'));
      if(n===0){
        const samples=[163,127,144,118,94,117,130,103,115,94,97,110,134,158,148,185,169,193,157,164,...past,...obs];
        const arc=trail(samples,32,10.4);
        art=backdrop+path('M235 54H451V228H235Z','none',0,'',tint)+
          path(arc+'V228H32Z','none',0,'',glass)+waterfall(samples,32,10.4)+path(arc,ink,2.7)+L(235,46,235,233,a,2,'6 4')+
          text(128,35,t('训练时段','Training'),ink,'middle',19)+text(348,35,t('留出时段','Held out'),a,'middle',19)+
          path('M33 238v7h192v-7M245 238v7h202v-7',muted,1.3)+text(240,278,t('时间 →','Time →'),muted);break;
      }
      const hist=trail(past,28,14),predict=trail([121,...proj],196,31),reveal=trail([121,...obs],196,31);
      art=backdrop+path(hist+'V228H28Z','none',0,'',glass)+
        (n===1?path('M112 58H196V228H112Z',a,1.2,'5 5',tint):'')+waterfall(past,28,14)+path(hist,ink,2.6)+
        L(196,48,196,233,muted,1.5,'5 5')+dot(196,121,5,a,bg)+text(196,35,t('起点','Cutoff'),muted)+
        text(100,257,t('历史读数','History'),muted)+many(8,i=>text(227+i*31,257,i+1,muted));
      if(n===1){
        art+=many(7,i=>dot(112+i*14,past[6+i],4,a,bg))+text(331,136,t('后续读数隐藏','Readings hidden'),muted)+
          text(331,286,t('预测步数','Steps ahead'),muted,'middle',16);
      }else{
        art+=L(30,30,51,30,a,2.5,'5 4')+text(59,36,t('预测','Forecast'),a,'start')+
          waterfall([121,...proj],196,31)+path(predict,a,2.6,'6 5')+many(8,i=>dot(227+31*i,proj[i],i===4?6:3.5,a,bg))+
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
        text(22,32,[t('发送指令','Command sent'),t('设备已应答','Device reply'),t('模拟回放','Simulation'),alt?t('通信检查','Connection check'):t('复测对比','Retest')][n],ink,'start',19);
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
  "Unverified"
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
  "回放十一点",
  "At 11:00"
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
  "Missing library"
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
        <h3 id="step-heading"></h3>
        <div class="pitch-control" hidden>
          <label for="plate-pitch">${t('调整两孔的中心距','Adjust center spacing')}<output for="plate-pitch"></output></label>
          <input type="range" min="18" max="44" step="1" value="32" id="plate-pitch">
        </div>
        <p aria-live="polite" aria-atomic="true" aria-labelledby="step-heading"></p>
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
  let id,stage=0,alt=false,spacing=32,frame=0;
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
      const [title,body]=info.steps[alt?4:stage];
      $('.flow-copy h3').textContent=title;
      $('.flow-copy p').textContent=body;
    }
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=alt?t('返回原结果','Original result'):info.compare;
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    root.classList.toggle('adjusting',adjust);
    if(adjust){
      const distance=spacing-24;
      range.value=spacing;
      range.style.setProperty('--portion',((spacing-18)/26*100)+'%');
      range.setAttribute('aria-valuetext',spacing+' mm');
      $('output').textContent=spacing+' mm';
      $('.flow-copy h3').textContent=distance>0?t('调整孔距，检查余量','Check the gap'):distance===0?t('两孔恰好相切','The holes touch'):t('两孔出现重叠','The holes overlap');
      $('.flow-copy p').textContent=distance>0?
        t('把中心距改为 '+spacing+' 毫米，孔径仍为 24 毫米。两孔之间还剩 '+distance+' 毫米的材料。拖动滑块，可以看到设计变更怎样影响这段余量。','At '+spacing+' mm between centers, the 24 mm holes leave '+distance+' mm of material between them. Drag the slider to see how the gap changes as the centers move.'):
        distance===0?t('中心距与孔径都为 24 毫米。两孔轮廓相切，中间没有剩余材料。中心距再减小 1 毫米，两个孔就会重叠。','The center spacing now equals the 24 mm diameter. The holes touch at one point with no material between them. Moving the centers 1 mm closer creates an overlap.'):
        t('中心距为 '+spacing+' 毫米，比孔径小 '+(-distance)+' 毫米。橙色标出两个孔相交的部分。要保留两个独立的通孔，中心距需要大于 24 毫米。','At '+spacing+' mm between centers, the holes overlap by '+(-distance)+' mm along the centerline. Orange marks the shared area. Two separate holes require more than 24 mm between centers.');
      steps[3].lastElementChild.textContent=distance===0?t('两孔相切','Touching'):alt?t('孔位重叠','Overlap'):names[3];
      $('[data-compare]').textContent=alt?t('恢复 32 mm','Reset to 32 mm'):t('试试 20 mm','Try 20 mm');
    }
    const art=$('.flow-art');
    const slide=adjust&&art.dataset.sliding==='true';
    art.dataset.sliding=String(adjust);
    art.innerHTML=draw(id,stage,alt,t,spacing);
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>plot(art.firstElementChild,id,stage,slide));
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
