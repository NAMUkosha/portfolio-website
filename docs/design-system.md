# Wenjia Space component system v2

The component catalogue is `visual-exploration/system.html`. It runs the same CSS primitives and tokens as the portfolio. Implementation values belong to `tokens.css`; primitive classes to `ui.css`; legacy page selectors bind through `site-components.css`. JavaScript motion reads computed CSS tokens through `ui-motion.js`.

## Typography

| Role | Size | Use |
| --- | --- | --- |
| Display | fluid 36–48px | Homepage, case openings |
| Heading | 32px | Case sections and dialogs |
| Subheading | 24px | Section subdivisions |
| Lead | fluid 20–24px | Introductions |
| Body | 16px | Case and biography reading |
| Supporting | 14px | Supporting copy |
| Interface | 13px | Navigation, buttons, tabs, links |
| Caption | 12px | Metadata, chips, captions |

Existing display/title/micro token names that resolve to the same values are compatibility aliases, not additional type styles. Do not introduce another visually indistinguishable role. The opening dedication has its own responsive narrative type token; the lettering inside supplied project images retains its intentional identity.

## Components

- **Copy email**: a native button using the existing Secondary action or text-link treatment. Set `data-copy-email` to the actual address. The shared clipboard handler preserves the pressed state and displays no extra feedback.
- **Secondary**: one light glass action, for both links and buttons. Replaces `ui-btn--light` and `ui-btn--glass`; use `ui-btn ui-btn--secondary`. Height 40px; type 13px.
- **Main navigation**: use `ui-nav ui-nav--stretch` with `ui-nav__item` links and `aria-current="page"` on the current destination. `navigation.js` positions the decorative selection from the active link's measured bounds. The stretch variant gives each destination equal space below 701px.
- **Text link**: one understated underlined action. No arrow suffix.
- **Neutral chip**: one flat rounded pill for credentials and disciplines. A year is plain metadata. No separate credential or badge surface.
- **Floating surface**: one glass recipe shared by navigation, action controls and floating menus. Modal backdrop remains a distinct functional overlay.
- **Tabs**: one neutral selected-state treatment for case tabs, with each owning tablist retaining its keyboard and selection logic.
- **Flip card**: shared image and text faces; click or keyboard to flip, pointer tilt and glare, with reduced-motion support. Implemented in `ui.css` and `interests.js`.
- **Project cards**: the existing images, stacks, private covers and orbit behaviours remain content patterns. They are not generic button variants.

The catalogue groups states and aliases inside families, including the shared tab family. Preview miniatures may be scaled to fit the catalogue stage; detail snippets and tokens define production values.

## Motion

160ms feedback; 220ms state change; 350ms controls; 550ms surface entrance; 850ms scene transition. Generic UI uses `--ds-ease-out`. Menu entrance no longer has a separate rubber distortion. JS reads the same values with `WenjiaMotion.duration(role)` and `WenjiaMotion.easing()`.

The opening's focus choreography, object personalities and project orbit springs are deliberate narrative patterns. They respect reduced motion and do not define additional generic control styles. Spring physics remain continuous rather than being approximated by a timed CSS transition.

## Case study framework

`case-components.js` applies shared roles to the current project templates in the reader. `case-story.css` supplies the layout and type. The templates own which visual appears first, the published metadata fields, and the order of sections.

| Pattern | Current implementation |
| --- | --- |
| Project opening, metadata and ownership | `.case-opening`, `.case-title`, `.case-subtitle` and an optional `dl.case-metadata`. Supply only established facts and keep role, team and individual contribution distinct. |
| Overview / TL;DR | Use a `dl.case-summary` within `.case-overview`. Each item names its own category, such as inspiration, challenge or approach. The reader adds a decorative icon from the local Lucide set between each term and description. |
| Feature showcase | Reuse the template's `.case-chapter` / `.case-visuals`, or its existing interactive demo. |
| Design option comparison | Compose the existing paired visual layout or tabs when the reader must switch between alternate states. Use the caption for the actual trade-off. |
| Research insight and evidence | Use a chapter with the relevant visual or the existing expandable evidence disclosure. |
| User quote | Reuse `.case-quote` with a `blockquote` and attributable credit. |
| Image annotation | Keep the existing annotations within their visual, with a semantic `figcaption.case-caption` for the explanation. The caption can state that a design is redacted, data is anonymized, or values are simulated when that treatment has been verified. |
| Impact metrics | Use a definition list with `.case-metadata` for a few verified values. Include the source or period in the adjoining caption when relevant. |
| Reflection and next steps | Use an optional `section.case-reflection`, a `.case-section-label` where the existing content has one, an `h2.case-section-heading`, and paragraphs or groups with `h3` headings. A `.case-ending` paragraph can carry an optional closing line. |
| Reimagining | Use a regular `.case-chapter` with its own existing media and copy. |
| NDA notice | Use `CaseComponents.ndaNotice(copy, heading)` inside the article. The notice uses the same heading and body type as the case. State which material is withheld and describe adaptations only when verified. |
| Index and progress | Chapter buttons use headings and existing anchors in the reader. The control uses the shared icon size and hit area. The progress line tracks the reader's scroll position. |

Every project opening uses one subtitle and a reading-time row. Existing durations are preserved. Other durations estimate 220 words per minute, rounded up. The shared article grid supports a contained cover above the text or a visual below it. Use the metadata grid for role and ownership. Keyword chips are neutral. Project accents identify topical section labels and NDA headings. Metadata, notices and summary panels align with the article grid. Chapters use spacing between sections. Google and Unity display their adapted case material and complete decks alongside the NDA notice. The opening uses the existing display, caption, body and spacing tokens. `--ds-weight-bold` adds the 700-weight title and `--ds-case-metadata-column` sets the minimum desktop column width. Shared control durations and pressed colors are inherited.

## 首页与共享组件更新（revision 85）

| 页面元素 | 组件与 token 来源 | 使用方式与示例 |
| --- | --- | --- |
| Selected / Archive / About | `ui-nav--stretch` 和 `ui-nav__item`。高度 `--ds-nav-item-height → --ds-control-height → 40px`，外圆角 `--ds-nav-radius → --ds-radius-xl → 20px`，内圆角随边框和内缩计算。非选中文字 `--ds-nav-item-color → --ds-text-secondary → #666`。 | 两个主入口共用，组件库 **Navigation** 可点击切换。选中标记以 `--ds-dur-nav → --ds-dur-control → 350ms` 和 `--ds-ease-out` 移动。距离由实际链接宽度和位置计算。减少动效时直接定位。 |
| Secondary 与导航按压、键盘焦点 | 在 `ui.css` 定义按压及焦点。按压底色 `--ds-control-pressed-surface → --ds-paper-tint → #f4f4f3`，当帧应用。焦点 `--ds-focus-ring-action → 2px solid --ds-ink-mid (#555)`，间距4px。 | 组件库 **Secondary button** 和 **Navigation** 可按压及 Tab 检查。常规颜色反馈采用220ms和共享缓动。系统要求减少透明度或提高对比度时，使用白底实线边框。 |
| 首页资历、项目类型与年份 | `ui.css` 的 `ui-chip` 使用 `--ds-chip-surface → --ds-paper-tint`、`--ds-chip-text → --ds-text-secondary` 和12px caption。 `ui-chip--year` 使用透明底及等宽数字。 | 组件库 **Chips** 展示同一规则。项目年份出现在类型标签旁，以元数据样式呈现。 |
| Archive 列表与年份 | 项目名默认 `--ds-text-secondary`，居中项使用 `--ds-ink-strong → #171717`。年份浮层使用已有的 `--ds-glass-popover`、`--ds-glass-popover-border` 和 `--ds-shadow-popover`。 | **Archive row** 是列表的说明性示例。轮盘 JS 跟踪当前居中项，样式由 CSS 读取 token。 |

| 动效 | 共享来源 | 参数与减少动效 |
| --- | --- | --- |
| Greeting、个人物件故事和精选文案 | `WenjiaMotion.content()`（`ui-motion.js`）。组件库 **Content reveal** 的 Replay 直接调用同一函数。 | 默认350ms，入场8px向上至原位，退场6px向上，配合透明度。统一 `--ds-ease-out`。问候与浏览提示用550ms，分别延迟0和60ms。项目文案子项每项错开30ms，物件退场用160ms，问候离场用220ms。物件切换从当前屏幕值接续。进入减少动效时取消问候、物件和精选文案的进行中动画并应用静态终态。 |
| Selected 和 Archive 项目轨道 | `WenjiaMotion.springs` 提供对应参数，`portfolio-motion.js` 执行积分。 | Selected 刚度165、阻尼22。Archive 刚度210、阻尼25。质量隐含为1，两者都没有固定时长和延迟。首页可从当前卡片位置和速度继续响应下一步。原有开屏、物件关键帧和跨视图几何保留其叙事参数。 |

本轮对应审计 A01–A03、A05–A07 与 A09 中涉及首页及共享导航的部分。审计报告保留修改前快照，便于比较。阅读正文、表单状态和图片查看器的其余问题仍可在后续轮次按影响处理。

本机浏览器验证了1280×720与390×844视口的代表场景，包括物件键盘操作、进入精选、阅读层开关与AImpower标签、Archive年份、手机转场中切页、About、锁定的私密入口、第二主入口及组件库。另对两张实验页做了桌面加载与溢出检查。JavaScript语法和差异检查通过。使用模拟媒体条件验证了共享 preset 的时长、位移和静态分支。未在浏览器中切换系统减少动效设置，也未使用物理手机或解锁私密正文。

## 首页入口与手机精选（revision 86）

- 开屏从第一帧显示 **Skip introduction**，使用 `ui-btn ui-btn--secondary ui-btn--touch`。单击或轻点即可跳过，Tab、Enter、Space、Escape 和 E 均可操作。跳过沿用开屏离场，减少动效采用原有短淡出。关闭开屏后，焦点回到先前的控件或精选浏览入口。
- 手机精选在封面下显示 **Intro / Previous / 位置 / Next**。按钮用 `ui-btn ui-btn--quiet ui-btn--touch`，尺寸来自 `--ds-icon-button-size → 48px`，普通字号来自 `--ds-type-ui → 13px`。当前位置使用12px caption及次级文字色。首尾按钮通过 `aria-disabled` 表达边界，并保留焦点。Intro 回到首页问候，把焦点移到问候标题。切回 Selected 仍恢复上次项目位置。
- 浏览按钮调用现有 Selected spring。触控变体的按压反馈使用已有的 `--ds-control-pressed-surface`，不增加位移动效。组件库的 **Opening** 与 **Project scene** 展示对应样式。
- 实测1280×720桌面单击及键盘跳过，390×844和320px宽视口下的精选导航、项目计数、首尾边界、返回问候及 Archive 往返。手机结果来自模拟视口。

## Arrows

No decorative or diagonal arrow glyphs in website UI or catalogue controls. Previous, Next, Top, Unlock and Scroll to explore use explicit text. Async case links are cleaned without changing encrypted source data. Supplied screenshots/diagrams remain project artwork.

## Migration and validation

Main entry points, experiment entry points, case typography, shared controls, layout tokens and regular CSS transitions now consume canonical roles. Project-specific product illustrations and semantic colour inside case diagrams remain content. Maintain access encryption, routing, project interactions and the opening handoff when changing primitives.

Before accepting a change, compare actual page controls with catalogue computed styles and check desktop/mobile, reader open/close, tabs, year filter, form feedback, catalogue search/details/tokens, and reduced motion.

## Opening dedication (revision 87)

The approved opening is one line: **To the ideas that [never took the stage.]** Static pale yellow haze (`--ds-opening-haze`, opacity 0.25) and muted yellow focus corners (`--ds-opening-focus-color`) are the only accents. “To the ideas that” fades in for 450ms; the frame rests on “ideas” until 646ms, moves for 437ms, then stays while the last phrase clears for 817ms. The dedication holds for another 950ms, then fades into the greeting for 450ms: 3.30 seconds total, excluding the bounded font wait.

All production values are in the `--ds-opening-*` tokens; the **Opening** catalogue card uses the same CSS. No experiment chrome, alternate phrases, skip button, E shortcut, canvas effects, color cycling or long white bloom are loaded by the main entries. `opening:reveal` still hands off to the existing homepage entrance. Direct Archive/About/project links bypass the opening; reduced motion shows a static dedication for 700ms then a 160ms fade. Route changes, hidden pages and the watchdog release the overlay and inert background. The separate `intro-toast.html` remains an isolated comparison page.

## Selected / Archive motion alignment (revision 88)

Cross-view cards now move directly from their current geometry using the existing destination spring (Selected 165/22; Archive 210/25). The old timed arc, per-card delay and added input lock tail are removed. Archive project changes still use the continuous bounded wheel; switching view preserves the last Selected project. Copy containers no longer animate their positioning transforms or run a separate 1.6-second transition. Their children use `WenjiaMotion.content()` with the existing 350ms duration, 8px upward entrance and 30ms stagger, matching project switches. Reduced motion snaps to the destination.

## 协作光标与标记（组件库预览，2026-11-24）

组件库 Motion 分类新增 Corner selection、Ellipse annotation、Highlight swipe、Underline swipe、Wenjia cursor 与 Annotation sequence。采用 Figma 协作光标样式：彩色箭头、白色细描边和同色 Wenjia 标签，无尾迹。四种标记使用独立 SVG 图层，不更改原文内容、颜色或排版；底色划选位于文字下方。About 尚未接入，先在组件库确认样式。

`wenjia-annotations.css/js` 为可复用实现：`const guide = new WenjiaAnnotations(container); await guide.play(target, 'ellipse');`，类型支持 `box / ellipse / highlight / underline`。容器需相对定位；`clear()` 取消绘制并清除，`destroy()` 释放观察器及图层。当前版本面向不跨行目标。所有颜色、描边、角点、标签尺寸及 travel/draw/hold 节奏由 `--ds-annotation-*` 管理。

逐个 Replay 或 Play sequence 按需播放，Clear 随时中断；重复播放取消上一轮。离屏、切换标签页及窗口尺寸变化取消预览；减少动效直接展示完成态，不做空间移动。系统原生指针保持。

All annotation marks, the Wenjia pointer and its name label share `--ds-annotation-pink` (#d72f83), including sequential playback. Highlight fill keeps its existing opacity.

Selection correction: reference public Framer bundle at https://livemulticursor.framer.website/ separates measured text, annotation layers and cursors. Selection expands diagonally from top-left to bottom-right, with constant-size handles; it does not trace the rectangle perimeter. Updated library timing: travel 240ms, general draw 360ms, highlight swipe 220ms, sequence hold 400ms. Content and shared pink remain unchanged.

Abi pilots the case-story layout. Use case-summary for an optional three-part overview and case-chapter for a narrative heading with a sequence of visuals. A text-only chapter can close the case. On narrow screens the text precedes the images. Use case-quote for an attributed quotation, with an optional portrait and role. Live examples appear under Reader in system.html.

Compact case type uses Supporting (14px) for narrative and overview copy, Caption for section labels, Lead for narrative headings and Heading for the project name. The three-part overview uses a rounded glass outer container and a shared translucent copy surface. The opening dedication uses 22px maximum and 14px on mobile. Scene navigation must yield wheel and keyboard input whenever the shared reader is visible, including direct project links.

Project facts use case-facts, a wrapping definition list with compact individual metadata boxes. Include only verified metadata. Abi currently displays project type, dates and design disciplines. Tools, role and team are optional fields. case-overview wraps the TL;DR label and case-summary, with three columns on desktop and stacked groups on mobile. The copy sits directly on the shared outer surface.

The compact case opening pairs a left-aligned Display title with a muted Lead introduction constrained to 34ch. Hero height reads --ds-case-hero-height. Narrative chapters use 120px block padding (64px on mobile) and open whitespace. The summary reuses the shared glass surface, edge, blur and shadow tokens.

Case visuals use a 4:3 case-visual-frame with contain sizing and a Caption below, sharing the media column edges. Text-only closing sections stay in the left narrative column. Abi reading time is calculated from summary and narrative words at 200 words per minute, rounded up.

Google case text highlights use inline `mark` elements. Their backgrounds sweep in as the paragraph comes into view. Reduced motion uses the completed highlight.

React Bits Pro reference for a React and shadcn project with the Starter registry configured: `npx shadcn@latest add @reactbits-starter/blur-highlight-tw` and `<BlurHighlight />`. [Blur Highlight documentation](https://pro.reactbits.dev/docs/components/blur-highlight)
