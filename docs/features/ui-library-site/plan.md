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
- [x] T8 (web-ui) Style and radius customizer (user: "option to change radius … and style (sizes and proportions), like shadcn create"): sizes, padding, type and roundness become CSS variables on `:root`, five style presets (Classic, Compact, Soft, Sharp, Dense, modelled on shadcn's Vega/Nova/Maia/Lyra/Mira descriptions) and five radii set by `data-style` / `data-radius` on `<html>`, a Customize popover in the header that persists the choice, morphs the page with a view transition and copies the CSS. Kit components read the variables. Covers AC9. Done when: `pnpm check` passes.
  - Variables and presets in `globals.css`, `lib/look.ts`, `components/customizer.tsx` in the header. The saved look is applied by an inline `<head>` script (`next/script` beforeInteractive ran after first paint under the App Router, so it flashed). Theme-reveal view-transition CSS is now scoped to `.theme-switching` so look changes keep the default cross-fade.
- [x] T9 (web-ui) Code blocks (user: "use ui-sdk for code blocks, nicely styled"): server-side syntax highlighting with shiki (light and dark themes), inside a ui-sdk ScrollArea, with a ui-sdk Button + Tooltip copy action and line numbers. Covers AC3, AC10. Done when: `pnpm check` passes.
  - `lib/highlight.ts` (shiki 4, vitesse light/dark, `"use cache"`), `components/kit/scroll-area.tsx` (moved here from batch D), `CopyButton` is a ui-sdk TooltipTrigger, CSS-counter line numbers. Registry gained Layout and Utilities categories and one file per batch (`lib/registry-batches/`) so batches T10–T13 can run in parallel without editing the same file.
- [x] T10 (web-ui) Remaining ui-sdk components, batch A (forms): password-input, number-input, otp-input, file-input, token-input, rating, label, listbox. Covers AC2, AC4. (Combobox and autocomplete moved to T11, where they were also listed; toggle is already in toggle-group.)
  - 8 kit components + demos + `lib/registry-batches/a.ts`; added `relative` positioning to `TokenInputEditor` and keyboard focus ring on `ListboxItem`; verified all 8 pages in Chromium (light, dark, 375 px).
- [x] T11 (web-ui) Batch B (pickers): combobox, autocomplete, calendar, date-input, date-picker, time-input, color-picker. Covers AC2, AC4.
  - 7 kit components + demos + `lib/registry-batches/b.ts`; added `empty:p-0` on `listEmpty` (removing blank gap when results exist), `data-selected:outline-solid` on `ColorPickerSwatchItem` and a subtle outer ring on color thumbs; verified all 7 pages in Chromium (light, dark, 375 px).
- [x] T12 (web-ui) Batch C (navigation and actions): navigation-menu, pagination, menubar, toolbar, command, trigger-menu, tree. Covers AC2, AC4.
  - 7 kit components + demos + `lib/registry-batches/c.ts`; added `empty:p-0` on `CommandEmpty` and `TriggerMenuEmpty` to remove blank gap when results exist; verified all 7 pages in Chromium (light, dark, 375 px).
- [x] T13 (web-ui) Batch D (display and layout): collapsible, separator, meter, resizable, carousel, timeline, waterfall, image-cropper, preferences. Covers AC2, AC4.
  - 9 kit components + demos + `lib/registry-batches/d.ts`; swapped Carousel demo SVGs to theme-token inline JSX (fixing dark-mode glare), added `@container` tick thinning on `WaterfallAxis` for narrow viewports and wrapping on `ResizableDemo` code; verified all 9 pages in Chromium (light, dark, 375 px).
- [x] T15 (web-ui) Big-screen shell: a `site-width` utility (88 rem) shared by the header, pages and footer, a wider components layout and a better sidebar. Covers AC12.
  - Shared `site-width` utility across header/pages/footer (0 px edge alignment at 1920/1440/375 px), sticky full-viewport scrollable sidebar `ScrollArea`, compact mobile header (`0 px` overflow at 375 px), theme-toggle instant switch (`disableTransitionOnChange`, `transition-none` on `animate-in`), registry spreads + Layout/Utilities categories, and `@custom-variant data-selected` fix in `globals.css`.
- [x] T16 (web-ui) Layout shifts: `scrollbar-gutter: stable` on `html`, tabular numbers, and fixed sizes for anything that changes while you use it (pending buttons, copy buttons, tabs, values). Measured with a layout-shift observer while interacting with every page. Covers AC13.
  - Overlay pending spinner on `Button` (0.0000 CLS), `CopyButton` rejection catch, start-aligned home hero + `min-h-52` preview panels, fixed `h-[28rem]` code block with external footnote, stable stage/demo heights (`ComponentCard`, `Preferences`, `Waterfall`, `Tree`, `FileInput`, `Tabs`, `Carousel`), `items` on `SelectDemo` (fixing SSR label mismatch), `tabular-nums` and fixed field widths; all measured under 0.01 CLS.
- [x] T17 (web-ui, delegated to Gemini 4 Neon) Example screens: `/examples` with dashboard, authentication, settings and tasks, built from `components/kit`, in `app/examples/**` and `components/examples/**` only; the header gets an Examples link. Covers AC11.
  - Redone after review (the first version read as a busy fintech template, about 10k lines): four focused screens in one file each (`components/examples/{dashboard,authentication,settings,tasks}.tsx`, about 1.5k lines in all). `/examples` redirects to the dashboard; the nav links all four. Verified the interactions in Chromium (range switch, sign-in validation → code → done, settings sections and the theme radio, task search, selection, row menu, new task and pagination) at 1440 and 375 px, light and dark, with no console errors.
- [x] T14 (qa) Update `e2e/` for the new pages and run them. Covers AC1–AC13. Done when: `pnpm e2e` passes. (Moved last so it covers T15–T17, which the user asked for during the build.)
  - Updated `apps/web/e2e/site.spec.ts` for all 54 registry slugs (covering 55 `@ui-sdk/react` primitives), soft-404 content check, named tabpanel-scoped `pre` locators, and AC9–AC13 tests (customizer, shiki code + copy, `/examples` desktop & 375 px, 1920 px edge alignment, CLS < 0.01); `pnpm e2e` (11/11), `pnpm check`, and `pnpm build` (65/65 static pages) all pass.

## Verification
| Criterion | How it is checked |
| --- | --- |
| AC1 | e2e: home has h1, link to components, showcase switch toggles |
| AC2 | e2e: `/components` links every registry slug (54, covering all 55 ui-sdk primitives) |
| AC3 | e2e: `/components/dialog` opens the dialog and shows source; `/components/nope` shows the not-found page |
| AC4 | read `components/kit/*`: each imports `@ui-sdk/react/*` |
| AC5 | read kit classes (durations ≤ 300 ms); `globals.css` reduced-motion rule |
| AC6 | e2e/manual: toggle sets `.dark` on `<html>` |
| AC7 | e2e at 375 px width: `scrollWidth <= innerWidth`; no `pageerror` |
| AC8 | e2e: toggle flips `.dark`; manual: circular reveal in Chromium |
| AC9 | e2e: choosing Compact + radius 0 sets `data-style`/`data-radius` and shrinks a button's height |
| AC10 | e2e: code block has highlighted tokens and a copy button |
| AC11 | e2e: `/examples` links each example; each renders its h2 with no `pageerror`, also at 375 px |
| AC12 | e2e at 1920 px: header pill, page main and footer left/right edges within 1 px |
| AC13 | e2e: a `layout-shift` PerformanceObserver (counting shifts after input too) sums to < 0.01 while opening a dialog, switching tabs and copying code |

## Risks
- ui-sdk is a beta (0.1.0-beta.24); APIs may change between betas, so the version is pinned.
