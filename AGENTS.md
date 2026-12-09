# entapex-ui: notes for coding agents

entapex-ui is a Turborepo created with entapex-stack. The stack choices are recorded in
`entapex.json`.

## Rules

- **pnpm only.** Never run npm, yarn or bun. Add dependencies with `pnpm add --filter <package> <dep>`.
- **shadcn/ui for web UI.** Add components with `pnpm dlx shadcn@latest add <name>` inside `apps/web`. Don't hand-write primitives that shadcn provides.
- **ui-sdk for the component library.** The library in `apps/web/components/kit` is built on
  `@ui-sdk/react` parts (pinned beta). Before using ui-sdk, read
  `apps/web/node_modules/@ui-sdk/react/docs/llms.txt` and the page of each component you use.
- Lint and format with Biome (`pnpm format`). Don't add ESLint or Prettier.
- Put code that more than one app needs in `packages/*` instead of copying it.

## Map

| Path | What it is |
| --- | --- |
| `apps/web` | Next.js (App Router), Tailwind and shadcn/ui on http://localhost:3000 |
| `packages/tsconfig` | Shared TypeScript settings |
| `entapex.json` | The stack you picked when the project was created |

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Run every app |
| `pnpm check` | Lint and type check everything |
| `pnpm format` | Format and fix lint issues with Biome |
| `pnpm build` | Production build |
| `pnpm e2e:ui` | Browser tests in Playwright's UI: run, watch and debug each step |

## Workflow

Build features in steps: spec → plan → build → verify → review. Each step writes to
`docs/features/<slug>/`, so the next one (or the next agent) can pick it up. Claude Code runs them as plugin commands (`pnpm agents:install` installs the plugins once per clone).

| Step | What it does |
| --- | --- |
| `/entapex:spec` | turn an idea or `#issue` into `docs/features/<slug>/spec.md` |
| `/entapex:plan` | turn the spec into tasks in `plan.md` |
| `/entapex:build` | do the tasks with the backend, web-ui and mobile-ui subagents |
| `/entapex:verify` | check every acceptance criterion, with evidence in `verify.md` |
| `/entapex:review` | review the change against the spec and these rules |
| `/entapex-web:design` | design rules for web pages |
| `/entapex-web:check` | open pages in a browser: console errors and screenshots |
| `/entapex-web:deploy` | deploy to the host in entapex.json (Vercel, Cloudflare Workers or Docker) |
| `/entapex-git:pr` | open a pull request with the criteria and evidence |
| `/entapex-git:review` | review a pull request and comment on GitHub |
| `/entapex-git:fix` | answer review comments |
| `/entapex-git:ci-fix` | fix failing CI |
| `/entapex-git:merge` | merge when checks pass and the autonomy level allows |
| `/entapex-test:test` | unit tests for changed code |
| `/entapex-test:e2e` | Playwright and Maestro end-to-end tests |
| `/entapex-test:coverage` | find untested code |
| `/entapex-test:flaky` | fix or quarantine flaky tests |
| `/entapex-release:release` | version, changelog, tag and a GitHub release that deploys |
| `/entapex-release:changelog` | write the changelog |
| `/entapex-release:monitor` | check a release after it ships |
| `/entapex-release:rollback` | undo a bad release |
| `/entapex-autopilot:run` | carry an issue from spec to release, within the autonomy level |
| `/entapex-autopilot:triage` | label and sort new issues |
| `/entapex-autopilot:deps` | dependency updates |
| `/entapex-autopilot:audit` | security audit |

## How to build

There is no backend: no server, database or sign-in. Everything runs in the apps. Pages and
screens live in:
   - web: `apps/web/app/<name>/page.tsx`

## Skills

Step-by-step recipes live in `.claude/skills/`. Read the matching one before you start:

- `add-page`: web pages

Hooks in `.claude/settings.json` run `scripts/agent-hooks.mjs`: edits to generated files
(migrations, the lockfile) are blocked, edited files are formatted, and `pnpm check` runs before
you finish, with any errors sent back to you.


## Before you finish

Run `pnpm check`. It must pass.
