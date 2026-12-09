# entapex-ui

Created with [entapex-stack](https://stack.entapex.com).

## Stack

| Part | Choice |
| --- | --- |
| Platforms | Web |
| Backend | None |
| Auth | No sign-in |
| Coding agents | Claude Code |
| Hosting | Vercel |
| Plugins | entapex, Project skills, entapex-web, entapex-git, entapex-test, entapex-release, entapex-autopilot, ponytail |
| Autonomy | Full autopilot |

## Develop

Requires Node 22+ and pnpm 12+. This project is pnpm only.

```bash
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Run every app |
| `pnpm check` | Lint and type check everything |
| `pnpm format` | Format and fix lint issues with Biome |
| `pnpm build` | Production build |
| `pnpm e2e:ui` | Browser tests in Playwright's UI: run, watch and debug each step |

## Layout

| Path | What it is |
| --- | --- |
| `apps/web` | Next.js (App Router), Tailwind and shadcn/ui on http://localhost:3000 |
| `packages/tsconfig` | Shared TypeScript settings |
| `entapex.json` | The stack you picked when the project was created |

## Deploy

Link once with `pnpm dlx vercel@latest link --cwd apps/web`, add the production values from `apps/web/.env.example` in Vercel, then `pnpm dlx vercel@latest deploy --cwd apps/web --prod`.

With entapex-release, publishing a GitHub release runs `.github/workflows/deploy-*.yml`; each file lists the secrets it needs.
