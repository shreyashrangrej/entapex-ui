# Plan: UI library website

Spec: ./spec.md

## Tasks
- [x] T1 (web-ui) Set up ui-sdk and motion: add `@ui-sdk/react` + `@ui-sdk/core`, import `@ui-sdk/core/layer.css` first in `globals.css`, add easing tokens and a reduced-motion rule, wrap the layout in `next-themes`' ThemeProvider, note ui-sdk in AGENTS.md. Covers AC5, AC6. Done when: `pnpm check` passes.
  - Pinned ui-sdk beta.24, `layer.css` + `ease-snappy`/`ease-spring` tokens + reduced-motion rule in `globals.css`, ThemeProvider in `layout.tsx`, AGENTS.md rule.
- [x] T2 (web-ui) Build the 10 library components in `components/kit/` on ui-sdk parts, with Tailwind token styles and transitions. Covers AC4, AC5. Done when: `pnpm check` passes.
  - `components/kit/`: button (cva variants + pending spinner), switch, checkbox, slider, tabs (gliding indicator, sliding panels), accordion, dialog, popover, tooltip, menu; `KitProps` narrows className/children.
- [x] T3 (web-ui) Write one demo per component in `components/demos/` and a registry in `lib/registry.ts`. Covers AC2, AC3. Done when: `pnpm check` passes.
  - 10 demos in `components/demos/`, `lib/registry.ts`; Biome told that kit `Switch`/`Checkbox` are label controls.
- [x] T4 (web-ui) Site header (nav + theme toggle) and the home page (hero, live product panel, component index, motion table). Covers AC1, AC6, AC7. Done when: `pnpm check` passes.
  - Changed mid-build at the user's request ("modern, not AI slop"; name "EntApex UI"): dropped the gradient/glow hero, pill badge and icon-feature trio for a live settings panel built from the kit, a numbered component index and a motion-timing table. Added header, footer, theme toggle, copy button.
- [x] T5 (web-ui) `/components` index and `/components/[slug]` docs pages (sidebar, preview, source, 404). Covers AC2, AC3, AC7. Done when: `pnpm check` and `pnpm build` pass.
  - `/components` (2-column live card grid, sidebar nav) and `/components/[slug]` (preview, Usage/Component source tabs with copy, prev/next). `cacheComponents` is on, so no `dynamicParams`: unknown slugs hit `notFound()`, the source read is `"use cache"`, and `loading.tsx` gives params a Suspense boundary.
- [ ] T6 (qa) Update `e2e/` for the new pages and run them. Covers AC1–AC3, AC7. Done when: `pnpm e2e` passes.

## Verification
| Criterion | How it is checked |
| --- | --- |
| AC1 | e2e: home has h1, link to components, showcase switch toggles |
| AC2 | e2e: `/components` has 10 component links |
| AC3 | e2e: `/components/dialog` opens the dialog and shows source; `/components/nope` is 404 |
| AC4 | read `components/kit/*`: each imports `@ui-sdk/react/*` |
| AC5 | read kit classes (durations ≤ 300 ms); `globals.css` reduced-motion rule |
| AC6 | e2e/manual: toggle sets `.dark` on `<html>` |
| AC7 | e2e at 375 px width: `scrollWidth <= innerWidth`; no `pageerror` |

## Risks
- ui-sdk is a beta (0.1.0-beta.24); APIs may change between betas, so the version is pinned.
