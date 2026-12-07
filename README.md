# Nimbus UI

[![CI](https://github.com/imzisy123/nimbus-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/imzisy123/nimbus-ui/actions/workflows/ci.yml)
![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

A small, accessible **Vue 3 + TypeScript** component library for data-heavy fintech screens: approval queues, transfer forms and transaction tables.

**[Live demo →](https://imzisy123.github.io/nimbus-ui/)**

## Why

Back-office and payment portals repeat the same building blocks across many teams. A shared design system keeps them consistent, accessible and faster to build. Nimbus UI is a compact example of that approach:

- **Design tokens.** Components read CSS variables only. Light and dark themes are a set of token values, with no component changes.
- **Accessibility first.** Labels are linked to inputs. Errors are announced with `role="alert"` and `aria-describedby`. Sortable headers use `aria-sort`. Every control has a visible focus state.
- **Typed APIs.** `NDataTable` is a generic component, so column keys and formatters are checked against your row type.
- **Safe money handling.** Amounts are stored in minor units (sen, cents) to avoid floating-point errors.

## Components

| Component | What it does |
|---|---|
| `NButton` | Primary, secondary, ghost and danger variants, three sizes, and a loading state that blocks double submits |
| `NTextField` | Labelled input with `v-model`, hint and error message, wired for screen readers |
| `NBadge` | Status pill in five tones, with an optional dot |
| `NDataTable` | Sortable, generic table with custom cell slots and an empty state |
| `formatAmount` / `parseAmount` | Currency formatting with `Intl`, and strict amount parsing to minor units |

## Usage

```ts
import { NButton, NDataTable, formatAmount, type Column } from 'nimbus-ui'
import 'nimbus-ui/style.css'

interface Transfer extends Record<string, unknown> {
  reference: string
  payee: string
  amount: number // minor units
}

const columns: Column<Transfer>[] = [
  { key: 'reference', label: 'Reference', sortable: true },
  { key: 'payee', label: 'Payee', sortable: true },
  { key: 'amount', label: 'Amount', align: 'right', format: (v) => formatAmount(Number(v), 'MYR') },
]
```

```vue
<NDataTable :columns="columns" :rows="transfers" row-key="reference" caption="Transfers">
  <template #cell-payee="{ row }">
    <strong>{{ row.payee }}</strong>
  </template>
</NDataTable>
```

## Development

Requires Node.js 20 or later.

```bash
npm install
npm run dev         # playground at http://localhost:5173
npm test            # Vitest + Vue Test Utils
npm run typecheck   # vue-tsc, strict mode
npm run build       # library (ES module, CSS, .d.ts) to dist/
```

CI runs the typecheck, tests and both builds on every push and pull request. Each push to `main` deploys the playground to GitHub Pages.

## Project structure

```
src/
  components/      NButton, NTextField, NBadge, NDataTable (+ __tests__)
  styles/tokens.css  design tokens, light and dark
  utils/money.ts   amount formatting and parsing
  index.ts         public API
playground/        demo app (maker-checker transfer flow)
```

## License

MIT
