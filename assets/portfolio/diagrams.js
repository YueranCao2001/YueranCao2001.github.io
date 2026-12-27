import {plot,replay,dispose} from './ink.js?v=prism-30';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state is the alternative outcome. Plate spacing uses live dimensions.
function examples(t){
  return {
    workspace:{compare:t("将孔距改为 20 mm","Try 20 mm spacing"),steps:[
      t(["把设计要求转成几何约束","一句自然语言指令里包含了三个独立参数。工作台提取孔数、孔径与中心距，把原始单位和数值标在草图上。工程师可以在建模前确认，2.4 厘米指的是直径，40 毫米指的是两孔中心之间的距离。"],
        ["Translate a request into geometric constraints","The workspace extracts the hole count, diameter and center spacing, preserving the original units on the sketch. Before modeling, an engineer can verify that 2.4 cm denotes a diameter and 40 mm is measured between centers."]),
      t(["先做尺寸校验，再生成实体","计算工具把孔径统一为 24 毫米。对两个圆孔，孔边净距等于中心距减去两个半径之和。代入图中尺寸，净距为 16 毫米。这个数值将用来核对生成的几何形状。"],
        ["Check clearance before generating geometry","The calculation tool converts the diameter to 24 mm. Subtracting the sum of the two radii from the 40 mm center spacing gives 16 mm of material between the holes, a dimension the finished model should preserve."]),
      t(["沿孔轴线切出通孔","参数确认后，建模程序沿两条孔轴线构造圆柱，再从板材实体中减去相交的部分。蓝色圆柱标出切除体积。复核时既要检查孔位与孔径，也要确认两个孔都贯穿了板厚。"],
        ["Build and verify the through holes","The modeling tool constructs two cylinders along the specified axes and subtracts their intersection with the plate. The blue volumes show the cuts. Verification covers position, diameter and whether each cut passes through the full thickness."]),
    ]},
    generation:{compare:t("移除记录 B","Remove note B"),steps:[
      t(["先确定哪些事实可以写入简报","把多份工作记录汇总为技术简报，最容易丢失的是事件的时间和状态。记录 A 确认装配已完成，记录 B 只约定了测试日期。起草前要区分已完成事项与计划事项。"],
        ["Define what the records establish","When several records become a progress report, tense and status carry operational meaning. A confirms completed assembly. B schedules a test for Friday. The draft needs to preserve the distinction between an outcome and a plan."]),
      t(["让每项陈述都能追溯到来源","生成初稿时，为装配进度和测试状态分别保留引文。模型把记录 B 写成了“测试已通过”。有了逐句对应关系，审核人可以直接定位这项结论依赖的材料。"],
        ["Keep a source for each claim","The draft links the assembly update to record A and the test status to B. The model reports that the test passed. Claim-level references let the reviewer locate the exact record behind that assertion."]),
      t(["检查原文能否推出结论","引文指向正确的记录，仍可能支持不了生成的说法。记录 A 足以证明装配完成，记录 B 却没有测试结果。这里的问题发生在模型理解事件状态的环节，补一条引用并不能解决。"],
        ["Test the claim against the passage","Both citations point to the intended records. A supports the assembly update, but B contains no test result. The model changed the status of an event. Adding another citation to the schedule would leave that error intact."]),
      t(["修正事件状态，保留有效信息","把“测试已通过”改为“周五将测试”，保留已核实的装配进度和两条原始引文。修订后的简报把已完成工作和下一步安排分开，审核人也能复查每项改动。"],
        ["Correct the status and preserve the evidence","The revised report keeps the verified assembly update and changes the second statement to “Testing is scheduled for Friday.” Both citations remain attached, making the completed work and the next milestone independently verifiable."]),
      t(["来源缺失时，明确待核实事项","移除记录 B 后，连周五这个日期也失去了依据。简报保留已核实的装配进度，将测试安排标为待核对。只有补齐原始记录，才能确认日期或结果。"],
        ["Defer claims that lack a source","Removing record B also removes the evidence for Friday. The report keeps the verified assembly update and flags the test schedule for review until a source confirms the date or outcome."]),
    ]},
    retrieval:{compare:t("移除规格说明","Remove the spec"),steps:[
      t(["确定部件和待查参数","要查零件 B 配用的螺栓规格，检索需要同时匹配部件标识和目标属性。四页资料都与问题相关，但其中既有失效版本，也有访问受限的文件。相关性只是筛选的起点。"],
        ["Identify the part and the required property","The query pairs a component identifier, part B, with the property being requested, bolt size. Four pages match, including an obsolete revision and a restricted document. Relevance alone cannot establish which pages may support the answer."]),
      t(["限定可用资料，再按相关度排序","第 12 页已经过期，第 41 页超出当前用户的访问权限，两页都不能作为回答依据。在可用资料中，第 24 页直接列出螺栓规格，优先级高于只展示装配关系的第 37 页。"],
        ["Rank only eligible sources","Page 12 is obsolete and page 41 falls outside the user’s permissions. Of the eligible pages, the bolt specification on page 24 ranks ahead of the assembly drawing on page 37."]),
      t(["从文档定位到具体条款","装配图可以确认零件 B 在结构中的位置，却没有注明螺栓尺寸。第 24 页第 8 条明确给出 M8。将结论定位到这条原文，才能区分图纸提供的背景信息和选型依据。"],
        ["Identify the passage that establishes the size","The drawing locates part B in the assembly but gives no bolt size. Clause 8 on page 24 explicitly specifies M8. Citing that clause distinguishes the evidence for the selection from useful background about the assembly."]),
      t(["附上可复核的规格依据","工作台返回 M8，并附第 24 页第 8 条。工程师可以从答案回到原文，复核适用条件后再使用该参数。移除规格说明，可以进一步测试系统在证据不完整时的行为。"],
        ["Return the specification with its source","The answer pairs M8 with page 24, clause 8. An engineer can inspect the passage and confirm that it applies before using the value. Removing the specification tests how the system behaves when the decisive evidence is unavailable."]),
      t(["缺少尺寸依据，暂缓选型","移除第 24 页后，剩余图纸只能证明装配关系。系统指出还需要有效的规格说明，保留螺栓尺寸为未确认状态，避免未经核实的参数进入后续计算或建模。"],
        ["Withhold an unsupported specification","With page 24 removed, the remaining drawing establishes only how the parts fit together. The system identifies the missing specification and leaves the bolt size unresolved, keeping an unsupported value out of downstream calculations and models."]),
    ]},
    vision:{compare:t("改看前五名","Show Top-5"),steps:[
      t(["固定候选集，定义检索目标","把阶段识别表述为图文检索任务。每帧画面对应同一组七条阶段描述，模型按匹配程度排序。图中 A 至 G 代表候选文本，D 是这帧的人工标注，用于检验排序结果。"],
        ["Define the task and the candidate set","Each frame is a query against the same seven surgical phase descriptions. The model ranks them by visual similarity to the frame. A through G denote the candidate texts, and D is the annotated reference for this example."]),
      t(["对齐图像特征和文本特征","CLIP 的图像编码器处理视频帧，文本编码器处理阶段描述。两类特征映射到同一向量空间后，就能逐对计算相似度。固定输入，才便于比较领域适配对排名的影响。"],
        ["Compare visual and textual representations","CLIP encodes the frame and each description separately. A shared embedding space makes the seven image–text similarities comparable. Holding the inputs fixed lets us measure how domain adaptation changes the ranking."]),
      t(["用正确答案的排名解释误差","按相似度排序后，标注答案 D 位列第三。只返回一个结果时，这帧被判为错误。若向审核人提供五个候选，正确描述仍在其中。两种使用场景需要分别报告指标。"],
        ["Interpret a third-place match","The correct description, D, ranks third. Returning a single answer would be an error, while a five-item shortlist would still include the right phase. Those uses call for separate measures of retrieval quality."]),
      t(["衡量首位命中率的变化","在同一组 184,578 帧上，轻量适配器将 Top-1 准确率从 17.77% 提升至 51.55%，提高 33.78 个百分点。评估索引含训练帧，这项对照衡量的是同一批数据上的排名变化。"],
        ["Measure the gain at rank one","On the same 184,578 frames, the lightweight adapter raised Top-1 accuracy from 17.77% to 51.55%, a gain of 33.78 percentage points. The evaluation index includes training frames, so this comparison describes ranking changes on that index."]),
      t(["评估候选列表的覆盖能力","以正确描述进入前五名为命中条件，Top-5 从 83.96% 提高到 96.18%。对需要人工复核的检索任务，这个指标反映正确结果进入候选列表的频率，不能代替首位准确率。"],
        ["Evaluate shortlist coverage","Top-5 accuracy increased from 83.96% to 96.18%. This measures how often a reviewer would find the correct phase among five suggestions. It answers a different question from the accuracy of the first result."]),
    ]},
    efficiency:{compare:t("再看准确率","Revisit accuracy"),steps:[
      t(["建立可重复的推理基线","以剪枝比例为 50% 的 ResNet-18 为基线，区分前端特征提取网络和末端分类层。对照实验使用同一台 CPU 和同一批测试图像，分别记录分类准确率与整次推理耗时。"],
        ["Establish a reproducible inference baseline","A ResNet-18 with 50% pruning provides the baseline. The diagram separates feature extraction from classification. Both versions run on the same CPU and test images, with accuracy and full-model latency recorded separately."]),
      t(["隔离分类层量化的影响","只对最后一个全连接层应用动态 INT8 量化，保持特征提取网络不变。控制改动范围后，就能检验这一层的精度变化能否给完整模型带来实际的速度收益。"],
        ["Isolate the effect of quantizing one layer","Dynamic INT8 quantization applies only to the final fully connected layer. The feature extractor stays unchanged. This isolates the contribution of the classifier and tests whether lower precision translates into faster inference across the network."]),
      t(["确认分类精度是否满足要求","两版模型在 CIFAR-10 测试集上的分类准确率均为 81.6%。在当前报告精度下，量化没有降低准确率。要判断是否值得部署，还需要测量完整推理路径的延迟。"],
        ["Check accuracy on the same test set","Both versions reached 81.6% accuracy on CIFAR-10. No accuracy loss was visible at the reported precision. The remaining deployment question is whether the change reduces latency for the entire model."]),
      t(["量化后的推理耗时反而增加","单次推理耗时从 2.438 毫秒增加到 2.605 毫秒。在本次 CPU 测试中，仅量化分类层未能加速整个模型。要定位额外开销，下一步应分别测量各层耗时与数据转换成本。"],
        ["Measure the full inference path","Latency rose from 2.438 to 2.605 ms per inference. Quantizing the classifier alone did not speed up this model on the test CPU. Layer-level profiling and conversion timings would help locate the additional cost."]),
      t(["按延迟要求选择部署版本","两版准确率相同，量化版每次推理多用 0.167 毫秒。如果首要目标是降低延迟，当前结果支持保留仅剪枝的版本。更换处理器或扩大量化范围后，需要重新实测。"],
        ["Choose a version for the latency target","Accuracy held steady while latency increased by 0.167 ms. For a latency-sensitive deployment on this CPU, the evidence favors the pruned model alone. A different processor or quantization scope requires another benchmark."]),
    ]},
    alignment:{compare:t("推进到 11 点","Advance to 11 am"),steps:[
      t(["区分观测时间与可用时间","样品在 9 点送检，报告到 11 点才出具。为每条记录保留采样时间和结果可用时间，前者标明对应的工况，后者决定这条数据能参与哪一次预测。"],
        ["Track when each observation becomes usable","The sample goes to the lab at 09:00 and the report arrives at 11:00. Keeping both timestamps links the result to the operating conditions it describes and determines which forecasts may use it."]),
      t(["在合并数据前定位异常","按仪表各自的采集频率检查原始记录。9:30 有两条读数，10:30 则缺了一条。保留原值、标记异常位置，便于复查重复采集和信号中断对后续计算的影响。"],
        ["Check each signal before merging","Checking each instrument against its sampling schedule reveals two readings at 09:30 and a gap at 10:30. Flagging both while preserving the raw values makes their effect on later calculations traceable."]),
      t(["让不同频率的信号共用时间基准","仪表 A 每 15 分钟采样，仪表 B 每 30 分钟采样。按原始时间戳对齐两路信号，化验报告在 11 点才进入可用数据，保留采样到出结果之间的两小时延迟。"],
        ["Align signals without losing reporting delays","Instrument A samples every 15 minutes and B every 30. Aligning the original timestamps preserves both intervals. The lab value becomes available at 11:00, retaining the two-hour reporting delay."]),
      t(["检查预测是否用了未来数据","重建 10 点的预测输入时，两路仪表读数都要截到当时，化验报告也必须排除。若按送检时间直接合并，模型会提前一小时看到结果，离线评估就可能高估实际表现。"],
        ["Test for leakage at the 10:00 cutoff","The replay stops both sensor streams at 10:00 and excludes the pending report. Joining on sample time alone would give the model an hour of advance knowledge and could inflate offline performance."]),
      t(["新报告只影响后续预测","推进到 11 点，报告已可用于本次预测。再回放 10 点，输入仍应与报告到达前一致。用这两个时点做对照，可以验证迟报和补录数据的处理是否正确。"],
        ["Verify how late data enters the model","The 11:00 forecast can use the report. Replaying 10:00 should still yield exactly the earlier inputs. Comparing the two cutoffs tests how the pipeline handles late reports and backfilled records."]),
    ]},
    forecast:{compare:t("隐藏实测曲线","Hide observations"),steps:[
      t(["用连续时段检验预测能力","前段数据用于训练，后段完整留作验证。构造滑动窗口时还要检查预测目标有没有跨越分界线，避免验证时段的读数提前进入训练样本。"],
        ["Separate training and evaluation in time","The earlier period trains the model and the later period stays intact for validation. Checking where each training window’s targets end prevents measurements from the evaluation period from leaking into training."]),
      t(["把特征计算限定在预测时点","在选定的预测起点，蓝色窗口内的读数用于计算近期水平和变化趋势。每向前滚动一次，都只使用当时可用的历史数据，让回测与现场推理遵循相同的输入条件。"],
        ["Compute features as of each forecast","The highlighted window supplies the recent level and trend at the forecast cutoff. As the window advances, recalculating features from available history keeps the backtest consistent with information available during live inference."]),
      t(["保留完整的多步预测轨迹","从同一起点预测未来八步，虚线在第 5 步达到峰值。把整条预测曲线与起点一起保存，后续就能按预测步长统计误差，分别评估峰值高度和转折时间。"],
        ["Keep the full eight-step forecast","The projected signal peaks at step five. Saving the entire eight-step curve with its forecast origin makes it possible to measure error by horizon and evaluate peak height separately from peak timing."]),
      t(["定位模型错过转折的时段","实测值在第 3 步见顶，预测值到第 5 步才见顶。两步之内，实际信号已经回落，模型仍判断它会上升。对需要提前调节的场景，这段方向偏差比单一平均误差更有参考价值。"],
        ["Isolate the two-step delay at the peak","The signal peaks at step three, two steps before the forecast. During that interval the model predicts a rise while measurements fall. For decisions that depend on timing, an average error alone can hide this reversal."]),
      t(["判断转折滞后是否反复出现","隐藏后续实测值，能看到预测延续了起点前的上升趋势。要判断滞后是否反复出现，可以按工况对齐多个峰值，比较预测转折相对实测转折的时间差。"],
        ["Check whether the delay recurs","With later readings hidden, the forecast extends the recent rise. To distinguish a single miss from systematic lag, compare predicted and observed peak times across repeated events under similar operating conditions."]),
    ]},
    decisions:{compare:t("降低风险上限","Tighten the limit"),steps:[
      t(["把调节成本与质量风险分开评估","在相同工况下离线比较六种调节方案。横轴越靠左，调节成本越低，纵轴越靠下，质量风险越小。保留这两项指标，才能看清降低成本需要承担多少额外风险。"],
        ["Make the cost–risk trade-off visible","Six simulated adjustments face the same operating conditions. Cost decreases to the left and quality risk decreases downward. Keeping the measures separate shows how much additional risk a cheaper adjustment would carry."]),
      t(["按质量约束筛选可行方案","把风险上限作为必须满足的约束。低成本的 A、B 都越过了上限，剩余四种方案中 C 最便宜。此时还要看 C 离上限有多远，判断它能承受多大的工况波动。"],
        ["Apply the quality constraint first","A and B cost less but breach the risk limit. C is the least expensive of the four feasible options. Its distance from the limit determines how much additional risk it can absorb."]),
      t(["用工况扰动检验方案的稳定性","改变仿真中的运行条件，沿箭头比较各方案的风险变化。C 从达标转为超限，说明按初始工况选出的最低成本方案，在这次扰动下已无法满足质量要求。"],
        ["Stress-test the initial choice","The arrows track changes in risk under simulated variation. C moves above the limit. The least expensive option under the initial conditions would therefore fail the quality requirement in this scenario."]),
      t(["在扰动后重新比较成本","D、E、F 在这次波动后仍满足约束，其中 D 的调节成本最低。这个结论对应当前风险上限和仿真条件。若要用于现场决策，还需验证其他工况下的表现。"],
        ["Recalculate the least-cost feasible choice","D, E and F remain feasible after the change. D costs the least at this threshold. That recommendation applies to the simulated conditions and would need testing across other operating regimes before field use."]),
      t(["比较收紧质量约束后的成本","风险上限下调后，D、E 也被排除，只有 F 达标。F 位于 D 的右侧，说明在同一扰动下，要满足更严格的质量要求，调节成本也会增加。"],
        ["Compare costs under a stricter limit","A lower risk limit eliminates D and E, leaving only F. F lies to the right of D, so meeting the tighter requirement under the same disturbance carries a higher cost."]),
    ]},
    assembly:{compare:t("把孔径改为 22 mm","Use a 22 mm bore"),steps:[
      t(["从配合面确定尺寸约束","沿共同轴线分解轴和套筒，确定控制装配关系的两个尺寸。轴外径和孔内径均为 24 毫米，按公称尺寸计算，当前设计没有为自由滑动预留间隙。"],
        ["Identify the dimensions that control fit","The exploded view isolates the shaft and sleeve on a common axis. Both the shaft and bore measure a nominal 24 mm, leaving no designed clearance for the shaft to slide freely."]),
      t(["保留装配基准，只调整孔径","保持轴径和同轴约束不变，把套筒孔径由 24 毫米改为 26 毫米。单独改变这一参数，便于确认新增的间隙来自尺寸调整，排除零件位置变化的影响。"],
        ["Isolate the effect of a bore change","The bore increases from 24 to 26 mm while the shaft diameter and concentric constraint stay fixed. Any change in clearance can then be attributed to the new dimension rather than movement of the parts."]),
      t(["从剖面核算径向间隙","孔径与轴径相差 2 毫米，同心装配时单侧间隙为 1 毫米。剖面验证了公称尺寸下的几何关系。要判断实物能否顺利装配，还需按孔、轴的极限尺寸复核最小间隙。"],
        ["Verify radial clearance in section","A 2 mm difference in diameter gives 1 mm of radial clearance with the shaft centered. For manufactured parts, the smallest permitted bore and largest permitted shaft determine the minimum clearance."]),
      t(["按修订号核对模型与图纸","签审时对照同一修订版的端视图和剖视图，确认孔径已更新为 26 毫米，轴径仍为 24 毫米。再核对关联尺寸与配合关系，避免交付的图纸沿用变更前的数据。"],
        ["Check the drawings against the revised model","The end view and section should both reflect a 26 mm bore and the unchanged 24 mm shaft. Checking both views against the same model revision catches stale dimensions before drawings are released."]),
      t(["用干涉量判断变更是否可接受","孔径缩至 22 毫米后，24 毫米的轴与孔壁产生单侧 1 毫米的干涉。橙色标出了重叠范围。如果设计要求轴能自由滑动，这次变更就需要退回调整。"],
        ["Evaluate interference against the intended fit","A 22 mm bore around a 24 mm shaft creates 1 mm of radial interference, shown in orange. A design that requires free sliding would need revision before release."]),
    ]},
    graphics:{compare:t("检查顶部净空","Check headroom"),steps:[
      t(["确定布局评审的测量范围","三台设备之间形成两条通道。评审要判断人员通行和设备检修分别需要多少空间。外部视角受屋顶和立柱遮挡，先确定要检查的设备边界，再选择合适的测量视图。"],
        ["Define the access clearances to review","Three machines form two aisles. A layout review needs to distinguish routine access from the space required for maintenance. The roof and columns obscure the equipment boundaries needed for those measurements."]),
      t(["切换可见图层，保持空间关系","关闭屋顶和围护结构图层，保留设备坐标与朝向。两个通道的边界和中间机组的高度差随之显现，后续比较净宽和顶部净空可以沿用同一套空间基准。"],
        ["Expose the equipment without changing its position","Hiding the roof and enclosure preserves equipment coordinates and orientation. The two aisles and the taller central unit become visible, with one reference frame for both width and headroom checks."]),
      t(["用同一剖切面比较两条通道","在俯视图中选定穿过三台设备的 A–A 剖切线。沿该位置提取剖面，可以在同一纵向位置比较两侧净距，消除透视缩短和观察角度对判断的影响。"],
        ["Compare both aisles at section A–A","In plan view, section A–A passes through all three units. The resulting cross-section compares both clear widths at the same position along the aisles and removes perspective distortion."]),
      t(["优先复核左侧通行瓶颈","A–A 剖面显示左侧净宽更小。以这里为起点，核对人员、工具和待拆部件所需的通行宽度，再沿通道检查其他收窄位置，判断是否需要调整设备布置。"],
        ["Investigate the narrower aisle first","At section A–A the left aisle is narrower. Compare that gap with the space needed for people, tools and removed parts, then check for tighter points along the route before revising the layout."]),
      t(["把顶部检修空间纳入评审","在同一剖面恢复屋顶，中间机组上方的净空最小。若部件需要向上拆出，应把拆卸行程计入所需高度，再判断现有布置能否支持维护操作。"],
        ["Allow for vertical removal during maintenance","Restoring the roof reveals the least headroom above the central unit. If a component lifts out vertically, its removal travel must fit within that gap for the equipment to be serviceable in place."]),
    ]},
    systems:{compare:t("退回更正申请","Return the request"),steps:[
      t(["让批次数据有可核查的来源","09:00，仪表显示 68，设备日志保存了同一时刻的读数。核对电子批记录时，通过设备和采集时间定位这条原始数据，便能区分仪表采集问题与后续填报差异。"],
        ["Establish the source of a batch value","The instrument and its log both show 68 at 09:00. Matching the batch entry to that device and timestamp helps isolate discrepancies introduced during data entry from problems with acquisition."]),
      t(["定位已签记录中的填报偏差","同一时刻的设备日志为 68，已签字的批记录却是 86。确认两者对应同一次采集后，再核查填报过程。更正已签数据时，系统保留原值和签字记录。"],
        ["Trace the discrepancy to the signed record","The equipment log reads 68 while the signed batch entry reads 86. Once both refer to the same observation, the review can focus on data entry while retaining the signed original."]),
      t(["把更正申请与生效记录分开","操作员确认录入时将数字顺序写反，申请把 86 更正为 68。申请列明原值、拟改值和原因，供复核人对照设备日志。审批完成前，原签字记录继续有效。"],
        ["Keep a proposed change pending review","The operator identifies transposed digits and requests a correction from 86 to 68. The proposal records both values and the reason. The original signed entry remains in effect while the reviewer checks the evidence."]),
      t(["复核签字后保留完整变更历史","复核人对照 09:00 的设备日志，确认 68 有据可查并签字。更正值随之生效，后续审查仍可追溯原值 86、修改原因以及两次签字所对应的操作。"],
        ["Preserve the audit trail after approval","The reviewer confirms 68 against the 09:00 log and signs the correction. The current value changes to 68. The original 86, the reason for the change and both sign-offs remain available for audit."]),
      t(["验证退回申请不会改写原值","若更正依据不足，复核人可以退回申请。批记录仍显示原值 86，拟改值 68 留在申请中。对照批准和退回两条路径，能检查系统是否只让通过复核的变更生效。"],
        ["Check the rejection path","If the evidence is insufficient, the reviewer returns the request. The signed record keeps 86 and the proposal retains 68. Testing both outcomes verifies that only an approved correction can change the effective value."]),
    ]},
    integration:{compare:t("模拟没有应答","Remove the reply"),steps:[
      t(["沿指令链路划分排查范围","现场读数没有立即变化时，把发送指令、设备应答和传感器反馈对齐到同一时间轴。以发送时刻为零点，分别测量通信往返耗时和应答后到读数变化的时间。"],
        ["Separate communication time from process response","When the reading stays flat, align the command, acknowledgment and sensor trace at the send time. This separates the communication round trip from the interval between acknowledgment and measurable process response."]),
      t(["用设备应答确认指令送达","第 1 秒收到应答，说明设备已收到指令。应答本身无法证明动作已经完成。此时读数仍保持不变，需要对照正常工况下的响应时间，判断这段等待是否异常。"],
        ["Determine what the acknowledgment proves","The reply at one second confirms receipt. Completion still needs evidence from the process. With the sensor reading unchanged, the next check is how long a normal response takes under comparable conditions."]),
      t(["通过模拟回放建立时序基准","模拟器重放同一指令后，第 1 秒收到应答，第 4 秒读数开始上升。从设备应答到信号变化相隔 3 秒，这个时间差可以作为现场复测的基准。"],
        ["Establish a reference delay in simulation","Replaying the same command produces an acknowledgment at one second and a rise at four seconds. The three-second interval between those events provides a reference for the field test."]),
      t(["用现场复测验证响应时序","叠加现场与模拟曲线，两者均在第 4 秒开始上升。本次复测的起始响应时间符合预期。若验收还要求响应幅度和稳定时间达标，应分别核对这两项指标。"],
        ["Verify response timing on site","Both traces begin to rise at four seconds, matching the expected onset in this test. If acceptance also depends on response magnitude or settling time, those criteria require separate checks."]),
      t(["无应答时优先检查通信链路","指令发出后，既未收到应答，读数也没有变化。此时无法区分指令未送达和应答丢失。对照发送端与设备端的日志，先确定消息在哪个环节中断。"],
        ["Isolate a missing acknowledgment","With no reply and no sensor change, the trace alone cannot distinguish a lost command from a lost acknowledgment. Comparing the sender and device logs identifies where the exchange broke down."]),
    ]},
    transfer:{compare:t("让第 9 格出错","Change block nine"),steps:[
      t(["以接收端写入进度为准","在这次 12 KiB 文件传输中，每格代表 1 KiB。发送端发出的字节可能还在传输途中，接收端实际写入的连续字节数才是断线后可以恢复的位置。"],
        ["Base recovery on bytes written","Each block represents 1 KiB of a 12 KiB file. Some bytes sent may still be in flight. The contiguous data written at the receiver establishes where a resumed transfer can safely begin."]),
      t(["在连接中断处确定续传偏移量","网络中断时，接收端已写入前 5 KiB，对应 5,120 字节。重连后从这个偏移量读取源文件，既保留已成功写入的部分，又避免跳过尚未保存的数据。"],
        ["Locate the restart offset","The connection drops after the receiver saves 5 KiB. Restarting at byte offset 5,120 preserves that prefix and avoids skipping data that the sender transmitted but the receiver never saved."]),
      t(["检查断点前后的数据是否连续","传输从第 6 格恢复，新增 4 KiB 接在原有的 5 KiB 之后。接收端累计写入 9 KiB，还剩 3 KiB。核对首个续传位置和累计长度，可以发现重复写入或遗漏。"],
        ["Check continuity across the restart","Transmission resumes at block six. Four additional blocks bring the saved total to 9 KiB, with 3 KiB remaining. Checking the starting offset and running length helps identify duplicates or gaps at the join."]),
      t(["以完整性校验作为完成条件","12 格全部接收后，先核对文件长度，再验证内容与源文件一致。两项检查都通过，才把这次传输标记为完成。正常传输和中断恢复采用同一套验收条件。"],
        ["Verify the complete file after recovery","Once all twelve blocks arrive, the receiver checks both file length and contents against the source. A resumed transfer must meet the same completion criteria as an uninterrupted one."]),
      t(["检测长度不变的文件损坏","让第 9 格的内容发生变化，文件长度仍为 12 KiB。长度检查会通过，内容校验则应发现差异并阻止确认完成。这组对照能检验系统是否会误收损坏的文件。"],
        ["Test corruption that preserves file size","Changing the contents of block nine leaves the file at 12 KiB. The length check passes. Content verification must catch the mismatch and prevent the receiver from accepting a corrupted file."]),
    ]},
    deployment:{compare:t("模拟缺少程序库","Omit a library"),steps:[
      t(["从目标环境确定离线交付范围","现场服务器无法向外网请求安装文件。部署前比对硬件配置、运行环境和应用依赖，区分现场已有的组件与必须随包交付的组件，提前发现可能阻塞安装的条件。"],
        ["Scope the deployment around the target host","The server cannot download components during installation. Comparing its hardware and installed software with application requirements identifies compatibility issues and determines what must travel in the offline bundle."]),
      t(["锁定离线安装包的组件版本","将应用、模型、检索索引和运行库一起打包，在清单中逐项记录版本。现场安装和后续复测共用这份清单，便于判断故障是否与某个组件的版本变化有关。"],
        ["Pin the versions that must work together","The bundle includes the application, model, search index and runtime libraries. A shared version manifest lets the installation and maintenance teams reproduce the same configuration and identify changes when diagnosing a fault."]),
      t(["分别验证正常流程和故障恢复","安装后核对四项组件版本，再与用户走完关键流程。随后模拟服务中断，恢复后重复关键操作，确认系统在服务恢复后仍能完成同一项业务操作。"],
        ["Test the workflow before and after interruption","After checking all four installed versions, the team runs a core workflow with users. Repeating key operations after a simulated interruption verifies that the recovered service can still complete the work."]),
      t(["让维护团队可以独立复测","将版本清单、验收结果和遗留问题交给维护团队，写清复测步骤与预期结果。以后迁移服务器或升级组件，团队可以重建原配置，逐项判断变更是否影响核心流程。"],
        ["Make acceptance checks repeatable","Handover notes connect the version manifest and open issues to test steps and expected results. After a migration or upgrade, maintainers can reproduce the original configuration and check which workflows changed."]),
      t(["补齐依赖后重新验收","现场清单显示运行库缺失。需要从离线包补装匹配版本，重新核对环境，再运行功能与恢复测试。记录补装后的实际版本和复测结果，作为后续交接依据。"],
        ["Resolve the missing dependency and retest","The installation check reveals a missing runtime library. Install the matching version from the bundle, confirm the environment and repeat both workflow and recovery tests. Record the installed version and results for handover."]),
    ]},
    immersive:{compare:t("放到台面外","Drop it off the bench"),steps:[
      t(["让手柄输入准确选中目标","手柄射线指向蓝色方块，扣下扳机后，该方块成为抓取对象。此时台面上的另一块材料应保持原位，以验证输入事件只作用于选中的对象。"],
        ["Route the grab to the intended object","The controller ray targets the blue block. Pressing the trigger selects it for manipulation. The second material should stay on the bench, providing a check that the grab affects only the selected object."]),
      t(["验证手柄和物体的相对位置","保持手柄朝向不变，向右平移。对照虚线标出的初始位置，方块与手柄应移动相同距离。若方块发生偏移，可沿手柄位姿、抓取点和物体坐标检查变换关系。"],
        ["Verify the transform during a grab","With controller orientation fixed, the block should travel the same distance to the right as the controller. The dashed starting pose makes drift visible and helps isolate errors in the grip or object transform."]),
      t(["从头显视角核对空间反馈","在头显中确认方块位于台面上方，同时能看到待合成的另一块材料。将渲染位置与实际交互区域对照，检查使用者能否根据画面准确判断松开扳机的时机。"],
        ["Check placement from the user’s viewpoint","The headset shows the block above the bench with the other material in view. Comparing the rendered position with the active drop area tests whether the user can judge when to release the trigger."]),
      t(["核对合成后的场景状态","方块在有效区域内释放后，两件材料应由一件成品替代。验收时除了观察成品是否显示，还要确认原材料不再响应抓取，保证画面和场景中的可交互对象一致。"],
        ["Verify the scene after crafting","A valid drop replaces the two materials with one finished part. A complete interaction test also checks that the original materials can no longer be grabbed, keeping the visible scene consistent with the objects available for interaction."]),
      t(["检查无效放置后的重试路径","在台面外松开扳机，合成条件没有满足。此时两件材料都应保留，方块可以重新抓取。再次移入目标区域并释放，能够验证失败操作有没有影响下一次交互。"],
        ["Test recovery after a missed drop","Releasing outside the bench should leave both materials intact. Picking the block up again and completing a valid drop tests whether a failed attempt leaves the interaction ready for another try."]),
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
  const solid=s=>'<g data-solid>'+s+'</g>';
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
        art=solid(art);
        if(!cut){
          const y1=cy-21.6,y2=cy+21.6;
          art+=L(160,y1,160,39,a,1.3,'4 4')+L(320,y2,320,39,a,1.3,'4 4')+
            dim(160,320,42)+text(240,29,t('孔距 40 mm','Pitch 40 mm'),a)+dot(160,y1,3)+dot(320,y2,3)+
            path('M132 148L98 227H24',bg,4)+path('M132 148L98 227H24',a,1.8)+dot(132,148,3)+text(24,254,t('孔径 2.4 cm','Ø 2.4 cm'),a,'start',19);
        }else{
          art+=many(2,i=>{
            const x=centers[i],y=cy+(i?21.6:-21.6);
            return L(x,y-104,x,y+30,a,1.4,'5 6')+
              solid(path('M'+(x-54)+' '+(y-81)+'v23a54 34 0 0 0 108 0v-23a54 34 0 0 1 -108 0',a,1.2,'','url(#wf-blue)')+
              ellipse(x,y-81,54,34,blue,a,1.3)+ellipse(x,y-81,48,29,'none','#9fdcff'))+
              path('M'+(x-6)+' '+(y-15)+'l6 8 6-8',a,2);
          })+text(23,270,t('贯穿板厚','Through holes'),a,'start',18)+path('M26 240L84 174L114 160',bg,4)+path('M26 240L84 174L114 160',a,1.7)+dot(114,160,3);
        }
      }else{
        const pitch=n===3?spacing:40,gap=pitch-24,c=gap<=0?warn:a,dist=pitch*4,x1=240-dist/2,x2=240+dist/2;
        art=solid(shade(box(80,61,320,176,metal,steel,10))+
          box(84,65,312,168,'#ffffff77','none',7))+
          many(2,i=>{
            const x=i?x2:x1;
            return solid(dot(x,149,r+2,metal,tint)+dot(x,149,r,c,glass))+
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
      art=solid(shade(iso(36,186,124,34,51))+ellipse(124,173,28,13,'url(#wf-bore)',muted,1.3)+
        many(3,k=>ellipse(124,172+k*3,27-k*1.7,11-k*1.3,'none',a,.94)))+
        text(98,210,t('零件 B','Part B'),ink,'middle',17)+
        L(124,23,124,172,muted,1.5,'3 5')+solid(shade(bolt(124,32)))+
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
        if(alt){
          art=chart([t('仅剪枝','Pruned'),t('剪枝后量化','Pruned + INT8')],[81.6,81.6],100,'%',t('同等准确率 · 多用 0.167 毫秒','Same accuracy · +0.167 ms'),true)+
            path('M372.616 84V171',muted,1.55,'4 4')+dot(372.616,84,3,a)+dot(372.616,171,3,warn);
          break;
        }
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
        else {
          if(alt)art+=path('M112 57V221H196V57Z',a,1.4,'5 5',tint)+many(7,i=>dot(112+i*14,past[6+i],3.5,a,bg));
          art+=text(318,178,n===2?t('第 5 步见顶','Peak at step 5'):t('只用历史数据','Past inputs only'),a,'middle',19);
        }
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
        art=solid(shade(bushing+axle))+L(25,149,448,149,ink,1,'11 5 2 5')+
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
        art=solid(art);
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
      if(alt)art+=path('M382 216h18a15 15 0 0 0 15-15v-8M390 209l-8 7 8 7',warn,2.7)+
        state(415,120,false)+box(350,104,45,32,warn,'none',4);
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
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span><button type="button" data-form-replay><span aria-hidden="true">↻</span>${t('重播','Replay')}</button></figcaption></figure>
    </div>
    <aside class="flow-result" hidden><h4></h4><p></p></aside>
  </section>`;
}
// Closing notes relate the example to adjacent engineering decisions.
const implications={
  "workspace": [
    [
      "从尺寸校验到设计签审",
      "实际的设计工作台还要处理参数冲突和并行修改。我把参数出处、计算任务和设计修订号关联起来，工程师可以查清结果依据哪一版输入，决定是否需要重新计算。"
    ],
    [
      "From a dimension check to design review",
      "The workspace also handles conflicting inputs and concurrent edits. I linked each calculation to its source parameters and design revision so engineers can tell which results still apply and which need to be recomputed."
    ]
  ],
  "generation": [
    [
      "把错误变成回归用例",
      "同一条记录既可以用来检验简报是否忠实，也能测试结构化抽取是否把计划时间误填为完成时间。保留这类边界样本，才能比较提示词、输出约束和模型调整各自的效果。"
    ],
    [
      "Turn a failure into a regression test",
      "The same record can test factual accuracy in a summary and catch a planned date being extracted as a completion date. Keeping these edge cases fixed makes prompt changes, output constraints and model updates comparable."
    ]
  ],
  "retrieval": [
    [
      "定位错误的来源",
      "排查错误答案时，我会先确认权限和版本筛选有没有排除有效资料，再检查重排后的候选段落。若正确条款已经送入模型，排查重点就转向模型对条款的理解和引用。"
    ],
    [
      "Trace an error to its source",
      "When an answer is wrong, I first check eligibility rules and the reranked passages. If the right clause reached the model, the investigation shifts to how the model interpreted and cited it."
    ]
  ],
  "vision": [
    [
      "区分检索提升与泛化能力",
      "同一索引上的对照适合衡量适配带来的排名变化。检验对新视频的泛化能力时，训练集与测试集应按完整视频划分，避免同一视频的相邻帧同时出现在两边。"
    ],
    [
      "Test generalization separately",
      "The shared index isolates changes in rank after adaptation. Testing on unseen footage requires splitting by entire video so neighboring frames cannot appear on opposite sides of the train–test boundary."
    ]
  ],
  "efficiency": [
    [
      "按部署瓶颈选择压缩方案",
      "在另一组视觉语言模型实验中，INT8 让适配器文件缩小了 74.7%，但其 CPU 单次调用耗时从 0.0474 增至 0.1605 毫秒。存储预算和响应时间需要分别验收。"
    ],
    [
      "Choose a target for compression",
      "In a separate vision–language experiment, INT8 reduced the adapter file size by 74.7% while CPU time per adapter call rose from 0.0474 to 0.1605 ms. Storage and latency need independent acceptance criteria."
    ]
  ],
  "alignment": [
    [
      "检验模型是否提前看到了结果",
      "预测、质量分析和异常回放都依赖可追溯的时间记录。复现实验时，要能从一个输入特征查回原始读数、可用时间和聚合窗口，确认当时确实有条件做出这次判断。"
    ],
    [
      "Audit what was known at decision time",
      "Forecasting, quality analysis and incident reviews all depend on timing. Tracing a feature back to its source readings, availability times and aggregation window reveals whether that information could have informed the original decision."
    ]
  ],
  "forecast": [
    [
      "用业务需要的提前量评估模型",
      "现场调整所需的提前量决定了哪些预测步长最重要。我将各步预测与沿用最近读数的基线比较，再单独分析工况切换和峰值附近的误差。"
    ],
    [
      "Evaluate the horizon that matters",
      "The time operators need to act determines which forecast horizons matter most. I compare errors at each horizon with a last-value baseline and inspect deviations around peaks and changes in operating conditions."
    ]
  ],
  "decisions": [
    [
      "从离线比较走向现场验证",
      "离线仿真用于筛选候选方案。另一项现场试运行保留了原有控制方式，把系统建议与实际操作逐次对照，识别需要工程师复核的工况。"
    ],
    [
      "Separate simulation from field validation",
      "Simulation narrows the candidate set. In a separate field trial the existing controls stayed in place. Comparing recommendations with operator actions highlighted the conditions that most needed engineering review."
    ]
  ],
  "assembly": [
    [
      "核对变更影响的文件范围",
      "一处配合尺寸调整后，评审还要覆盖关联件和交付文件。把模型、计算书、图纸及物料清单纳入同一修订记录，能让签审人员逐项确认修改影响了哪些内容。"
    ],
    [
      "Review the full impact of a change",
      "A fit change can affect mating parts and release documents. Grouping the model, calculations, drawings and bill of materials under one revision lets reviewers check the affected items against the same design."
    ]
  ],
  "graphics": [
    [
      "让三维评审保持流畅",
      "整座厂房的模型包含大量静态零件。我把可以合并的几何体批量绘制，减少渲染调用，同时保留设备分层显示和剖切检查，让评审人员能从总体布局进入局部测量。"
    ],
    [
      "Keep complex layouts responsive",
      "A workshop contains many static components. I batch compatible geometry to reduce draw calls while retaining the layers and section views that reviewers need to move from the overall layout to a local measurement."
    ]
  ],
  "systems": [
    [
      "让一次更正经得起追查",
      "对跨班次生产记录，审核人需要知道当时设备显示什么、谁提交了更正、依据是什么、何时获批。把读数与操作记录按时间关联，才能从最终值还原完整的审核过程。"
    ],
    [
      "Make a correction auditable across shifts",
      "A reviewer needs the original reading, who requested the change, the supporting evidence and when approval took effect. Linking observations to operator actions preserves the sequence behind the final value."
    ]
  ],
  "integration": [
    [
      "把现场故障转成可重复的测试",
      "定位问题后，保留触发条件、指令顺序和预期响应时间。修复先在模拟器中复验，再按相同步骤做现场复测。后续版本可以沿用这组条件检查问题是否再次出现。"
    ],
    [
      "Turn a field issue into a repeatable test",
      "Recording the trigger, command sequence and expected response time makes a fault reproducible. I verify the fix in simulation and on site, then reuse the same conditions to check later releases for regressions."
    ]
  ],
  "transfer": [
    [
      "验证恢复边界",
      "在两台 Linux 虚拟机之间，我用 500 MB 的单文件检验长时间传输的恢复能力，再用包含 50 个文件的目录检验多文件任务。主动断开连接，可以复查每次恢复的起点和最终文件是否正确。"
    ],
    [
      "Test recovery at two scales",
      "A 500 MB file exercised long transfers, while a directory with 50 files tested a multi-file job. Deliberately disconnecting two Linux virtual machines let me check the resume offset and the integrity of the completed files."
    ]
  ],
  "deployment": [
    [
      "让交付结果可以复验",
      "本地部署还要区分冷启动、服务初始化和模型预热。我分别记录这些阶段的耗时，用固定问题集复测检索质量，并在多项文档识别任务并发时检查高分位响应延迟。"
    ],
    [
      "Make acceptance repeatable",
      "For on-site deployments, I time startup, service initialization and model warm-up separately. A fixed query set checks retrieval quality, while concurrent document recognition jobs expose tail latency under load."
    ]
  ],
  "immersive": [
    [
      "从输入事件追到画面反馈",
      "抓取、移动和合成都可以沿同一条路径排查。先重放手柄输入，再核对物体的状态变化和头显画面，区分输入识别、空间定位与交互规则各自造成的偏差。"
    ],
    [
      "Trace an action from input to feedback",
      "The same diagnostic sequence applies to grabbing, moving and crafting. Replaying the input and comparing object state with the headset view helps isolate input handling, spatial tracking and interaction rules."
    ]
  ]
};
export function mountDiagrams(root,t,stories){
  const entries=examples(t),$=s=>root.querySelector(s),opts=$('select');
  const steps=Array.from(root.querySelectorAll('[data-step]'));
  const range=$('#plate-pitch'),control=$('.pitch-control');
  let id,stage=0,alt=false,spacing=32;
  $('[data-form-replay]').onclick=()=>replay($('.flow-art'));
  range.oninput=()=>{
    spacing=Number(range.value);
    alt=spacing<=24;
    update();
  };
  function update(){
    const info=entries[id];
    const adjust=id==='workspace'&&stage===3;
    const summary=$('.flow-result');
    summary.hidden=stage!==3;
    if(!summary.hidden&&summary.dataset.for!==id){
      const [heading,copy]=t(...implications[id]);
      summary.dataset.for=id;
      summary.querySelector('h4').textContent=heading;
      summary.querySelector('p').textContent=copy;
    }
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
      $('.flow-copy h3').textContent=distance>0?t('校验孔间净距','Check the remaining gap'):distance===0?t('两孔临界相切','Zero clearance'):t('检查孔位干涉','Overlapping cuts');
      $('.flow-copy p').textContent=distance>0?
        t('保持孔径 24 毫米，将中心距调至 '+spacing+' 毫米，两孔之间还剩 '+distance+' 毫米材料。拖动滑块，观察净距怎样随参数变化。实际设计还要将这个值与最小壁厚要求比较。','At '+spacing+' mm between centers, the 24 mm holes leave '+distance+' mm of material between them. Drag the slider to vary the gap. In a design review, compare that gap with the minimum wall thickness.'):
        distance===0?t('中心距与孔径同为 24 毫米，两个圆孔相切，孔间净距为零。若设计要求保留连续的孔间壁，还需要增加中心距或减小孔径。','The spacing equals the 24 mm diameter. The two circles touch, leaving zero clearance. Maintaining a wall between the holes requires greater spacing or a smaller diameter.'):
        t('中心距降至 '+spacing+' 毫米后，两个圆孔沿中心线重叠 '+(-distance)+' 毫米。橙色标出两次切削共用的区域。若要求得到两个独立通孔，就需要先修改参数，再生成模型。','At '+spacing+' mm between centers, the cuts overlap by '+(-distance)+' mm along the centerline. Orange marks the shared volume. If the design calls for separate holes, the parameters need revision before modeling.');
      steps[3].lastElementChild.textContent=distance===0?t('两孔相切','Touching'):alt?t('孔位重叠','Overlap'):names[3];
      $('[data-compare]').textContent=alt?t('恢复 32 mm','Reset to 32 mm'):t('试试 20 mm','Try 20 mm');
    }
    const art=$('.flow-art');
    const slide=adjust&&art.dataset.sliding==='true';
    art.dataset.sliding=String(adjust);
    plot(art,draw(id,stage,alt,t,spacing),id,stage,slide,spacing);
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
  const show=(entry,index)=>{
    id=entry[0];opts.value=String(index);root.dataset.project=id;
    [stage,alt,spacing]=progress.get(id)||[0,false,32];
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update();
  };
  show.destroy=()=>dispose($('.flow-art'));
  return show;
}
