# Opening typography study

`../../intro-toast.html` is an isolated prototype. It is not loaded by either production entry point and does not alter the shared component catalog or tokens. Prototype values are scoped in `intro-toast.css`; migrate the approved pattern to shared tokens and document it in the component catalog only if it is integrated later.

Active fonts are stored locally with their individual OFL licenses alongside them:

- Agrave Pro Variable at weight 500 — user's chosen upright handwriting for the dedication, replacing National Park and the earlier flowing handwriting. Source: https://github.com/google/fonts/tree/main/ofl/agravepro (downloaded 2026-11-24).
- Big Shoulders Bold — condensed, assertive phrase, from the installed canvas-design font bundle.
- Gloock Regular — distinctive upright display serif for the wistful phrase, replacing Lora, from the same bundle.

The background is now a static, single-color gray-lilac radial haze (#d1c9e4 at 0.25 opacity), fading to white. Color cycling and its animation have been removed. This is quieter than the previous half-strength multicolor version and complements the bright blue-violet focus corners (#6535ff). No solid text badges are used.

Phrase order: my unfinished darlings → too feral for the brief → always the almosts → that never took the stage. The middle-length nicknames balance quick readability with a less abrupt length change into the final dedication. The almosts phrase is third. Entrance treatments move with their phrases.

The final phrase uses the existing local Google Sans font. Animation code is original vanilla JavaScript using the Web Animations API. React Bits Rotating Text (https://reactbits.dev/text-animations/rotating-text) is a visual reference; its source is not included and React is not required.

The prefix and phrase share one line and one font size, fitted together to the available width. Flip style switches between staggered letters (default, 5ms between entrances) and a whole phrase. The first three flips last 850ms (the soft-focus entrance takes 950ms), plus the stagger when enabled, with no static hold between them. The final phrase always reveals as a whole over 1900ms, from 12px blur to sharp text, accompanied by four focus corners enclosing only that phrase. It then stays visible. True Focus (https://reactbits.dev/text-animations/true-focus) is an additional visual reference; its source is not copied. Replay, pause, speed selection, individual phrase previews, and reduced motion are supported. All resources are local; no external requests are needed.

## Final-only comparison (default)

The default preview now shows only “To the ideas that never took the stage.” The original iteration variant is available with `?mode=iterations`. Both variants use quarter-strength static ambience (opacity 0.25). The default keeps the 1.9-second focus reveal plus a 0.95-second settling period (2.85 seconds total at 1×). The background stays still throughout. The flip-style selector and phrase chapter controls are hidden in final-only mode.

The blue-violet focus frame now starts visibly around “ideas”, briefly holds, then travels and widens to enclose the final phrase as that phrase resolves from blur. It is outside the clipped phrase window. Responsive refitting updates the frame's keyframes without restarting the timeline.

The fixed prefix is now “To the ideas that”, with a 450ms soft fade-in. The focus rhythm is staged: the frame stays around “ideas” until 646ms, travels to the final phrase over 437ms, and then stays still while the final phrase clears over 817ms. The text itself does not translate. The frame encloses only “never took the stage.”, leaving “that” outside. Total timing remains 2.85 seconds in final-only mode.
