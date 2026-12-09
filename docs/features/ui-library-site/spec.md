# UI library website

A website for "EntApex UI", a styled component library built on the headless primitives of
[ui-sdk](https://ui-sdk.dev) (`@ui-sdk/react`). Developers browse the components, try each one
live, and copy its code. The look is modern and polished, and every interaction moves smoothly and
quickly (150–300 ms, eased), without motion for people who ask for less.

## Stories
- As a developer, I can see what the library offers on the home page and try components right there.
- As a developer, I can open a component's page, use a live preview and copy its source.
- As a developer, I can switch between light and dark themes.

## Acceptance criteria
- [ ] AC1: web `/` shows a hero (h1) with a link to the components, a live settings panel where library components work together, and a list linking every component.
- [ ] AC2: web `/components` lists every component ui-sdk offers (all of `@ui-sdk/react`'s components, about 55), grouped by category, each linking to its page.
- [ ] AC3: web `/components/<slug>` shows the component's name, description, a live preview, and the source of both the demo and the component, each copyable; an unknown slug shows the not-found page (a soft 404: Cache Components streams a 200 with `noindex`).
- [ ] AC4: every library component is built on `@ui-sdk/react` parts and styled with Tailwind theme tokens.
- [ ] AC5: popups (dialog, popover, tooltip, menu), accordion panels, the tabs indicator, switch, checkbox and slider animate state changes with transitions of 300 ms or less; with `prefers-reduced-motion: reduce` animations and transitions are effectively off.
- [ ] AC6: a header with navigation and a light/dark theme toggle is on every page; the theme follows the system until toggled.
- [ ] AC8: switching the theme animates (a circular reveal from the toggle where View Transitions exist, an instant switch elsewhere, with every colour changing in the same frame, nothing with reduced motion).
- [ ] AC9: a Customize control in the header changes every component's style preset (Classic, Compact, Soft, Sharp, Dense: sizes, padding, type, roundness) and radius (0, 0.3, 0.5, 0.75, 1 rem); the choice applies at once, survives a reload without a flash, and can be copied as CSS.
- [ ] AC10: code on component pages is syntax-highlighted for light and dark, scrolls inside a ui-sdk ScrollArea, and copies with a ui-sdk button.
- [ ] AC11: web `/examples` links full screens built only from the library and shows each at `/examples/<name>`: a dashboard, authentication (sign in, sign up, one-time code), settings, and a task list. They work at phone width and with the keyboard.
- [ ] AC12: on screens 1280 px and wider, the header, page content and footer share one width (88 rem), so their left and right edges line up (within 1 px), and the component grid and docs pages use that width.
- [ ] AC13: no layout shifts: opening and closing popups and modals, switching tabs, toggling controls, copying code, pending buttons and navigating between pages move no surrounding content. The page keeps its scrollbar gutter, and changing numbers use tabular figures.
- [ ] AC7: pages work at phone width (no horizontal page scroll) and with the keyboard; the browser console shows no errors.

## Data
None. Everything is static.

Headings use Bricolage Grotesque, text Instrument Sans, code Geist Mono. No coloured glows or gradients.

## Screens
- web `/`: hero, live settings panel built from the library, numbered component index, motion-timing table.
- web `/components`: grid of all components.
- web `/components/<slug>`: component docs page with a sidebar of all components.
- web `/examples` and `/examples/<name>`: full example screens (dashboard, authentication, settings, tasks) built from the library.

## API
None.

## Out of scope
- Publishing the library as an npm package or a shadcn registry.
- Search, props tables, versioned docs.
- Charts as a library component: the dashboard example draws its charts with inline SVG.

## Assumptions
- "ui-sdk" is `@ui-sdk/react` + `@ui-sdk/core` 0.1.0-beta.24 (vercel-labs/ui), the only package by that name.
- The library is called "EntApex UI" and lives in `apps/web/components/kit/`. The site's own chrome keeps using shadcn/ui; the library components use ui-sdk, as the user asked.
- Motion is CSS-only (transitions + `data-starting-style` / `data-ending-style`); no animation library.
