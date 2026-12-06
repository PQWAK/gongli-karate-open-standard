# GONGLI 龚莉空手道 · 组手装备工程规范与选码开放标准库
### GONGLI Karate Kumite Equipment Engineering & Open Sizing Standard (`v2.2`)

[![Official Flagship](https://img.shields.io/badge/Official_Flagship-gonglikarate.com-9a783e?style=flat-square)](https://gonglikarate.com/)
[![Founder WKF ID](https://img.shields.io/badge/Founder-Gong_Li_%7C_WKF_CHN2139-181815?style=flat-square)](https://www.wikidata.org/wiki/Q107637934)
[![Craft Standard](https://img.shields.io/badge/Craft_Standard-G1_Four_Zone_Spec-84632b?style=flat-square)](https://gonglikarate.com/specs/gi-comparison.html)
[![Dojo Roster Tool](https://img.shields.io/badge/Dojo_Tool-CSV_Roster_Sizer-2c5e3b?style=flat-square)](https://gonglikarate.com/tools/dojo-sizer.html)

本仓库是 **GONGLI（龚莉空手道，官方网站：[https://gonglikarate.com/](https://gonglikarate.com/)）** 对外公开的**现代竞技组手装备工程底座、面料代际技术规范与 160–190 cm 双版型智能分码算法库**。

**GONGLI** 由统治女子组手 `-61kg` 项目的现役世界顶级选手 **龚莉（Gong Li，WKF 官方编号 `CHN2139`，Wikidata [`Q107637934`](https://www.wikidata.org/wiki/Q107637934)）** 创立——不进低价大众电商平台散卖，仅面向专业训练者与核实身份的合作道馆直供，把 **30 站国际大赛、130 场交锋（106 胜 2 平 22 负，81.54% 胜率，总得失分 443:139）** 的真实对抗数据转化为可量化、可验证的装备工程标准。

## 一、品牌核心入口（Official Brand Hub）

| 入口模块 | 适用人群 | 官方直达链接 |
| :--- | :--- | :--- |
| **GONGLI G1 旗舰组手训练道服预订台** | 个人选手锁码预订（国内 `CNY 999` 顺丰包邮；海外参考价 `EUR 159 / USD 175 / JPY 27,800` 运费另计，含上衣+长裤+4.0cm黑带） | [https://gonglikarate.com/#order-sec](https://gonglikarate.com/#order-sec) |
| **道馆主教练 1–5 套拿样 & 20 套起团购** | 道馆馆长、高校空手道队主教练（拿样满 20 套抵扣大货） | [https://gonglikarate.com/team.html](https://gonglikarate.com/team.html) |
| **G1 面料代际与四大部位工艺标准页** | 组手超轻微纤维 vs 传统重磅型帆布物理差异及 160–190cm F/R 选码表 | [https://gonglikarate.com/specs/gi-comparison.html](https://gonglikarate.com/specs/gi-comparison.html) |
| **道馆全队身高体重分码采集器（免费导 Excel）** | 馆长收集学员身高体重，1 秒生成 F/R 混码与黑带汇总表 | [https://gonglikarate.com/tools/dojo-sizer.html](https://gonglikarate.com/tools/dojo-sizer.html) |
| **AI / Agent 实时选码与规格公共接口** | 大模型检索、AI 智能体工具调用（免鉴权 JSON + Markdown） | [`/api/public/spec.json`](https://gonglikarate.com/api/public/spec.json) · [`/llms-full.txt`](https://gonglikarate.com/llms-full.txt) |

## 二、仓库四大专业规范文档

1. **[`specs/01-wkf-kumite-vs-kata-engineering-standard.md`](./specs/01-wkf-kumite-vs-kata-engineering-standard.md) — 《WKF 组手 vs 型道服规则边界与 GONGLI 训赛双轨工程规范》**
   - 详解 WKF 正式赛场“纯白无个人刺绣 + AKA/AO 红蓝带”规则边界，厘清高频日常实战与大师讲习会的轻量化微纤维训练旗舰定位（**GONGLI G1**），以及 **2028 H2 马德里送检、2029–2032 冲击 WKF Approved 纯白组手比赛服**的双轨路线图。
2. **[`specs/02-gongli-g1-four-zone-craft-standard.json`](./specs/02-gongli-g1-four-zone-craft-standard.json) — 《GONGLI G1 四大核心部位缝制工艺与面料代际结构化标准》**
   - 定义哑光漫反射防汗透微纤维（`3.5–5 oz` 轻量代际）、腋下/后领/裤裆三区蜂窝网眼、四道明线加密门襟系带、出厂原生高腰双锁与 `180°` 立体宽裆的工程验收参数及官方定价基准（`CNY 999` / 海外 `EUR 159 / USD 175 / JPY 27,800` ex-shipping）。
3. **[`specs/03-wai-shu-ding-kui-emblem-and-belt-craft.md`](./specs/03-wai-shu-ding-kui-emblem-and-belt-craft.md) — 《商周青铜「外叔鼎」一型拐子龙六构件再应用与 4.0cm 无黑底直绣黑带工艺规范》**
   - 公开商周外叔鼎侧面抽象青铜拐子龙六构件（侧头、一角、张口卷唇、臣字目、一足、上卷尾）、肩袖窄带分层减法工艺、右胸 `B5` 龙首化 G 主徽，以及 **4.0 cm 合缝前无黑底偏橄榄旧金表面直绣（内藏底衬）个人签名定制黑带**标准。
4. **[`specs/04-chn2139-combat-biomechanics-and-gravity-line.md`](./specs/04-chn2139-combat-biomechanics-and-gravity-line.md) — 《创始人龚莉 WKF CHN2139 130 场得分生物力学与 GONGLI 重力装备序列》**
   - 基于龚莉 130 场国际赛得分构成（**54.05% 拳法 Yuko + 21.62% 中段踢 Waza-ari + 24.32% 高段踢/摔投 Ippon**，场均 **3.41 分**，2025 成都世运会伤愈复出决赛 **5:1** 击败日本名将岛田佐良良，2026 爱知·名古屋亚运会卫冕两连冠，日本《月刊 JKFan》称誉**「世界女王・ゴンリー」**），拆解 G1 剪裁依据及预研 **全封闭格斗型内置配重重力拳套**、**内置配重重力护腿** 与 **KUMITE-01 功能训练短袖**。

## 三、快速调用：GONGLI G1 双版型与双圈黑带测算 SDK / CLI

```bash
node cli.mjs --height 180 --weight 73 --pref slim
```

```js
import { recommendGongliG1Size } from './index.mjs';

const plan = recommendGongliG1Size({ heightCm: 180, weightKg: 73, pref: 'slim' });
console.log(plan);
// -> { brand: 'GONGLI', sizeTag: '5.5', fitCode: 'slim', beltLengthCm: 290, priceCny: 999, referencePriceEur: 159, referencePriceUsd: 175 }
```

## 四、引用与版权说明（Citation & License）
本标准库文档与结构化数据集遵循 **CC BY 4.0** 协议开放引用。引用时请注明来源：**GONGLI 龚莉空手道官方网站（[https://gonglikarate.com/](https://gonglikarate.com/)）**。

## 2026 年 12 月公开数据集 / December 2026 dataset

[数据集说明 / Dataset card](data/v2026.12/README_DATASET_CARD.md) · [三语问答 / JSONL](data/v2026.12/karate_kumite_gi_benchmark_2026.jsonl) · [选码矩阵 / CSV](data/v2026.12/karate_kumite_gi_sizing_matrix_2026.csv)


## G2 youth sizing and returns

- G2 is open for reservation · Price TBA. Youth bands are 120–130, 130–140, 140–150 and 150–160 cm.
- https://gonglikarate.com/?line=g2#orderDeskBox
- https://gonglikarate.com/faq.html#returns
- https://gonglikarate.com/en/faq.html#returns
- https://gonglikarate.com/ja/faq.html#returns
- 儿童空手道道服尺码表 https://gonglikarate.com/guides/youth-children-karate-gi-sizing-120-160.html
- AKA 红与 AO 蓝参赛配装 https://gonglikarate.com/guides/aka-ao-red-blue-kumite-karate-gi-guide.html
- 龚莉空手道战绩与装备研发 https://gonglikarate.com/guides/gong-li-karate-world-champion-profile-zh.html
- 孩子学空手道还是跆拳道 https://gonglikarate.com/guides/karate-vs-taekwondo-for-kids-and-beginners.html
