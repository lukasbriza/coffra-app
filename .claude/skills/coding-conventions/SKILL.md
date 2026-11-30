---
name: coding-conventions
<<<<<<< ours
description: Use when writing, editing, or reviewing any code in this monorepo — TypeScript, React/MUI, Next.js, React Native (Expo), or NestJS: components, hooks, routes, modules, types, state, naming, or doc comments (JSDoc). Covers conventions on top of @lukasbriza/eslint-config; read references/<framework>.md for framework specifics.
=======
description: Use when writing, editing, or reviewing any code in this monorepo — TypeScript, React/MUI, Next.js, React Native (Expo), or NestJS — components, hooks, routes, modules, types, state, or naming. Covers conventions on top of @lukasbriza/eslint-config; read references/<framework>.md for framework specifics.
>>>>>>> theirs
---

## Overview

Cross-cutting conventions, whole monorepo. Mechanical rules (formatting, import order, `import type`, unused vars, quotes, `type` over `interface`) **enforced by `@lukasbriza/eslint-config` + `prettier-config`**. Don't restate. Skill covers what tooling can't. Framework specifics → read matching reference:

| Working on… | Read |
|---|---|
| React / MUI components, hooks, styling | `references/react.md` |
| React Native (Expo), @emotion/native, Expo Router | `references/react-native.md` |
| Next.js App Router, RSC, i18n | `references/nextjs.md` |
| NestJS modules, DTOs, Prisma | `references/nestjs.md` |

Performance separate axis → see `web-performance` (web/Next) and `native-performance` (Expo/RN) skills.

## When to Use

- Write or edit any `.ts` / `.tsx` file
- Review diff for convention adherence
- Name, structure, or type something

## Naming

| Thing | Convention | Example |
|---|---|---|
| File / folder | `kebab-case` | `root-layout.tsx`, `mui-typography.ts` |
| Component / type / enum | `PascalCase` | `WebTheme`, `AsyncWebLayout` |
| Hook / function / variable | `camelCase` | `useTheme`, `getScopedI18n` |
| Constant / enum value | `SCREAMING_SNAKE_CASE` | `DEFAULT_LOCALE` |
| CSS class / variable | `kebab-case` / `--prefix-name` | `.badge`, `--ion-color-primary` |

Boolean variables — prefix required:

| Prefix | Meaning | Example |
|---|---|---|
| `is*` | state / type check | `isProvided`, `isEligible` |
| `has*` | value present | `hasTheme` |
| `should*` | conditional intent | `shouldForwardProp` |
| `allow*` / `with*` | permission / feature flag | `withPrisma` |

Handler naming:

| Prefix | Role | Example |
|---|---|---|
| `on*` | callback prop from parent | `onChange`, `onSubmit` |
| `handle*` | internal handler | `handleSubmit` |
| `resolve*` / `get*` | computation / transform | `resolveLabel`, `getUsers` |

## Functions & types

- **Arrow-function consts**, not `function` declarations. Exceptions: generator functions, Next route handlers (`export const GET = async …` preferred, `function` allowed). `class` only for Nest providers/decorated classes + custom `Error` subclasses.
- **Named exports.** Default export only where framework requires (Next `page`/`layout` re-exports, Nest `bootstrap`, config files).
- `type` over `interface` (enforced). `interface` only for MUI module augmentation.
- Compose types with `Pick` / `Omit` / `&`, no re-declared shapes.
- `ReactNode` for children — never `JSX.Element`. Import React types direct (`import type { ChangeEvent } from 'react'`), never `React.ChangeEvent`.

## Control flow

- **Early return** over `if/else` nesting. Happy path flat.
- **No nested ternaries** (enforced) → `if / else if` or early return. Single short ternary in JSX or `const` OK.
- Prefer `.map/.filter/.reduce/.forEach`. `for…of` only for `break`/`continue` or sequential `await`.
- **No `await` inside argument** (`toView(await findOwned(id))`, `fn(a, await b())`): await into named `const` first, then pass. One thing per line. Tests: assert promise with `await expect(promise).resolves.toEqual(…)`, not `expect(await promise)`.
- `?.` + `??` for null/undefined. Explicit (`=== null`) only when distinction matters.

## Comments

<<<<<<< ours
Two kinds, two rules. Plain English a junior reads at a glance, no insider jargon, in both.

**Declarations → JSDoc.** A `/** … */` block directly above the declaration, above its decorators too.
Every exported type, class, function, method, hook and component has one; so does a private helper
that isn't trivial. Not `//` above a declaration.

| Part | Write |
|---|---|
| Summary | first sentence, starts with a verb ("Lists …", "Validates …"), says what it means, not what the signature already shows |
| Rules | a short paragraph with what matters: invariants, side effects, the reason behind a choice |
| `@param name - …` | each parameter that isn't self-explanatory; a hyphen after the name; a destructured one under the name of its object |
| `@returns …` | what comes back when the type doesn't say it |
| `@throws ErrorType when …` | each error a caller has to handle (for HTTP: the exception and the status) |
| `@property name - …` | **on a `type`/props type, not a comment per field**: the type is described in its own block, its fields under `@property` |
| Field block | only for a field that carries a rule (a validation choice, a field declared just to be refused) |

- No ADR numbers or task ids in a comment: the reason for a decision lives in the decision record.
- Don't restate the name or the types ("`@param id - the id`").

```ts
/**
 * Reads one account of the owner with its balance.
 *
 * @param owner - whose account it has to be
 * @param id - id of the account
 * @returns the account with its balance
 * @throws NotFoundException when the id is not an account of the owner
 */
```

**Inside a body → `//`.** One short line, only for non-obvious logic, a workaround or a guard. Default to
no comment. Never restate well-named code; if a "why" doesn't fit one line, rename the symbol instead.
=======
- One short line, plain English, junior gets it at glance. No multi-line prose, no insider jargon.
- Comment only non-obvious logic, workarounds, guards. Default: no comment.
- Never restate well-named code. "Why" not fit one line → rename symbol.
>>>>>>> theirs

## Boundaries

- Package public API = `src/index.ts`. Import from package root (`@lukasbriza/x`), never deep-import internals.
- Shared config consumed as packages, never copied.
- Never edit generated output: `dist/`, `build/`, `.next/`, `*.generated.*`, prisma `generated/`.
- Edit conventions in `templates/` + shared packages, not scaffolded copies.

## Common Mistakes

| Mistake | Instead |
|---|---|
| `function foo() {}` | `const foo = () => {}` |
| `interface Props {}` (non-augmentation) | `type Props = {}` |
| Nested ternary | `if / else if` or early return |
| `return toView(await findOwned(id))` | `const row = await findOwned(id)` then `return toView(row)` |
| `expect(await service.list()).toEqual([])` | `await expect(service.list()).resolves.toEqual([])` |
| Deep import `@lukasbriza/theme/src/...` | import from `@lukasbriza/theme` |
| `React.ReactNode` | `import type { ReactNode } from 'react'` |
<<<<<<< ours
| Restating code in a comment | delete it or rename the symbol |
| `//` above a class, function or type | a `/** … */` block |
| A comment on every field of a `type` | one block on the type, `@property name - …` |
| `@param id the id` (no hyphen, restates the name) | `@param id - id of the account` or leave it out |
| Exported declaration with no JSDoc | summary, rules, `@param` / `@returns` / `@throws` as needed |
=======
| Restating code in comment | delete or rename symbol |
>>>>>>> theirs
