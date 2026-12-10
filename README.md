# Sand Around · 试玩

[七彩交错 · 7管4关](https://ihonk.github.io/sand-around-play/calibration-review.html?pack=multicolor)

[第二轮压力校准 · 5关](https://ihonk.github.io/sand-around-play/calibration-review.html?pack=pressure)

[普通游戏](https://ihonk.github.io/sand-around-play/) · [首轮校准 · 12关](https://ihonk.github.io/sand-around-play/calibration-review.html)

当前游戏版本 `2026-12-10-multicolor-v13`，固定关闭粒间推挤。第二轮样例包 `m3-pressure-v1`，5个候选均取得当前规则下的独立通关回放证据，真人难度尚待确认。

按住管罐排沙，松手接收顶部同色沙，所有管罐单色满罐即可通关。校准页隐藏自动演示和道具，记录只保存在本页内存；离开前请导出 `sand-human-pressure.json`，不会自动上传。

本仓库仅包含公开可玩的HTML、样例关卡JSON与本说明，不包含私有源码历史、研究报告或玩家记录。`index.html` 与 `SandAround.html` 为相同的自包含游戏，后者供校准页加载。无需安装依赖，保留内嵌 Three.js MIT 许可。

发布方式：`main` 根目录 GitHub Pages，`.nojekyll` 禁用 Jekyll。没有性能报告回传后端。

七管包 `m3-multicolor-v1`：七彩花瓣/交错彩带，两档容量共4个已独立回放验证的候选；未做真人难度校准。导出 `sand-human-multicolor.json`，记录仍仅在页内存。
