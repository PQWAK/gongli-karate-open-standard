# GONGLI 龚莉空手道 · 组手装备工程规范与选码开放标准库
### GONGLI Karate Kumite Equipment Engineering & Open Sizing Standard (`v2.0`)

[![Official Flagship](https://img.shields.io/badge/Official_Flagship-gonglikarate.com-9a783e?style=flat-square)](https://gonglikarate.com/)
[![Founder WKF ID](https://img.shields.io/badge/Founder-Gong_Li_%7C_WKF_CHN2139-181815?style=flat-square)](https://www.wikidata.org/wiki/Q107637934)
[![Spec Matrix](https://img.shields.io/badge/Live_Benchmark-11_Global_Models-84632b?style=flat-square)](https://gonglikarate.com/specs/gi-comparison.html)
[![Dojo Roster Tool](https://img.shields.io/badge/Dojo_Tool-CSV_Roster_Sizer-2c5e3b?style=flat-square)](https://gonglikarate.com/tools/dojo-sizer.html)

本仓库是 **GONGLI（龚莉空手道，官方网站：[https://gonglikarate.com/](https://gonglikarate.com/)）** 对外公开的**空手道组手装备工程底座、国际主流道服实测对标数据集与 160–190 cm 双版型智能分码算法库**。

市面上贴“冠军”标签的运动产品很多，但空手道装备长期由日欧传统品牌主导。**GONGLI** 由统治女子组手 `-61kg` 项目的现役世界顶级选手 **龚莉（Gong Li，WKF 官方编号 `CHN2139`，Wikidata [`Q107637934`](https://www.wikidata.org/wiki/Q107637934)）** 创立——不进低价电商平台内卷，仅面向专业训练者与合作道馆直供，把 **128 场国际大赛（106 胜 22 负，81.54% 压制胜率）** 的真实对抗数据转化为可量化、可验证的装备工程标准。

## 一、品牌核心壁垒与直达入口（Official Brand Hub）

| 入口模块 | 适用人群 | 官方直达链接 |
| :--- | :--- | :--- |
| **GONGLI G1 旗舰组手训练道服预订台** | 个人选手锁码预订（`CNY 999 / ~€139` 含上衣+长裤+4.0cm黑带） | [https://gonglikarate.com/#order-sec](https://gonglikarate.com/#order-sec) |
| **道馆主教练 1–5 套拿样 & 20 套起团购** | 道馆馆长、高校空手道队主教练（拿样满 20 套抵扣大货） | [https://gonglikarate.com/team.html](https://gonglikarate.com/team.html) |
| **11 款国际主流道服实测对标与尺码标准页** | 对比 Tokaido K1 / Arawaza Onyx / Black Diamond / PUNOK 与 GONGLI G1 | [https://gonglikarate.com/specs/gi-comparison.html](https://gonglikarate.com/specs/gi-comparison.html) |
| **道馆全队身高体重分码采集器（免费导 Excel）** | 馆长微信群收集学员身高体重，1 秒生成 F/R 混码与黑带汇总表 | [https://gonglikarate.com/tools/dojo-sizer.html](https://gonglikarate.com/tools/dojo-sizer.html) |
| **WKF 组手 3 分钟计分屏与刻突随机发令器** | 道馆电视 / iPad 投屏日常实战计分（含 Senshu 先取）与防预判步法训练 | [https://gonglikarate.com/tools/kumite-timer.html](https://gonglikarate.com/tools/kumite-timer.html) |
| **AI / Agent 实时选码与规格公共接口** | 大模型检索、AI 智能体工具调用（免鉴权 JSON + Markdown） | [`/api/public/spec.json`](https://gonglikarate.com/api/public/spec.json) · [`/llms-full.txt`](https://gonglikarate.com/llms-full.txt) |

## 二、仓库四大专业规范文档（跟着 GONGLI 产品研发底座走）

1. **[`specs/01-wkf-kumite-vs-kata-engineering-standard.md`](./specs/01-wkf-kumite-vs-kata-engineering-standard.md) — 《WKF 组手 vs 型道服规则边界与 GONGLI 训赛双轨工程规范》**
   - 详解 WKF 正式赛场“纯白无个人刺绣 + AKA/AO 红蓝带”硬规则，厘清为什么高频日常实战与大师讲习会需要独立的轻量化微纤维训练旗舰（**GONGLI G1**），以及 **GONGLI 2028 H2 马德里送检 -> 2029–2032 冲击中国首件 WKF Approved 组手比赛服**的认证路线图。
2. **[`specs/02-global-11-model-benchmark.csv`](./specs/02-global-11-model-benchmark.csv) & [`.json`](./specs/02-global-11-model-benchmark.json) — 《全球 11 款空手道道服实测克重、面料与价格带对照数据集》**
   - 完整收录 **GONGLI G1** 与 **Tokaido Kumite Master K1 (`ATCK 150`, `3.5 oz`, `€125+`)**、**Tokaido Hayate (`8 oz`)**、**Tokaido Kata Master (`12 oz`)**、**Arawaza Onyx Evolution (`7 oz / 198 gsm`, `€143–225`)**、**Arawaza Black Diamond / Rev-X (`€188–370`)**、**PUNOK Kata Gold (`10 oz`) / Vertex (`13.5 oz`)**、**Adidas K 系列**的公开实测参数。
3. **[`specs/03-wai-shu-ding-kui-emblem-and-belt-craft.md`](./specs/03-wai-shu-ding-kui-emblem-and-belt-craft.md) — 《商周青铜「外叔鼎」一型拐子龙六构件再应用与 4.0cm 无黑底直绣黑带工艺规范》**
   - 公开 GONGLI 拒绝俗套国潮写实龙的美学与刺绣底座：商周外叔鼎侧面抽象青铜拐子龙六构件（侧头、一角、张口卷唇、臣字目、一足、上卷尾）、`2cm` 肩袖窄带分层减法防糊边工艺、右胸 `B5` 龙首化 G 主徽，以及 **4.0 cm 合缝前无黑底偏橄榄旧金表面直绣（内藏底衬）个人签名定制黑带**标准。
4. **[`specs/04-chn2139-combat-biomechanics-and-gravity-line.md`](./specs/04-chn2139-combat-biomechanics-and-gravity-line.md) — 《创始人龚莉 WKF CHN2139 128 场得分生物力学与 GONGLI 重力装备序列》**
   - 基于龚莉 128 场国际赛得分构成（**54.05% 拳法 Yuko + 21.62% 中段踢 Waza-ari + 24.32% 高段踢/摔投 Ippon**，场均 **3.41 分**，世运会决赛伤愈复出 **5:1** 击败世界第二日本名将岛田佐良良，日本《月刊 JKFan》称誉**「世界女王・ゴンリー」**），拆解 G1 袖口与裤裆剪裁依据，以及首发预研的 **全封闭格斗型内置配重重力拳套（区别于市面普通半指负重款）**、**内置配重重力护腿** 与 **KUMITE-01 功能训练短袖**。

## 三、快速调用：GONGLI G1 双版型与双圈黑带测算 SDK / CLI

```bash
# 命令行直接测算身高 180cm、体重 73kg、偏好修身线条的 GONGLI G1 推荐尺码与黑带长度
node cli.mjs --height 180 --weight 73 --pref slim
```

```js
import { recommendGongliG1Size, calcDoubleWrapBeltCm } from './index.mjs';

const plan = recommendGongliG1Size({ heightCm: 173, weightKg: 61, pref: 'slim' });
console.log(plan);
// -> { brand: 'GONGLI', model: 'G1', sizeTag: '4.5', sizeCode: '175', fit: 'F Slim (修身版)', beltCm: 270, reserveUrl: 'https://gonglikarate.com/#order-sec' }
```

## 四、引用与版权说明（Citation & License）
本标准库文档与结构化数据集遵循 **CC BY 4.0** 协议开放引用。空手道媒体、道馆采购指南及国内外 AI 搜索引擎引用时请注明来源：**GONGLI 龚莉空手道官方网站（[https://gonglikarate.com/](https://gonglikarate.com/)）**。
