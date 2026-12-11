# Sand Around 公开试玩

本次外观更新：使用魔法罐后出现小号玻璃瓶，造型与道具图标一致，实际沙色与容量百分比同步显示；按住回流规则不变。

上一轮更新：道具显示与解锁顺序统一为整理（第3关）→反转（第5关）→扩容（第7关）→魔法罐（第9关）；百幅物语第15/25/60/65/69/72/77/84/92/99关加入颜色锁，收满指定颜色的一瓶后解锁。图案与容量保留，旧进度和记录可迁移，新色锁通关单独统计。保留已有v17铺展与手机布局。

**[百幅物语 · 新100关](https://ihonk.github.io/sand-around-play/sequence-play.html?pack=pictorial&v=magic-glass-v1)**

五章各20关、100个具象题材，支持任选1～100关及查看实际沙粒拼成的完整图案。新旅程独立保存进度，前十关解锁四种免费道具；旧百关和旧旅程保留。可导出`sand-pictorial-100-results.json`，记录不会自动上传。既有独立无道具回放证据保留，10个加锁关已另取新证据；本次按用户要求不重跑百关；五档难度仍为试玩目标，关内压力和真人难度待校准。

**[百关沙色之旅 · 100关](https://ihonk.github.io/sand-around-play/sequence-play.html?pack=hundred&v=free-select-v1)**

百关可在画面上方直接手动选择任意关卡，也可未通关就前往下一关；跳关不补记通关，已保存的进度与记录保留。跳到高关按关号开放道具，返回低关保留已解锁道具。每10关一段，35普通/53中等/12超难目标；30关以后每隔5～6关一个超难，随后普通关缓冲。前十关保留四道具教学。100关独立通关回放及完整连续流程验证通过；难度和节奏仍待真人复核。百关独立保存进度，不覆盖旧旅程；导出`sand-sequence-100-results.json`，不会自动上传记录。

**[道具之旅 · 新10关](https://ihonk.github.io/sand-around-play/sequence-play.html?pack=boosters&v=boosters-v16)**

第3/5/7/9关依次解锁整理、反转、扩容、魔法罐；教学可跳过，道具免费，十关均保留无道具通路。魔法罐暂存一种颜色，按住送回传送带。新旅程独立保存进度，旧旅程与旧存档保留；导出`sand-sequence-boosters-results.json`包含实际道具使用，记录不会自动上传。程序验证通过，真人教学节奏与手机性能仍待复核。

# Sand Around · 试玩

[沙色之旅 · 10关连续试玩](https://ihonk.github.io/sand-around-play/sequence-play.html)

[七彩交错 · 小容量2关](https://ihonk.github.io/sand-around-play/calibration-review.html?pack=multicolor2)

[七彩交错 · 7管4关](https://ihonk.github.io/sand-around-play/calibration-review.html?pack=multicolor)

[第二轮压力校准 · 5关](https://ihonk.github.io/sand-around-play/calibration-review.html?pack=pressure)

[普通游戏](https://ihonk.github.io/sand-around-play/) · [首轮校准 · 12关](https://ihonk.github.io/sand-around-play/calibration-review.html)

当前游戏版本 `2026-12-11-band-spread-v17`，固定关闭粒间推挤。第二轮样例包 `m3-pressure-v1` 保留；其既有证据来自历史引擎，不自动升级为v17证据，真人难度尚待确认。

按住管罐排沙，松手接收顶部同色沙，所有管罐单色满罐即可通关。校准页隐藏自动演示和道具，记录只保存在本页内存；离开前请导出 `sand-human-pressure.json`，不会自动上传。

本仓库仅包含公开可玩的HTML、流程所需的本地进度JavaScript、样例关卡JSON与本说明，不包含私有源码历史、研究报告或玩家记录。`index.html` 与 `SandAround.html` 为相同的自包含游戏，后者供校准页加载。无需安装依赖，保留内嵌 Three.js MIT 许可。

发布方式：`main` 根目录 GitHub Pages，`.nojekyll` 禁用 Jekyll。没有性能报告回传后端。

七管包 `m3-multicolor-v1`：七彩花瓣/交错彩带，两档容量共4个已独立回放验证的候选；未做真人难度校准。导出 `sand-human-multicolor.json`，记录仍仅在页内存。

小容量包 `m3-multicolor-v2` 使用6500带容量，保留7管图案/每管沙量。满带暂停新增排沙，现有颜色可回收或已有落沙在途时继续运行；满带且无接收机会才失败。导出 `sand-human-multicolor-v2.json`，记录含游戏版本。旧三个包保留。

10关连续试玩由3关三管热身和7关七管图案组成，保留各关原图案、容量与满带回收规则。通关后按“下一关”继续，也可重试或重玩已解锁关卡。进度和尝试记录只保存在本机浏览器，离开后未完成关卡从头开始；存储受限时页面会提示。导出`sand-sequence-10-results.json`可带走通关、失败、主动重试和中断记录，以及可选的节奏反馈，不会自动上传。关卡安排是节奏试验，不是已校准难度分级。旧六个校准包保留。

触摸修复v15：游戏区禁止长按文字选择和原生菜单，并在取消/失焦时停止排沙；满带只空出少量位置时，排沙在各列之间轮转，避免反复消耗左侧列。原关卡/容量保持。10关原版进度可迁移，已通关关卡和历史尝试保留，当前未完成关重新开始。iPhone原生弹窗仍需同浏览器实机复核。

[五幅新景 · 新5关连续试玩](https://ihonk.github.io/sand-around-play/sequence-play.html?pack=diverse)

积木阶梯、星环拱桥、水晶菱镜、绽放折扇、流沙沙漏，均为7管/6500带容量/v15。原10关与旧进度保留；新5关独立保存，导出`sand-sequence-5-results.json`，不会自动上传。新图案已通过程序找解和独立输入回放，真人难度与节奏尚待试玩。

[交错织色 · 3关连续试玩](https://ihonk.github.io/sand-around-play/sequence-play.html?pack=interleave)

新增回环织带、交叠菱格、穿梭锦纹，同一瓶里颜色会在不同高度重复出现。仍为7管/6500容量/v15，已取得独立通关回放证据。原10关和五幅新景保留；新3关独立存档，导出`sand-sequence-interleave-results.json`，不自动上传。新图案真人难度与节奏待试玩。
