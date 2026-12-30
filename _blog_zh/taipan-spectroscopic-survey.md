---
title: "成也 bug，败也 bug 的 TAIPAN 光谱巡天"
permalink: /zh/blog/taipan-spectroscopic-survey/
blog_date: "2026-12-29"
lang: zh
---

成功的实验项目，其名字会出现在千万篇论文中，由使用其数据的研究者所铭记——使用了 SDSS 数据的研究者起码已经有三代人了。而失败的项目，留在纸面上的，却往往只有最初的豪言壮语，连正儿八经的失败原因的调查和总结，都只有最重要的项目才会有。我在翻阅一些陈年非主流宇宙学方法的论文的时候，看到他们对一个我闻所未闻的光谱巡天做出性能预报，这让我第一次接触到了这个被掩埋于故纸堆中的项目——澳大利亚的 **TAIPAN**。


## 从半自动到全自动

TAIPAN 诞生的背景，是世纪之交兴起的大规模星系红移巡天热潮。1999 年，我国天文学家王绶琯在回顾这一学科转折时指出：天文学界已发现的光学目标多达十亿量级，但近百年来光谱测量效率一直很低，迄今测得光谱的天体不过十万量级；跨世纪的研究需求将把光谱样本推向百万乃至千万级，“人们比以往任何时候更加感到天文光谱测量已成为学科发展中的‘瓶颈’问题”[^1]。

中国的 **LAMOST**（郭守敬望远镜）正是在这一背景下由王绶琯、苏定强等人提出并立项的。同期在国际上，为了绘制宇宙大尺度结构、测量重子声学振荡（BAO，早期宇宙声波在星系分布中留下的“标准尺”），美、英、欧等天文学界重镇也竞相发展多光纤光谱仪。在这轮热潮中，北天的 **SDSS**（斯隆数字巡天）与南天的 **2dFGRS**（两度视场星系红移巡天）先后将星系红移样本推进至数十万量级，并在 2005 年几乎同时首次探测到 BAO 信号，拿下这个大尺度结构宇宙学的“圣杯”。

澳大利亚有着深厚的光谱巡天传统。早在 1980 年代，英澳天文台（AAO）就率先在赛丁泉天文台探索广角多光纤光谱仪。此后它不仅为自家望远镜打造了 **2dF** 和 **6dF** 两个多目标光谱仪和对应的星系巡天，还承接了日本昴星团望远镜（Subaru）与欧南台甚大望远镜（VLT）的光纤定位器研制[^2]，是这一领域的传统豪门。

在赛丁泉山顶，3.9 米英澳望远镜（AAT）与 1.24 米英国施密特望远镜（UKST）相距仅约一公里。两台望远镜分工明确：大口径的 AAT 挂着两度视场、400 光纤的 2dF 专攻较深巡天，小口径的 UKST 则凭借超宽视场负责大面积、较亮源的巡天。TAIPAN 就是对这台始建于 1973 年，口径一米左右的施密特望远镜的升级改造。这台望远镜最初用大型玻璃底片开展南天照相巡天[^3]。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/ukst.jpg" | relative_url }}" alt="赛丁泉天文台山脊上的英国施密特望远镜白色圆顶"><figcaption>赛丁泉天文台的英国施密特望远镜（UKST）。图源：ANU RSAA</figcaption></figure>

这台一米施密特望远镜的优势在于足足 6 度的视场，相当于满月直径的 12 倍。1982 年以来，UKST 先后搭载过四代多光纤光谱系统。其中，2001 年投入使用的 **6dF** 是南天最重要的多目标光谱仪之一。澳大利亚团队依托 6dF 完成了覆盖南天 12.5 万个星系的 6dF 星系巡天（6dFGS），以及超过 50 万颗恒星的银河系视向速度实验（RAVE）。

光纤光谱巡天的时间瓶颈是**光纤定位**。每切换一片新天区，就必须重新把成百上千根光纤，以几十微米的精度对准目标。暗夜光谱观测的单次曝光往往只需几十分钟，重新排布光纤却要耗掉与此相当甚至更长的时间。于是，光谱巡天模式下，望远镜往往会把大量宝贵的晴朗暗夜观测时间浪费在等待上。

围绕这一瓶颈，巡天仪器先后演化出三种定位方式。早期的 **SDSS** 属于全手动方案：提前为每个天区定制铝板并钻孔，白天由人工逐根插纤到光纤盒上，夜间把铝板整块换到焦面上[^4]，单次换板本身虽很快，但定制铝板和人工插纤的成本与工作量都很高[^5]。澳大利亚的 **2dF** 与 **6dF** 采用半自动的串行机械臂，由机械臂逐根抓取光纤磁扣，吸附到焦面的金属板上。这种做法省去了铝板消耗，但一次只能移动一根光纤，重排一个天区往往需要数十分钟甚至一小时，比 SDSS 的手动方案还慢。即便配了两块焦面板交替使用——一块曝光、另一块后台排纤——整体效率仍受制于逐根排布的速度。真正压缩这一瓶颈的，是全自动并行定位——每根光纤都配备独立的微型驱动单元，所有光纤同步移动，几分钟内即可完成全焦面重排，把望远镜的时间尽可能留给曝光本身。中国的 **LAMOST** 率先在大规模巡天中走通了这条路线，此后的新一代光谱巡天大多沿这一方向演进。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/6df-robot.gif" | relative_url }}" alt="6dF串行机械臂正在英国施密特望远镜的焦面金属板上逐根放置光纤磁扣"><figcaption>UKST 前代仪器 6dF 的串行光纤定位机械臂。图源：Royal Observatory, Edinburgh</figcaption></figure>

到了 2010 年代初，北天的 SDSS-I 和 II 已将星系光谱样本推进至百万量级，南天在低红移大面积巡天上仍停留在十万量级。拥有深厚光纤工程传统的澳大利亚天文学界，希望为 UKST 换装一套自动的光纤定位系统，提高巡天效率，在南天补上这片低红移光谱的空白。

## 给光纤装上脚

2013 年前后，TAIPAN 项目正式启动。其英文全称为 *Transforming Astronomical Imaging-surveys through Polychromatic Analysis of Nebulae*，缩写恰好借用了澳大利亚毒蛇“太攀蛇”的名称[^6]。

立项之初，TAIPAN 承担着双重任务。其一是充当先期验证样机：在真实望远镜上检验澳大利亚天文台自主研发的 **Starbugs（星虫）** 定位技术，为未来 25 米口径巨型麦哲伦望远镜（GMT）的 **MANIFEST** 光纤系统探路。其二则是利用这套设施开展大规模巡天——在没有月光干扰的暗夜执行 **Taipan 星系巡天**，在有月光的亮夜则推进姊妹项目 **FunnelWeb 恒星巡天**（瞄准南天两三百万颗亮星）。

在全自动并行定位的方案中，Starbugs 的思路走得更为激进。像 LAMOST 那样的并行定位器虽然也是每根光纤独立驱动，但每个单元都固定在焦面底座上，只能在各自划定的一小块区域内转动；Starbugs 则干脆取消了固定底座，让每一根光纤变成一只可以在比固定底座大得多的范围内自由爬行的微型机器人。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/starbug-cross-section-brown2014.png" | relative_url }}" alt="TAIPAN星虫实物与同心压电陶瓷管剖面结构图"><figcaption>星虫（Starbug）实物与内外同心压电陶瓷管剖面结构（外管外径 8 mm，内管内径 4 mm，中段以连接环固定）。图源：Brown et al. (2014), Proc. SPIE 9151</figcaption></figure>

每只星虫高约 3 厘米，主体是内外两根同心压电陶瓷管（通电后会发生微米级的伸缩或弯曲），中心固定一根科学光纤。它的底部贴有保护玻璃的塑料底垫（“拖鞋”），靠真空负压吸附在焦面玻璃板上。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/starbug-walking-kuehn2014.png" | relative_url }}" alt="同心压电陶瓷管四步交替弯曲实现星虫爬行原理图"><figcaption>内外两根同心压电陶瓷管通过四步交替伸长、弯曲与落定，带动星虫在焦面玻璃板上步进爬行。图源：Kuehn et al. (2014), Proc. SPIE 9147</figcaption></figure>

通入 400 伏、每秒 100 次的脉冲电压后，内外两根陶瓷管交替抬升、弯曲并落定，带动整只星虫在玻璃表面实现微米级步进，也就是“爬行”。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/taipan-starbugs.png" | relative_url }}" alt="吸附在焦面玻璃板上的TAIPAN星虫光纤定位器近景，可见发光定位点和白色集束软管"><figcaption>焦面玻璃板上的 TAIPAN Starbugs 微型机器人。图源：Andy Green / AAO</figcaption></figure>

早期原型移动时会发出嗡嗡声，俯视一群带有绿色定位光的圆柱在玻璃板上游走，形似路灯下的昆虫，工程团队因此将其命名为 Starbugs。

这套方案的核心优势在于并行定位：150 只星虫同时移动，理论上可在 5 分钟内完成整片焦面的光纤重排。澳大利亚政府在五年间投入了约 700 万澳元。这笔经费一方面用于翻新 UKST 的驱动与控制系统，使其支持远程自动观测；另一方面在温控室内新建了一台覆盖 370–870 nm 波段（蓝红双通道）的光学光谱仪，光谱分辨率 $R \approx 2000\text{–}2700$，设计总通光效率较 6dF 提升两倍以上[^7]。

2017 年，da Cunha 等 40 位天文学家在《澳大利亚天文学会会刊》（PASA）发表了 Taipan 科学白皮书[^8]，计划覆盖南天约 2 万平方度，在五年内获取约 **200 万个**红移 $z<0.4$ 星系的光学光谱（主体为 120 万个较亮的近邻星系完备样本，辅以 80 万个更暗、距离更远的红星系）。巡天的核心科学目标包括三项：

- **1% 精度的局域哈勃常数（$H_0$）**：借助低红移 BAO“标准尺”将距离尺度测至 0.9% 精度，用以检验高红移宇宙微波背景（Planck）与低红移距离阶梯（SH0ES）之间的哈勃常数分歧。
- **大规模本动速度场**：星系除了随宇宙膨胀退行，还会受周围引力牵引产生额外的本动速度。Taipan 计划构建样本量超过前代 6dF 巡天五倍的本动速度星表，并借助与北天 SDSS 重叠的 4000 余个星系互相校准，将宇宙大尺度结构的增长速率约束至 2.7%–4.5%，从而检验广义相对论。
- **星系演化与气体循环**：借助更大的移动范围和多次覆盖，TAIPAN 可以把更多光纤调配到目标密集的星系群及星系团区域，提升高密度区的采样完备度，并与澳大利亚的射电巡天协同，追踪冷气体向恒星转化的物理过程。

2017 年底，Matthew Colless 牵头又获批了一笔 340,160 澳元的澳大利亚研究理事会（ARC）升级基金（`LE180100009`），计划将 TAIPAN 的光纤数量从 150 根翻倍至 300 根。

## 爬不动的星虫

事实证明，从实验室里到望远镜焦面的这条路，对星虫来说无比艰难。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/taipan-instrument.jpg" | relative_url }}" alt="安装在英国施密特望远镜内部的TAIPAN整机，可见底部焦面玻璃板上密布的星虫及后方管线"><figcaption>装入 UKST 镜筒后的 TAIPAN 整机与满盘星虫。图源：AAO / UNSW Newsroom</figcaption></figure>

2017 年，TAIPAN 在 UKST 启动首轮调试观测。2018 年 7 月，工程团队在国际光学工程学会（SPIE）会议上仍预计很快即可进入科学试观测，但实际进度一再延后，直到 2021 年才又进入新一轮试观测，2022 年中才结束长达五年的调试与验证周期。

根据工程团队在 2014、2016 和 2022 年 SPIE 论文中披露的记录，从样机研制到上机调试，星虫陆续暴露出四个难以回避的技术障碍：

- **底垫材料失效**：星虫依靠内外两根压电陶瓷管交替在焦面玻璃板上步进。早期设计直接让陶瓷管底端接触玻璃时，反复摩擦会导致陶瓷边缘碎裂剥落，脱落的硬质碎屑又会划伤光学玻璃板。团队因此才在每只星虫底部粘接了一层抛光的 3D 打印塑料底垫（“拖鞋”），用来保护玻璃并控制摩擦特性。然而上机调试期间，部分底垫陆续损坏，原厂商恰巧停产了该材料。经过大量替代材料与工艺测试，团队最终判断：3D 打印工艺本身难以制出满足天文台环境要求的底垫，必须更换加工工艺与供应链重新研制。
- **空气污染**：星虫靠真空负压吸附在焦面玻璃板上。但过夜测试表明，空气中的微粒和油污会顺着底部的真空密封缝隙渗入，逐渐沉积在玻璃表面。这些残留物会吸附圆顶里的灰尘，改变星虫的摩擦力与步长。为了减轻污染，系统被迫改为白天关闭真空、只在夜间抽真空。可一旦断了真空，星虫就会从玻璃板上脱落。团队不得不在焦面后方增设一套“捕虫器（bug catcher）”机械托盘，白天接住星虫，夜间再把它们推回曲面玻璃板重新吸附。即便如此，单只星虫一旦出现真空泄漏仍会失效。
- **焦面检修困难**：为了给压电陶瓷供电、维持真空并把星光引入光谱仪，每只星虫后端都连着一根集束软管，内置高压导线、光纤和真空硅胶管。望远镜主焦点后方的空间狭窄，检修时须将望远镜锁定在接近水平的位置，实际操作净深仅 25 厘米。要在数百根管线之间换掉一只故障星虫，工程师必须把一根带光纤摄像头和挂钩的专用长杆伸进内部，看着画面找到插头编号，先解锁拔出，再反向插回。设计论文把这套流程比作“内窥镜手术”[^9]。
- **路径死锁与校准耗时**：由于取消了固定底座，150 只星虫需要在同一块焦面玻璃板上各自寻路；尽管控制软件专门设计了多层防碰撞路径算法，仿真中仍有部分目标排布无法求解，存在死锁风险[^10]。此外，每只星虫的步长不仅各异，而且还因为温度和表面灰尘的不同，会随时间变化，没法在程序的操作下一次性走到准确目标。系统必须依赖主镜中心 3 米外的定位测量相机，反复拍摄星虫上专用于定位的绿色光点，一边测位置、一边反复微调纠偏。原定 5 分钟内完成光纤重排的指标，到 2021 年试观测时实际放宽至 10 分钟以内。

工程调试受阻之际，外部组织架构与环境也在发生变化。2018 年澳大利亚天文台拆分重组：望远镜运营划归澳大利亚国立大学牵头的联盟，TAIPAN 研发团队则转入麦考瑞大学（后组建 Astralis 仪器联盟）。2020 年新冠疫情暴发，现场维护与调试又被进一步拖延。

## 盖棺定论

2021 年，TAIPAN 进入科学试观测阶段，采集了标准星、近邻星系气体谱线及一批亮类星体的测试光谱。当年 7、8 月间，麦考瑞大学官方新闻与 *Space Australia* 接连刊文宣传，把 TAIPAN 称作一套将改写天体光谱采集方式的“革命性”系统，说团队正在修补最后的软硬件小毛病，待验证完成就会陆续向澳大利亚乃至全球天文学家开放使用[^11]。

到了 2022 年 7–8 月的 SPIE 会议上，工程团队提交的总结论文干脆以《TAIPAN 星虫：调试与科学观测的开启》为题，重点展示了 10 分钟内完成光纤重排、微调修正大气折射以及定位精度等正面指标，并强调这五年的经验将直接惠及 MANIFEST 和 FOBOS 等下一代项目[^12]。仿佛历经五年的努力，TAIPAN 终于要大展拳脚了。

然而，战报会说谎，战线不会。TAIPAN 巡天从未真正进入科学观测阶段。Astralis 在 2021 年年报中将 TAIPAN 列为**收尾项目**，此后归入“过往项目”[^13]。原本计划共用 Starbugs 技术的英澳望远镜（AAT）新仪器 **Hector**，在实际建造时也放弃了星虫方案，转而采用更为成熟的串行机械臂。

TAIPAN 的失败还拖累了 UKST。赛丁泉天文台官网目前对 UKST 的状态说明只有一句：**该望远镜现已不再使用，尚未正式退役，仅保持日常维护以备将来潜在用途**[^14]。

在交给政府的 300 光纤升级基金 `LE180100009` 结题报告[^15]中，工程团队才对这一仪器的实际性能说了实话：

> “Unfortunately, major technical problems with the fibre positioner system for TAIPAN, compounded by the COVID-19 pandemic, led to years of delays and reduced the competitiveness of the planned science programs. **Although TAIPAN was ultimately completed, the delivered instrument had fewer than half the originally-planned 150 fibres operational and was insufficiently reliable for survey observations.** The upgrade project was therefore halted after the initial design stage, the ARC grant was relinquished, and the remaining funding returned.”
>
> （译文：“遗憾的是，TAIPAN 光纤定位系统的重大技术故障叠加新冠疫情影响，导致项目延误多年，削弱了原定科学计划的竞争力。**尽管 TAIPAN 最终得以建成，但交付的仪器中，原计划 150 根光纤里能正常工作的不足一半，可靠性也不足以开展巡天观测。** 因此，升级项目在初始设计阶段结束后即告中止，该笔 ARC 基金被放弃，剩余经费已予退还。”）

这意味着，即使经过足足五年的调试与磨合，TAIPAN 上实际可用的光纤数还不到 75 根。这笔原批 34 万澳元的 300 光纤升级资助最终仅结算了 13.8 万，其余经费悉数退还。

与此同时，这五年间国际光谱巡天的格局已发生显著变化。北天的 **DESI** 于 2021 年启动主巡天，依托 4 米望远镜和 5000 根光纤，迅速将星系红移巡天推入千万级光谱时代，其低红移星系与本动速度样本规模也远超前代。在南天，随着澳大利亚与欧洲南方天文台（ESO）签署战略合作协议，新平台也随之到位。原本主导 Taipan 的核心成员转向智利 4.1 米 VISTA 望远镜上的 **4MOST**（约 2400 根光纤），发起了由澳大利亚牵头的 **4MOST 半球巡天（4HS）**。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/4most.jpg" | relative_url }}" alt="欧南台4.1米VISTA望远镜搭载4MOST多目标光谱仪的结构示意图，标示出光纤定位器、定位测量相机和光谱仪"><figcaption>搭载 4MOST 的欧南台 4.1 米 VISTA 望远镜结构示意图。图源：ESO</figcaption></figure>

前后三代南天低红移巡天的核心参数对比如下：

| 巡天项目 | 望远镜与口径 | 光纤定位方式 | 规划/实际样本量 | 本动速度与增长率目标 |
| --- | --- | --- | --- | --- |
| **6dFGS**（已完成） | UKST（1.24 米） | 6dF 串行机械臂（150 光纤） | 约 12.5 万星系 | 约 1 万本动速度，增长率约 10% |
| **Taipan**（失败） | UKST（1.24 米） | Starbugs 并行（150 光纤） | 约 200 万星系 | 约 5 万本动速度，增长率 2.7%–4.5%、$H_0$ 约 1% |
| **4HS**（2026 年启动） | VISTA（4.1 米） | AESOP 倾斜针并行（约 2400 光纤） | 约 450–580 万星系 | 约 50–80 万本动速度，增长率约 2% |

世界没有给 TAIPAN 又一个五年的时间去修补这艘破船。原定的南天低红移巡天这名乘客已经搭上欧洲主导的 4MOST 邮轮，驶向远方。

## 蛇蜕之后

作为一项仪器升级与巡天实验，TAIPAN 无疑是失败的。不仅仪器从未投入科学使用，200 万星系和 300 万颗恒星的巡天化为乌有，UKST 这台望远镜本身也连带着这一失败，被束之高阁。但从仪器研发的角度来看，700 万澳元的投入并非全都打了水漂。

第一是为下一代大型望远镜提前暴露了工程风险。TAIPAN 一开始就是 GMT 的 **MANIFEST** 仪器的验证机。真空污染和焦面空间拥挤等问题在一台 1.2 米望远镜上提前显现，得以在更大型的项目中规避。后来 MANIFEST 结合 GMT 更宽裕的焦面空间，在设计阶段就把星虫初始间距定在 50 毫米以上，避开了 TAIPAN 维护空间过窄的问题。

第二是其光谱仪设计得以延续。制约 TAIPAN 的瓶颈在于焦面的星虫定位器，而温控室内的蓝红双通道光学光谱仪本身相当成熟。韩国光谱巡天联盟随后与麦考瑞大学仪器团队合作，在 TAIPAN 光谱仪架构的基础上加以优化，研制成第三代同源光谱仪 **K-SPEC**；不过，韩国团队在光纤定位上没有沿用星虫，而是自行研制了与 LAMOST、DESI 同类的固定底座并行定位器。这套系统计划安装在韩国的 KMTNet 望远镜上，目前已进入上机试验与调试阶段，目标开展覆盖全天的近邻星系光谱巡天（A-SPEC，母样本约 78 万个星系，其中约 45 万个尚缺红移）。

<figure class="blog-fig"><img src="{{ "/images/blog/taipan-spectroscopic-survey/kmtnet.jpg" | relative_url }}" alt="暮色中打开圆顶的韩国KMTNet望远镜观测站"><figcaption>搭载 TAIPAN 同源光谱仪 K-SPEC 的 KMTNet 望远镜。图源：M3 Engineering / KMTNet</figcaption></figure>

如今回头看，尽管受制于台址条件与光学设计等因素，LAMOST 在河外星系巡天上未能完全实现最初设想，但它率先跑通的固定底座双转轴并行定位路线，确实成了后来一代大型光谱巡天的主流。TAIPAN 的星虫方案虽然理论上的灵活性要高于固定底座，可以把更多光纤调配到高密度的星系团或恒星区，但其实际表现从来没有达到设计要求，最终只有 GMT 上的 MANIFEST 以及凯克望远镜规划中的 FOBOS 等少数下一代仪器仍在沿用这一路线。说到底，一开始把定位器叫做“bug”，就有点太不吉利了吧！

## 说明

本文的资料收集和部分段落的撰写，大量依赖 Google（一个搜索引擎）和 Gemini Neon 的帮助，但选题、设计和成稿仍由作者本人主导（我想读者应该能读出来吧）。关键参考材料，即 `LE180100009` 的结题报告[^15]，是作者本人用 Google 找到的。作者为本文的内容和观点负责。

[^1]: 王绶琯，《世纪之交话天文》（上海科技教育出版社，1999 年），亦见崔向群《LAMOST——大规模天文光谱巡天的开拓、创新与引领》（《中国国家天文》2025 年第 7 期）引述。
[^2]: 分别指 Subaru 上的 FMOS 光谱仪所用的 Echidna（针鼹）压电倾斜针定位器（并非后来的 PFS），以及 VLT 上 FLAMES 光谱系统的 OzPoz 机械臂定位器。后来欧南台 4MOST 上的 AESOP 定位器也是在 FMOS-Echidna 技术上演化而来。
[^3]: UKST 最初由爱丁堡皇家天文台（ROE）运营并收藏原始玻璃底片，后来 ROE 研制出 SuperCOSMOS 高速高精度底片扫描仪将其数字化。这批底片正是数字化巡天 SuperCOSMOS（SSS）南天数据的核心来源（南天另补充了 ESO 施密特望远镜的红波段底片，北天则来自帕洛玛施密特望远镜的 POSS-I/II 底片）。
[^4]: SDSS 专门配备了十来套可拆卸的光纤盒（cartridge）。白天由专职插板员在台站工作间里把当晚要用的铝板逐块插好光纤（每块 640 至 1000 孔通常需半小时到一小时不等）并装入光纤盒；夜间观测时只需整盒替换，单次换盒本身仅需 3 至 5 分钟，从而把耗时的人工插纤完全挪出了夜间观测窗口。
[^5]: 按 SDSS-IV 的外部观测收费标准，单块铝板的设计与钻孔费用约为 400 美元（2015 年币值）。SDSS-I（2003 年）一年制板 490 块，SDSS-III BOSS 在四年半内消耗约 2,300 块，按此估算仅制板费每年就在 20 万美元量级——这笔年支出大致相当于四项哈勃太空望远镜（Hubble）数据研究基金，折合人民币也接近 5 项国家自然科学基金青年项目（现青 C，约 30 万元/项）或 3 项面上项目（直接费用平均约 50 万元/项）。若再计入华盛顿大学的制板与观测系统支持（2004 年相关预算为 28.8 万美元/年）、钻孔机维护及台站专职插纤人力，实际运行成本更高。SDSS-V 也在 2021 年后改用机器人光纤定位系统，结束了二十余年的钻孔铝板时代。
[^6]: 项目组内部约定：全大写的 TAIPAN 指仪器系统，首字母大写的 Taipan 指星系巡天。
[^7]: 澳大利亚研究理事会（ARC）基金项目 [LE140100052 — TAIPAN - a spectrograph to survey the southern sky](https://dataportal.arc.gov.au/NCGP/Web/Grant/Grant/LE140100052)。
[^8]: da Cunha, E. et al. (2017), *The Taipan Galaxy Survey: Scientific Goals and Observing Strategy*, PASA ([arXiv:1706.01246](https://arxiv.org/abs/1706.01246))。
[^9]: Brown, D. M. et al. (2014), “Starbug fibre positioning robots: performance and reliability enhancements”, Proc. SPIE 9151 ([arXiv:1805.10761](https://arxiv.org/abs/1805.10761))。
[^10]: Lorente, N. P. F. et al. (2016), *AAO Starbugs: software control and associated algorithms*, Proc. SPIE 9913 ([arXiv:1608.02645](https://arxiv.org/abs/1608.02645))。
[^11]: 见麦考瑞大学官方新闻平台 *The Lighthouse* 报道 [*Starbugs to boldly go further into astronomy’s final frontiers*](https://lighthouse.mq.edu.au/article/july-2021/Starbugs-to-boldly-go-further-into-astronomys-final-frontiers)（2021 年 7 月 20 日）及 *Space Australia* 报道 [*Fast-tracking the sky with the TAIPAN instrument*](https://spaceaustralia.com/news/fast-tracking-sky-taipan-instrument)（2021 年 8 月 11 日）。
[^12]: Brown, R. et al. (2022), “TAIPAN starbugs: commissioning and the start of science observations”, Proc. SPIE 12184 ([DOI:10.1117/12.2629109](https://www.spiedigitallibrary.org/conference-proceedings-of-spie/12184/121840Y/TAIPAN-starbugs-commissioning-and-the-start-of-science-observations/10.1117/12.2629109.short))。
[^13]: Astralis 官方项目页：[TAIPAN Project Page](https://astralis.org.au/projects/taipan/)。
[^14]: 澳大利亚国立大学天文学与天体物理研究院（ANU RSAA）官网 [United Kingdom Schmidt Telescope (UKST)](https://rsaa.anu.edu.au/observatories/telescopes/united-kingdom-schmidt-telescope-ukst) 页面，原文为：“The UKST is no longer used. It has not been decommissioned and is actively being maintained for future potential uses.”
[^15]: 澳大利亚研究理事会（ARC）基金结题报告 [LE180100009 — Doubling the power of a unique astronomical survey facility](https://dataportal.arc.gov.au/NCGP/Web/Grant/Grant/LE180100009)。
