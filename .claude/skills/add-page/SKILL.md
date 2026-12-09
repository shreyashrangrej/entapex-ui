---
name: add-page
description: Add a page to the Next.js web app (apps/web). Use for new web screens, forms, or lists.
---

# Add a web page

- Routes are folders in `apps/web/app` (App Router): `app/<name>/page.tsx`. Interactive pages
  start with `"use client"`.
- The project has no backend, so keep state in the page (`useState`) or the browser.
- Build the UI from `@/components/ui` (shadcn/ui). Add components with
  `pnpm dlx shadcn@latest add <name>` inside `apps/web`.
- Link the page from `app/page.tsx` or another page.
