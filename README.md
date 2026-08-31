# rukza-fation

Rukza Fation is a small fashion storefront built with Vite, React, and TypeScript.
It showcases a curated product collection with an interactive shopping bag
(add to bag, view bag, remove items, running subtotal).

## Tech stack

- [Vite](https://vite.dev/) — dev server and build tooling
- [React 19](https://react.dev/) + TypeScript
- [oxlint](https://oxc.rs/docs/guide/usage/linter) — linting

## Getting started

Requires Node.js 22+.

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:5173
```

## Available scripts

| Command         | Description                                       |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Start the Vite dev server with hot reload         |
| `npm run build` | Type-check (`tsc -b`) and build for production     |
| `npm run lint`  | Lint the codebase with oxlint                     |
| `npm run preview` | Preview the production build locally            |

## Project structure

```
src/
  App.tsx            # Storefront UI and cart logic
  App.css            # Storefront styles
  data/products.ts   # Product catalog
  main.tsx           # App entry point
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment:
`npm ci` refreshes dependencies and a `dev-server` terminal runs the Vite dev
server on port 5173.
