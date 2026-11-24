# 网站设计系统审计

日期：2026-11-23。范围：component library、design tokens、motion 规范及各页面的实际接入。**本轮只检查；唯一新增交付为本报告，未修改网站源码、token、组件或动效。**

## 结论与证据范围

当前系统是“token + UI primitive + 页面适配层 + 项目专用实现”的混合状态，尚不是可从组件库完整追溯到线上元素的单一实现。字号、玻璃材质、常规 duration 已部分统一；主要断点在适配层重复声明、局部样式覆盖 semantic token、JS 写死状态颜色，以及只共享 duration、没有共享完整 motion preset。

确认 **12 项问题：P0 0 / P1 1 / P2 10 / P3 1**。P1 为可操作文本的对比度；P2 按影响范围和后续维护风险排序。未把全部原始数值、所有旧选择器或所有未使用 token 自动算作缺陷。

证据分级：

- **R：运行时确认**。本机 in-app browser，默认桌面 1280×720、手机模拟视口 390×844；读取 DOM、computed styles，检查组件库截图、年份菜单、密码弹窗、AImpower 标签切换及 About。并非物理手机或全部浏览器测试。
- **S：源码确认**。检查入口加载顺序、规则 specificity、JS、模板、规范及 token 引用关系；报告中的行号以本轮工作区为准。压缩文件常将多条规则放在同一行，定位同时给出选择器。
- **I：源码推断待运行复验**。特别是“动画进行中切换系统 reduced-motion”情形，没有通过浏览器模拟此媒体条件；不把它写成已复现的运行结果。
- Google/Unity 未输入密码、未解密正文。本轮检查其公开的容器、deck、tab、图片加载/放大实现与 CSS；正文内部 DOM、私密交互和密文中潜在 inline style 不在运行时覆盖内。
- 静态探测：`impeccable detect --json visual-exploration` 返回 57 条候选，含重复入口、实验页和审美规则；并非 57 个确认问题。已结合代码和浏览器筛选，见末尾。

本报告不是完整 WCAG 合规或性能认证，也不提供缺乏覆盖依据的全站健康总分。实际 A11y/响应式仅检查与本次设计系统相关的状态；性能只分析动效结构，未测量帧时和低性能设备。

## 1. 当前规范及生效链

规范主文档：`docs/design-system.md:1–50`。`docs/design.md` 是早期探索记录，不能用其中 revision 3 的字体、布局决定覆盖当前主站。

```text
index.html / space.html
  tokens.css → typography.css → space/home/case 系列 CSS
  → portfolio-motion.css → opening.css → hero-stories.css
  → layout-grid.css → ui.css → site-components.css（最后加载）

system.html
  tokens.css → typography.css → system.css → ui.css → site-components.css

JS：ui-motion.js 提供 duration(role)、easing()
    页面 JS 继续持有 keyframes、delay、位移、spring 与状态生命周期
```

入口位置：`index.html:1–5,12`、`space.html:1–5,12`、`system.html:9–13,363`。两个主入口当前加载资源一致。URL 的 `v=` 数字不同不代表物理文件内容不同；本轮未将其作为版本不一致的证据。

### 追溯约定

下面代码文件路径均相对于 `visual-exploration/`。`→` 表示实际引用；`≠` 表示文档、期望组件与当前实现不同；“缺口”表示链路在该层中断。

本项目 token 多为扁平结构：例如 `--ds-control-height:40px` 已是一个有名称的设计决策，其“基础值”可以直接是 40px；不要求再凭空增加 `size-40`。颜色的基础/semantic 分层也不是强制四份变量。

## 2. 页面元素 → 共享组件 / variant → semantic token → 基础值

| 页面元素与状态 | 组件 / variant 与实际实现 | token → 基础值 | 证据与链路评价 |
| --- | --- | --- | --- |
| 主站、组件库 Secondary / 年份触发器 | `.ui-btn.ui-btn--secondary`；旧链接、Unlock 由适配器模拟 | `--ds-control-height→40px`；`--ds-type-ui→13px`；`--ds-text-secondary→#666`；`--ds-glass-surface→130° 白色半透明渐变` | `ui.css:8–53`、`site-components.css:15–16,55`、`portfolio-motion.js:3`。R：桌面 40px/13px。适配器会覆盖 primitive 的 transition，见 A02/A06。 |
| 手机密码输入、Unlock、年份触发器 | 同一职责的 mobile 尺寸 override，尚无命名的 touch variant | `--ds-icon-button-size→48px` 被同时用作表单与 filter 高度；输入字号 `--ds-type-body→16px` | `site-components.css:133,147–149`。R：真实表单 48px，组件库 Field 仍 40px/12px；A03/A11。 |
| 顶部 Private access：折叠、hover/focus、granted | 目录 `.ui-access`；主站为 `.access/#access` 独立实现 | `--ds-dark-surface→rgba(20,20,20,.77)`；`--ds-control-height→40px`；`--ds-access-width→160px` | `ui.css:84–117` 对照 `portfolio-motion.css:121–126`、`site-components.css:18–19,76`、`space.js:52–56`。目录展开固定 160px，主站 width:max-content + span max-width 160px；已解锁隐藏。 |
| 顶栏导航 / selected marker | 目录 `.ui-nav/.ui-nav__item/.ui-nav__selection`；主站 `nav a/.nav-selection` + navigation.js | 材质最终连到 `--ds-glass-*`；目录 selected `--ds-nav-selection→#dedfdfb8`；主站相同颜色写死；目录 pill=999px，主站圆角=20/14px | `ui.css:240–292`、`portfolio-motion.css:140,156–158`、`site-components.css:24–26`、`navigation.js:13–16`。R：主站 52px 高，链接 40px；A02/A03。 |
| 文本链接 / hover / focus | `.ui-link` 或 `.inline-link/.bio-*` 适配 | `--ds-type-ui→13px`；`--ds-link-decoration→#b3b3b3`；`--ds-underline-offset→5px`；hover `--ds-ink-strong→#171717` | `ui.css:120–139`、`site-components.css:27,41,74`。属于有效共享；Close 为下划线 focus 的明确例外，`case-layout.css:27–29`。 |
| Neutral chip / credential | 目录 `.ui-chip[--credential]`；首页 `.motion-tag/.hero-credentials span` | 最终适配器直接用 `--ds-paper-tint→#f4f4f3`、`--ds-text-secondary→#666`、`--ds-type-caption→12px`、space-2/5→4/10px | `ui.css:196–237`、`site-components.css:21`。原 `--ds-chip-surface/text/pad-*` 在这些匹配元素上被覆盖；A02。 |
| 年份 metadata | 目录 `.ui-chip--year`；首页仍生成 `.motion-tag` | 目录为 plain 12px/#666；首页年份继承普通 chip 背景 | `site-components.css:51`、`portfolio-motion.js:113`；与 `docs/design-system.md:26` 不符，A03。 |
| Menu / Index / Top | 目录 `.ui-icon-btn`；主站 `#tool-toggle/#tool-top` | 最终 `--ds-control-height→40px`；`--ds-glass-*`；图标 `--ds-icon-size→20px` | `ui.css:430–458` 被 `site-components.css:28,89–90` 覆盖。R：目录与主站均 40px，文档描述为 48px；A03。 |
| Archive 年份面板 / option states | `.motion-year-filter/#motion-year-options`；目录 `.d-years` 为另一个模型 | 应引用已有 `--ds-glass-popover→#fffffff2`、`--ds-shadow-popover→0 10px 35px #0000000c`；实际 literal，selected=#ededed、hover=#f4f4f4 | `portfolio-motion.css:97–107`、`system.css:662–691`。存在可复用菜单决策但未形成共享 variant，A09。 |
| Archive 项目列表 / current | 真实 `#index button`；目录 `.d-rows button` | 实际 JS current=#282828、inactive=#999；缺少 semantic token 引用。目录 current=`--ds-ink→#242424` + literal600 | `portfolio-motion.js:90–95`、`portfolio-motion.css:86`、`system.css:710–723`。R：真实 13px/400，current rgb(40,40,40)；A01/A03/A09。 |
| 首页 greeting、案例 h1 / h2 / h3 | 多个选择器适配成 Display/Heading/Subheading | display=`--ds-type-display-1→clamp(36px,3.4vw,48px)`；heading=`--ds-type-title-2→32px`；subheading=24px；heading line=1.12/1.25 | `site-components.css:4,6–8,42,68`。R：桌面 Archive h2=32px，手机 Abi h2=24px。目录 Display 的真实 leading 却是 1，见 A03。 |
| 案例正文 / supporting / caption | Reader 正文适配选择器；不是统一 `.ui-prose` | 目标 `--ds-type-body→16px`、`--ds-leading-relaxed→1.75`、`--ds-text-secondary→#666`；部分实际 body-s=14px 或 literal1.65/#252525 | `site-components.css:9,13`、`space.css:7`、`compact-products.css:1`、`ultravision.css:2–3`。适配不完整，A04。 |
| Reader 媒体宽、正文宽、标题宽 | case-layout + 项目自有 width | outer 1040px / copy660px / heading740px 在 `case-layout.css:2` 另写本地变量；`--ds-copy-width` 只部分接入 | `tokens.css:103–106`、`case-layout.css:2–25`、`aimpower.css:14,19,35`。R：AImpower正文仍 600px；A04/A09。 |
| Password dialog / Field / error | 目录 `.ui-dialog/.ui-field__input/.ui-field__error`；主站 `#password-dialog/#password/#password-error` | dialog400px、padding40px、surface #ffffffdb、field border #c9c9c9/radius4px；目录 error=`--ds-danger→#9b4938`，主站 error=#8c5949 | `ui.css:342–427`、`site-components.css:30–36,49–61`、`space.css:9`。R：field16px 对目录12px；状态链缺口见 A08。 |
| About 兴趣翻卡 | `.interest-flip` 真实共享，3 张实用 + 目录 specimen | `--ds-radius-lg→16px`；`--ds-paper-tint→#f4f4f3`；type16/13/12px；运动见下一表 | `ui.css:496–509`、`interests.js:3–22`。R：About3张；是复用较完整的一族，保留。 |
| 项目焦点卡、双/三图叠放、private preview | `.motion-card/.motion-layer` 内容 pattern，≠目录 `.ui-card` | 实际300×360坐标基底、媒体86%、radius4px；尺寸/位置由 viewport 与图片比例计算 | `portfolio-motion.js:26–70`、`portfolio-motion.css:34–39,65–94`；`system.html:247–264` 的 Used in/代码未真实指向该实现，A03。300坐标基底等可作局部计算例外。 |
| 图片放大 | `.aim-image-dialog` 与 `.private-image-dialog` 分别实现；≠密码 `.ui-dialog` | 前者94vw/max1500、背景#fafafa、backdrop#0009/blur8；后者96vw/max1800/92svh、继承通用 backdrop | `aimpower.css:92–96`、`space.css:276–279`；应成为 lightbox 家族的不同 media variant，A10。 |
| 全局叠层 | scene / reader / tools / opening | 已定义 `--ds-z-scene/copy/reader/tools/dialog/opening`；实际多写0/15/40/41/9999，链路中断 | `tokens.css:153–160`、`portfolio-motion.css:40,110–112`、`opening.css:1`。不是给每个局部 z-index 建 token；只收拢跨容器层级，A09。 |

## 3. 动效追溯：元素 → preset → 参数 → reduced-motion

**实际共享能力只有 duration(role) 与默认 easing，不存在包含 keyframes、delay、位移、spring 和 reduced-motion 策略的共享 preset 注册表。** 下表中的 preset 名称是建议语义，不是当前代码中已存在的 API。

基础时间：`tokens.css:139–151` 定义 ease-out=`cubic-bezier(.22,1,.36,1)`，micro=160、ui=220、control=350、surface=550、scene=850、cinematic=1200ms；`ui-motion.js:2–5` 仅做值读取/时间单位解析。缩短动态时长不等于所有 delay、WAAPI、requestAnimationFrame 都自动停止。

| 元素 / 建议 preset | 当前 duration、easing、delay、运动量或 spring | reduced-motion 与证据 | 判断 |
| --- | --- | --- | --- |
| Secondary / `control.feedback` | primitive：background/color/shadow350ms、translate220ms，ease-out；适配器最终 color/background220ms、无 delay，无共享 lift 幅度 | CSS 时长变1ms；主站区域 transition:none，目录全局 none；`ui.css:28–29`、`site-components.css:15,43` | duration 和 easing 有来源，属性集合被适配器改写。 |
| Access / `access.expand` | 目录 width40→160px350ms；label opacity220ms、max-width125px350ms、margin0→10px；主站无 width transition，span上限160px、颜色220ms | `ui.css:94–116,483–491`、`site-components.css:76–77`。静态 reduce 时不运动 | 同一组件的展开几何不同，不能只比较时长。 |
| 顶栏 marker / `navigation.selection` | transform/width350ms + ease-out；位移来自选中项 rect；delay0 | `site-components.css:26`、`navigation.js:13–16`；reduce 取消 CSS transition | 合理的共享时长 + 局部测量；rect 结果无需 token。 |
| Menu/Index / `popover.enter/exit` | enter550ms，x8→0px/opacity0→1；exit220ms，x0→7px、scale1→(.97,.98)；ease-out；hover等待80ms、leave宽限160ms | `space.js:303–330`：reduce 直接显示/隐藏，跳过 WAAPI；hover意图计时仍存在 | enter/exit几何、交互 delay 均未共享/记录。hover宽限属于交互策略，不应冒充动画duration。 |
| Greeting / `content.stagger` | 550ms ease-out，y10→0，delay i×100ms；inline物件350ms、y4→0，delay270+i×65ms、未指定easing→linear | `hero-stories.js:92–95`：启动时reduce则跳过；无处理中途媒体切换的取消器 | 同一批进入有 easing 缺口；A06/A07。 |
| Greeting 图片换入/换出 | 入350ms ease-out，y9→0、scale.96→1；出160ms、y0→−6、scale1→.98，easing省略→linear | `hero-stories.js:35–48`：reduce时直接切hidden；已启动WAAPI不由CSS禁令管理 | 可保留入/出不同时间，但需显式easing及切换策略。 |
| 项目说明 / `content.replace` | ghost出350ms ease-out、y−9px；新文350ms ease-out、y22→0、delay i×30ms | `portfolio-motion.js:97–122`：启动时reduce跳过；change处理只取消卡牌frame，未取消copyAnimation；I | 缺少完整共享preset与中途reduce清理。 |
| Home↔Archive / `scene.handoff` | 850ms来自scene；手写归一化指数曲线 `(1-(1+8t)e^(-8t))/(1-9e^-8)`，非默认Bezier；每卡delay=min(3,距离)×110ms；弧线x25/80px、y=75+18×距离，旋转−12/+10°；另等候330+70ms，最长约1250ms结束门控 | `portfolio-motion.js:82–88`；reduce duration0，直接目标；媒体change重置frame/位置。不是“全场景850ms完成” | 叙事转场可例外，但曲线、错峰、settle门控必须登记。 |
| Home / Archive 单项切换 / `project.focus`、`archive.orbit` | 真实弹簧：Home k165/c22、Archive k210/c25；方程隐含mass1；dt上限.032s、每帧4子步；Home精度opacity/scale .001、位置/角度.08；Archive位置.001/速度.015收敛。没有固定duration或Bezier；无定时stagger | `portfolio-motion.js:130–162,235`；reduce直接目标/速度清零。桌面可从现值重定向，手机flight期间拒绝choose(`:165`) | 正确保留连续物理行为；文档不能用 `dur-archive=350ms` 描述它。 |
| Archive叠图 / `media.stack.expand` | transform550ms ease-out、opacity350ms默认ease；静止双图±(4–7)%/±2–4°；展开pair x约±30%、triple ±42%/±6°；delay0 | `portfolio-motion.css:66–76,91–94,88`；reduce取消transition，终态仍可展开 | 产品内容比例可局部保留；opacity easing遗漏属于一致性问题。 |
| Case tabs / `tabs.change` | 选中背景/字色220ms ease-out；AImpower内容直接显示；Google内容gc-reveal320ms ease-out，map250ms ease-out，opacity.35→1/y4→0 | `site-components.css:46–48`、`google-case.css:9,12`；各case减少动效时静态。R：AImpower panel animation=none，Google仅S | 如需不同内容揭示，定义variant；普通case tab不应偶然使用250/320ms两套。 |
| About / `surface.enter` | curtain scaleX1→0、550ms ease-out；history/interests y16→0、550ms，delay180+i×100ms | `space.js:342–346`：reduce跳过WAAPI；未监听中途取消 | curtain及分组错峰应记录为页面pattern，而非新增任意通用时长。 |
| About flip / `card.flip/tilt` | CSS rotateY0↔180°350ms ease-out；pointer tilt两轴±6°，hover scale1.03；glare随坐标；perspective1100px；delay0 | `ui.css:497–509`、`interests.js:5–16`：reduce取消transition/hover scale并阻止后续tilt写入，但已有inline tilt/glare没有媒体change时reset（I） | 真共享组件；需补reduce动态切换清理与轻量替代状态。 |
| Opening / `opening.sequence`（叙事例外） | JS总时长11800ms，fade1800；正常bloom950/reveal850，skip220/450ms；CSS多段字效.33/.6/.9/1/5s等，各自曲线；不是cinematic1200ms | `opening.js:70,151–157,245`：reduce总3200ms、fade200、bloom0/reveal200；CSS隐藏粒子/模糊并保留200ms淡出(`opening.css:63`) | 有意保留语义反馈，应登记“例外”；目录“Every duration collapses”不准确。 |
| 目录 Settle / `surface.settle.demo` | 550ms ease-out，但keyframes y22→−7→0并变圆角；Replay清理timer1200ms独立写死 | `system.css:587–603`、`system.js:152–160`；reduce全局animation:none | 是单独制作的演示，不能作为上述真实场景/菜单spring的证明。 |

## 4. 按影响排序的问题与修复建议

### A01 [P1] 可操作文本沿用 muted 色，实际白底对比度不足

- **位置 / 现状（R+S）**：`portfolio-motion.js:95` 将 Archive inactive 项目名写为 #999；`portfolio-motion.css:103` 年份 option #888；顶栏链接最终也为 #888。列表是13px可操作文本，非禁用项。#999 对白为 **2.85:1**，#888 为 **3.54:1**，都低于普通文本4.5:1。#777 对白4.478:1也不能当作达到4.5。主站 Archive 面板为白色，适合直接验证；半透明顶栏则还需检查合成后的最差背景。
- **影响**：项目切换、年份筛选、导航的可读性下降；不是“刻意弱化旁图”的合法替代。
- **应使用**：普通可操作次级文本优先已有 `--ds-text-secondary→#666`（白底5.74:1），selected使用 `--ds-ink` / `--ds-ink-strong`；只有必要时再定义 `text-action-*` 状态别名。
- **建议**：将JS颜色切换改为状态类/属性驱动semantic色；逐一复核selected、hover、focus与未选中状态，不要求把所有非交互装饰灰色一律加深。修复后重新测实际背景下的对比度。

### A02 [P2] 适配器不是绑定，已成为第二套组件实现

- **位置 / 现状（R+S）**：`ui.css:8–53,196–237,430–458` 与 `site-components.css:15,21,28,46–48,89` 同时定义完整geometry、surface、type与transition。后者不仅映射旧选择器，也覆写 `.ui-btn--secondary/.ui-chip/.ui-icon-btn` 本身。Tabs只存在适配器中，`ui.css` 没有 `.ui-tab` primitive。
- **影响**：更改chip-surface/chip-text/chip-padding或icon-button尺寸时，看似有消费者但最终不生效；只复制组件库中的 ui.css 和HTML不能得到完整Tabs与最终样式。基础色/尺寸改动的影响范围不可预测。
- **应使用**：`.ui-btn--secondary`、`.ui-chip`、`.ui-icon-btn`、`.ui-tab` 各有唯一canonical recipe；旧类适配器只负责绑定该recipe，不再重新解释它。
- **建议**：后续将共同属性移到同一规则组或组件私有CSS变量契约，并把primitive最终值与旧class一起消费。尺寸/外观变体明确命名；避免再靠增加specificity或!important统一。

### A03 [P2] 组件库多处演示和元数据不能代表实际组件

- **位置 / 现状（R+S）**：
  - `system.html:235` 写“两颗48px圆按钮”，实际目录和主站由 `site-components.css:28` 覆盖为40px。
  - Field `system.css:745` 把input设12px/10px padding；实际密码输入16px，手机48px高，目录仍40px。详情预览克隆同一个被改小的节点（`system.js:176–181`），不是只对外围整体缩放。
  - Display `system.html:107–108` 声称1.12并关联 `--ds-leading-display`（1.05），真正示例 `system.css:391` leading=1；三个数值并存。
  - Archive row `system.html:257` 和 `system.css:723` 宣称600字重，实站400且色由JS决定。
  - Radius卡 `system.html:169–170` 描述input8px，但真实Field4px；示例还展示7/14px，未明确示意缩放比例。
  - `system.html:247–248` 把 `.ui-card` 标为Used in portfolio-motion.js；该JS生成 `.card.motion-card`，没有 `.ui-card`，实站也没有目录里的label。应标作reference-only或真正接入。
  - `docs/design-system.md:26` / `system.html:219` 定义年份为plain metadata，`portfolio-motion.js:113` 却仍把year生成普通 `.motion-tag` chip。
- **影响**：目录复制、规格验收和未来改版会依据错误目标；单纯“看起来接近”不足以作为共享组件证据。
- **应使用 / 建议**：生产组件的同一DOM/CSS或同一render函数生成specimen；缩放stage，不改变内部font/padding。记录真实组件variant、状态、breakpoint和源位置；对reference pattern明确标注其非生产实现。修正元数据时同步审计对应页面，不只改文字数字。

### A04 [P2] 正文 typography 与阅读宽度只部分统一

- **位置 / 现状（R+S）**：`site-components.css:9` 的正文选择器没有覆盖 `.compact-product`、`.ultra-case` 及 `.import-story>.import-paragraph` 等结构；最后一种把段落本身当作应包含子p的容器，实际匹配不到。`compact-products.css:1` 使用16px/1.65/#252525，手机Abi实际如此；Company/Steampunk导入内容段落仍受 `space.css:7` 的14px/1.65约束，而 `.note-copy>p` 简介能匹配到共享16px。AImpower `.aim-reading/.aim-copy` 保留600px（`aimpower.css:14,35`），尽管规范与目录把统一正文写为660px。Ultra Vision手机正文会降为14px（`ultravision.css:3`）。
- **影响**：统一body token改变字号时，行高、颜色、行宽及手机角色仍各自变化；跨案例阅读节奏不同，目录“same reading measure”的说法过强。
- **应使用**：正文16px/relaxed1.75/text-secondary/#666/copy-width660px；Supporting14px、Lead20–24px分别保留语义。标题宽用已有heading-width740px。
- **建议**：用body/lead/supporting/caption的显式内容角色或共享prose recipe替代不断扩张的DOM选择器清单。Company等短简介可作为Supporting例外，但要在variant和文档中确认；不要将病例图表标签、引用或项目UI截图强制变成body。600px若保留，记录为意图明确的narrow-copy variant。

### A05 [P2] 缺少完整 motion preset，duration 一致不等于动效一致

- **位置 / 现状（S）**：`ui-motion.js:2–5` 只有两个getter；位移、delay、keyframe、settle门控散布于 `space.js:303–346`、`hero-stories.js:47–48,84,94–95`、`portfolio-motion.js:82–87,119–121,137–154`。`docs/design-system.md:34–38` 只列时间档和默认easing，没有各pattern的参数契约。
- **影响**：无法从页面元素追溯到“究竟应该用哪个动效”；更改surface550ms也不会同步其hover计时、delay或spring。目录把Archive归给 `--ds-dur-archive`、Opening归给cinematic，但实际不是由它们驱动（`system.html:303,308`）。
- **应使用 / 建议**：先登记本报告第3节的少量语义preset：control反馈、popover进入/退出、content替换、navigation selection，以及独立scene/spring/flip/opening pattern。每个记录 duration或spring、easing、delay策略、位移/scale、取消方式、reduce行为、输入门控。CSS与JS共用这些决策；弹簧保留物理参数，不强行换成350ms transition。暂不为每个卡牌或每个delay另建全局token。

### A06 [P2] 同类普通交互混用默认 ease、linear 与共享曲线

- **位置 / 现状（R+S）**：`portfolio-motion.css:86` 列表color transition只有duration，浏览器显示 `color .22s`，默认ease；`:66,94` 叠图opacity也没有ease-out。`hero-stories.js:48,95` WAAPI未写easing，默认为linear，`:84`又写普通'ease-out'；其余使用共享Bezier。Google的普通panel reveal为250/320ms，AImpower无panel动画。目录的同类反馈无法表达这些差异。
- **影响**：切换、离场、hover的加减速感觉不同，且被误认为“都已经读取token”。
- **应使用 / 建议**：普通反馈明确引用 `--ds-ease-out` / `WenjiaMotion.easing()`；tab panel选择一个明确preset或命名variant。入/出时长可不同，但应有定义。Home↔Archive的轨迹曲线及真实spring属于叙事例外，不归入本项强行替换。

### A07 [P2] reduced-motion 只覆盖初始分支和CSS，不完整处理已启动动画

- **位置 / 现状（S+I）**：`site-components.css:43` 禁止CSS animation/transition，不能取消WAAPI。`portfolio-motion.js:235` 的媒体change监听重置卡牌frame，但未取消`:118–122`的copyAnimation或ghost动画；`hero-stories.js`、`space.js:342–346`无对应中途取消；`interests.js:9`阻止新的tilt写入，但没有媒体change时reset已存在的inline `--tilt-x/y/--glare`。
- **影响**：用户在已有动画中切换系统设置，可能继续看到WAAPI位移，或卡牌保持之前倾角；这是源码层面的生命周期缺口，尚未运行时复现。
- **应使用 / 建议**：每个共享preset提供reduce策略及cancel/commit-final；change时取消WAAPI、清理ghost、重置tilt/glare/velocity，并保留正确可见终态。保留必要的颜色/短opacity反馈，不把“token压到1ms”当作全部完成。Opening有200ms淡出是合理例外，应准确记载；目录 `system.html:196` 的“Every duration collapses and movement stops”需加边界说明。

### A08 [P2] 表单与按钮状态没有统一契约

- **位置 / 现状（R+S）**：目录 `.ui-field__error` 用 `--ds-danger`（`ui.css:377–380`）；主站 `#password-error` 用#8c5949（`space.css:9`），Unlocking、密码错误、网络错误共用同一个红色容器（`space.js:88–95`）。密码input没有aria-describedby指向该status，也没有失败时aria-invalid；目录Field反而有aria-describedby（`system.html:277`）。`.ui-btn` 无共享disabled/loading规则；主站靠 `space.css:2` 全局button:disabled opacity.25，目录不加载space.css。
- **影响**：用户无法稳定区分进行中、验证错误与资源错误；复制目录按钮不能保证真实禁用态。主站已有role=status与disabled逻辑是正确基础，不应删去。
- **应使用 / 建议**：Field.default/focus/invalid/disabled；Button.default/hover/focus/disabled/busy；message.info/error各自semantic色。已有danger用于错误，进行中优先中性文本；通过状态属性控制appearance和ARIA。为目录补状态specimen，并与真实密码表单同源；无需增加无实际场景的success按钮系列。

### A09 [P2] 跨页面布局、材质与状态仍存在可替换的硬编码

- **位置 / 现状（S+R）**：
  - `case-layout.css:2` 重建1040/660/740本地基础值；`--ds-heading-width`没有运行时引用。
  - `layout-grid.css:6,13–16` gap64/80/40/48px与现成space-16/17/13/14相同；桌面header93px在layout-grid与site-components重复使用。
  - `portfolio-motion.css:101` 年份浮层literal背景/边/阴影与已有popover token等值；`case-layout.css:34` 同样复制glass recipe，后由adapter覆盖。
  - `portfolio-motion.js:95` 在每次paintIndex写颜色，覆盖CSS token消费者；跨层z40/41等仍literal（见追溯表）。
- **影响**：更改全局网格、popover材质或层级时，实站仍保留旧值；源码存在“引用token但最终被覆盖”的假接入。
- **应使用 / 建议**：相同设计决定直接复用 `--ds-reading/copy/heading-width`、现有spacing、glass/popover、跨页面z角色；状态色由CSS/semantic token驱动。93px若确为全站header高度，才提升为一个header语义尺寸。不要将`calc()`视口居中、轨道索引、图片比例、SVG路径、0/1和1px结构线全量token化。

### A10 [P2] 图片放大是重复实现，但不宜直接塞进密码 Dialog variant

- **位置 / 现状（S）**：`aimpower.js:89,94–102`、`aimpower.css:92–96` 与 `private-cases.js:45,49,73–75`、`space.css:276–279` 分别定义lightbox。尺寸、backdrop、Close定位、图片滚动策略不同，未在目录中列为同一家族。目录只有Password dialog（`system.html:271`）。
- **影响**：同为“点击图片放大”的工具层，焦点、关闭、背景和手机处理需要分别维护；当前存在差异，不等于全部差异都错误。私密图片需保留解密/懒加载和大图横滚能力。
- **应使用 / 建议**：定义独立 `MediaViewer` 家族，共享modal生命周期、Close、backdrop与focus约定，按fit/scroll、caption、presentation配置variant；内容加载器留在各项目。不要求与Password Dialog共用400px宽度。保留 `space.js:251` 已有的内层dialog优先处理Escape，避免同时关掉reader。

### A11 [P2] 少数 token 发生语义错配，限制后续独立调整

- **位置 / 现状（S）**：`tokens.css:168` 的 `--ds-mobile-project-height` 以 `--ds-dialog-width`（400px）作为媒体舞台高度上限；`site-components.css:147–149` 用icon-button-size控制input/submit；`:133`又用于年份触发器。修改弹窗宽度或图标按钮大小会改变不相关的媒体布局/表单。
- **影响**：表面全部使用token，实则共享了不应共享的决策；token名字与消费语义相反。
- **应使用 / 建议**：如48px是所有touch controls共同要求，定义/命名成touch-control尺寸，再让icon/input/filter消费；舞台max-height用媒体舞台专属约束，或保留一个有说明的局部400px上限。不要仅因数字同为400/48就耦合。

### A12 [P3] 46个token无运行时引用；应分组整理，不能一律删除或强推使用

- **位置 / 现状（S）**：扫描 `visual-exploration/` 顶层全部CSS/JS/HTML（包括目录与实验页），去除CSS注释；以 `var(--ds-*)` 及 `WenjiaMotion.duration/easing` 为消费根，沿token别名依赖递归追踪。共184个唯一token，其中138个可达，**46个不可达**。`data-tokens`文字元数据和token自身声明不算运行时消费；未发现这一区域引用了不存在的 `--ds-*`。这不是浏览器逐选择器的最终覆盖率，已引用但被覆盖的token另见A02。
- **影响**：文档给出的选择看似丰富，实际存在遗留/误导；但保留刻度和兼容别名本身不是用户缺陷。
- **建议分类如下**：

| 无运行时引用的token（完整46项） | 数量 | 处理建议 |
| --- | --- | --- |
| `--ds-dur-archive`, `--ds-dur-cinematic`, `--ds-dur-menu`, `--ds-dur-nav`, `--ds-dur-reader`, `--ds-dur-transition` | 6 | 对齐真实pattern：nav/menu/reader可作为语义入口；archive spring与opening时序不能假称由duration档驱动。确认用途再接入或弃用。 |
| `--ds-ease-curtain`, `--ds-ease-in-out`, `--ds-ease-out-soft`, `--ds-ease-standard` | 4 | 两个兼容别名可留deprecated记录；另两条曲线若无真实pattern不要作为默认菜单选项。 |
| `--ds-type-body-l`, `--ds-type-display-2`, `--ds-type-display-3`, `--ds-type-micro`, `--ds-type-statement`, `--ds-type-title-1` | 6 | 规范已说明compat alias，保留合理；标记canonical replacement，不生成额外视觉角色。 |
| `--ds-accent-soft`, `--ds-accent-wash`, `--ds-border`, `--ds-surface`, `--ds-text-tertiary` | 5 | 可保留palette reserve；跨组件应优先semantic色，不能为了使用率把所有文本换到低对比tertiary。 |
| `--ds-space-7`, `--ds-space-11`, `--ds-space-12`, `--ds-space-15`, `--ds-space-19` | 5 | 完整spacing scale的合理保留；不要求每档实际用到。 |
| `--ds-heading-width`, `--ds-home-gutter`, `--ds-section-gap` | 3 | heading-width是明确迁移遗漏；其余确认全局意图，不应替代所有内容图表局部布局。 |
| `--ds-leading-display`, `--ds-leading-loose`, `--ds-weight-semibold` | 3 | Display三种leading先作决策；600当前仅以literal等出现，按角色确认是否需要。 |
| `--ds-glass-popover-border`, `--ds-glass-tint-strong`, `--ds-light-edge`, `--ds-light-surface`, `--ds-light-surface-hover`, `--ds-nav-item-color`, `--ds-shadow-button-light`, `--ds-shadow-lift` | 8 | 结合A02/A09识别应接入、重复别名或无场景reserve；不要新建更多同值surface。 |
| `--ds-z-copy`, `--ds-z-dialog`, `--ds-z-opening`, `--ds-z-reader`, `--ds-z-scene`, `--ds-z-tools` | 6 | 全局叠层已有真实literal消费者，应迁移跨层边界；局部图片stack的1/2/3不强制替换。 |

## 5. 页面与入口覆盖

| 页面 / 项目 | 实际来源与共享程度 | 本轮覆盖 |
| --- | --- | --- |
| Selected / Archive | portfolio-motion.js/css + hero-stories + navigation；adapter覆盖基础type/material，轨道/列表/年份实现仍独立 | R桌面Archive、年份展开、computed值；手机Archive与overflow。Selected动效参数S；未逐一重测滚轮/触摸及完整opening。 |
| About | space.js/css + layout-grid + adapter；interest-flip复用ui.css/interests.js | R桌面bio16px、3张flip、gap80；S交互及reduce。 |
| AImpower | aimpower.js/css + case-layout + adapter Tabs；原生项目图保持 | R桌面reader、600px正文、740px标题容器、标签与面板切换；未点击全部18面板。 |
| PomeloX | new-designs.js + space.css 的new-design-case | R桌面1040px容器，正文适配到16px/1.75；S设备组合。 |
| Lexicon、Quipu | lexicon.js / quipu.js，space.css + case-layout | R两篇桌面1040px；meta为12px合理；正文S。未将meta当成body尺寸问题。 |
| Flexi、Abi、Ariel | compact-products.js/css、ariel.js/css；未完整接入正文适配 | R桌面三篇1040px、手机Abi315px宽、正文16px/1.65、h2=24px，无阅读层横向溢出；未将图内横滚误报为页面溢出。 |
| Melodeck、Company、G-PIXEL、Steampunk | space.js projectMarkup/imported-project + note-layout | R四篇桌面1040px；Company/Steampunk导入内容段落14px/1.65；S区分其与note-copy简介。G-PIXEL路由为gpixel。 |
| Ultra Vision、Gofie | ultravision.js/css；space.js/css 的gofie-case | R桌面容器1040px；S局部type/宽度。段落首项可能为meta，不据此推断全部正文。 |
| Google、Unity | private-cases.js、google-case.js/css、space.css；同一reader与deck | R锁定入口及手机密码输入48px；私密正文仅S，未解锁/复验deck、图表或明文CSS。 |
| space.html第二入口 | 与index.html同一资源顺序及路由 | R桌面Archive15卡，年份40px；S资源清单一致。 |
| system.html | ui.css + system.css演示 + adapter；40项、184 token | R桌面/手机、computed、截图；未遍历所有详情dialog。 |
| motion-study.html / index-v3.html | 独立实验，motion-study.js / app.js 等；非正式路由 | S：前者仍用1350/2100ms、950ms、150+i×140ms及独立曲线（motion-study.js:60–68）。作为历史实验保留可接受，建议文档明确其非canonical状态，不要求同步重构。 |
| style.css、personal.css、revision.css等历史文件 | 不属于上述主入口的当前加载链 | 纳入静态引用扫描，但不将其中的每条literal声明算成线上缺陷；迁移前先确定是否仍有独立入口消费者。 |

## 6. 例外登记：哪些数值不应机械 token 化

| 例外 | 位置 | 原因 / 边界 |
| --- | --- | --- |
| 图片比例、卡牌坐标基底、轨道三角函数、当前项测量 | portfolio-motion.js:39–70,90–94；navigation.js:13–16 | 300×360、radius/theta、naturalWidth/Height、rect差值服务于几何算法；保留局部常量和注释。最终跨页尺寸/品牌状态色不是算法常量。 |
| 弹簧积分/精度 | portfolio-motion.js:136–154 | dt、四子步、收敛容差是数值稳定性参数；不做CSS设计token。k/c/mass与输入门控是可感知的motion决策，应进入pattern配置/文档。 |
| AImpower绿色、Google四色、Abi传感/系统图、Ariel蓝色 | aimpower.css:1、google-case.css、compact-products.css:17以后、ariel.css:1 | 是被展示项目的品牌/数据/原型内容；不能套成作品集accent。可在各case局部用变量，但不强行升级为全局semantic。 |
| SVG连线、图表节点、产品设备布局、图像裁切 | compact-products.css、ariel.css、google-case.css；Lexicon右裁3.2% | 需保持研究图及素材原意、设备比例和既有用户决定；不以raw px数量判定设计系统失败。 |
| 名词/物件个性、开屏语义字效 | hero-stories.css:23–44、opening.js/css | 有明确叙事目的且当前规范允许；保留独立timeline。仍需登记reduce、停止、可跳过、焦点行为；不应推广成普通button动效。 |
| 目录小模型、缩放轨道、固定演示进度 | system.css的.d-*；system.html演示图 | 为解释复杂pattern可简化；须标“illustrative”。真实按钮/Field/typography的内部属性不应悄悄改值后仍宣称production specimen。 |
| 0、1、100%、auto、transparent、1px结构线、hairline/SVG stroke | 全站 | 结构约束/绘制参数通常可保留literal。需要统一的是跨组件的边框颜色、焦点可见性及surface层级。 |
| timeout并非全是motion | hero-stories.js:74；system.js:16；space.js:326–330 | 1800ms资源兜底、1500mstoast可读时间、80/160ms悬停意图分别是资源/信息/交互策略；不能简单改成duration token。1200ms replay清理则应随真实animation完成。 |

## 7. 静态检测的采纳与排除

- 本轮探测57条：low-contrast27、undersized-ui-text12及其他18条。index/space重复，index-v3为实验；按规则条数不能代表生产缺陷数量。
- 采纳：#888/#999等低对比候选，经主站computed值和白底计算确认，归A01。部分目录8px是缩小的reader模型，不据此断言真实reader为8px。
- 不采纳为本轮缺陷：hero-spring/bounce建议、opening的gradient-text/glow/halo、字体流行度、eyebrow审美禁令。用户已批准语义开屏与物件个性；这些候选不构成组件接入失败，更不能据此修改设计。
- 检测没有输出不意味着完整接入：它无法充分识别site-components覆盖、JS inline颜色、spring参数和未消费token，相关结论来自人工追溯。

## 8. 建议后续修复顺序与验收

1. **P1可读性（A01）**：先处理真实可操作文本的semantic色。验收正常/hover/focus/current在实际背景中的对比度，不能只对token色卡测量。
2. **组件唯一来源（A02/A03/A08/A10）**：定最终variant和状态，收拢primitive与adapter，目录直接使用生产实例。保留reader、加密、项目内容的职责边界；不把所有dialog或所有卡片合并成一个过载组件。
3. **版式与语义（A04/A09/A11）**：以正文、导航、菜单、表单、全局layer为优先；替换可确认同义的literal，登记narrow-copy与内容图例外。
4. **完整动效契约（A05/A06/A07）**：先把第3节整理为preset与pattern清单，再统一普通交互曲线/位移/错峰和取消行为；保留真实spring。动态切reduce、关闭reader、切页及resize都必须结束在正确状态。
5. **token生命周期（A12）**：逐项标canonical / compatibility / reserved / deprecated / pending migration。不要以“未使用=删除”或“使用率100%=完成”为验收目标。

如使用Impeccable工作流，对应可先做 `$impeccable harden`（状态/可读性）、`$impeccable extract`（共享组件与语义）、`$impeccable animate`（动效契约），最后 `$impeccable polish` 并重新审计；本轮均未执行修复。

下一轮验收应比较目录与实页的同组件computed styles、同状态截图及实际motion参数，而不是仅搜索是否出现 `var(--ds-*)`。覆盖桌面/手机、默认/hover/focus/selected/disabled/busy/error、reader开关、tabs、年份切换、正常与初始reduce及**动画中切reduce**。触摸手势和性能需单独实测，本轮手机视口检查不能替代它们。
