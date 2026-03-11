# Horse Racing Game

Interactive horse racing game built with **Vue 3**, **Vite**, **TypeScript**, and **Vuex**.

## Requirements

- Node.js 18+
- npm

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Build

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## How to play

1. **Horse list** — On load, 20 horses are generated with random names, condition (1–100), and unique colors. The list is shown in the left panel.
2. **Generate program** — Click **GENERATE PROGRAM** to create a race schedule of 6 rounds. Each round has 10 random horses and fixed distances: 1200m, 1400m, 1600m, 1800m, 2000m, 2200m. The program appears in the right panel.
3. **Start race** — Click **START** to begin. Horses animate along the track. Use **PAUSE** / **RESUME** to control the race.
4. **Results** — When each round finishes, the finish order appears in the **Results** section. All 6 rounds run one after another.

## Tests

**Unit tests (Vitest):**

```bash
npm run test:run
```

**E2E tests (Playwright):**

```bash
npm run test:e2e
```

## Project structure

- `src/store/` — Vuex store (horses, schedule, race modules)
- `src/components/` — Vue components (AppHeader, HorseList, RaceTrack, ProgramPanel, ResultsPanel)
- `src/composables/` — Race simulation and horse name generation
- `src/constants/` — Round distances and horse colors
- `src/types/` — TypeScript types
- `tests/unit/` — Unit tests
- `tests/e2e/` — E2E tests

## Tech stack

- Vue 3 (Composition API)
- Vuex 4
- Vite 7
- TypeScript
- Vitest + @vue/test-utils (unit)
- Playwright (E2E)
