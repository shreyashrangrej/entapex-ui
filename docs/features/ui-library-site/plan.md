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
- [x] T6 (web-ui) Redesign after user feedback ("don't like the navbar or the glow; more beautiful and modern, modern fonts; theme switch should transition"): floating pill navbar with active state, no coloured shadows or tinted frames, Bricolage Grotesque headings + Instrument Sans text, circular view-transition reveal on theme switch (fade fallback, none with reduced motion). Covers AC6, AC8. Done when: `pnpm check` passes.
  - Floating pill header with active link, solid buttons lose the brand-coloured shadow, the hero panel loses its tinted frame, fonts swapped in `layout.tsx` (h1–h3 use `font-heading`), theme toggle runs a 600 ms ease-in-out clip-path circle on `::view-transition-new(root)` with colour transitions paused (`.theme-switching`).
- [x] T7 (web-ui) Make the library comprehensive (user: "the overall library should feel … comprehensive"): add Input/Field, Textarea, Select, Radio group, Toggle group, Segmented control, Progress, Avatar, Alert dialog, Drawer, Toast and Hover card (22 total), grouped by category in the registry, sidebar and index. Covers AC2, AC4. Done when: `pnpm check` passes.
  - 12 kit files + demos; registry has `category` and `entry`, `byCategory` drives the sidebar, index and home list; `<Toaster />` in the root layout (client module, since its children is a render function).
- [ ] T8 (qa) Update `e2e/` for the new pages and run them. Covers AC1–AC8. Done when: `pnpm e2e` passes.

## Verification
| Criterion | How it is checked |
| --- | --- |
| AC1 | e2e: home has h1, link to components, showcase switch toggles |
| AC2 | e2e: `/components` links every registry slug (22) |
| AC3 | e2e: `/components/dialog` opens the dialog and shows source; `/components/nope` shows the not-found page |
| AC4 | read `components/kit/*`: each imports `@ui-sdk/react/*` |
| AC5 | read kit classes (durations ≤ 300 ms); `globals.css` reduced-motion rule |
| AC6 | e2e/manual: toggle sets `.dark` on `<html>` |
| AC7 | e2e at 375 px width: `scrollWidth <= innerWidth`; no `pageerror` |
| AC8 | e2e: toggle flips `.dark`; manual: circular reveal in Chromium |

## Risks
- ui-sdk is a beta (0.1.0-beta.24); APIs may change between betas, so the version is pinned.
