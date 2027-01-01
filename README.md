# React Skills Demo — Notes app

A small notes app, styled after the blanc site (IBM Plex Mono, lowercase, hairline borders), built with React 19 + TypeScript to show the core React skills in one place: state, effects, hooks, context, global state, forms, server data, performance and testing.

📘 **Concept guide (separate doc):** [React skills demo — concept guide](https://claude.ai/artifact/Ww9RZkHJhV5csj2Xd1PLTo)
It explains each concept used here, where to find it in the code, and what goes wrong without it.

## Run it

```bash
npm install
npm run api     # fake REST API on http://localhost:3001 (json-server, data in db.json)
npm run dev     # app on http://localhost:5173   (second terminal)
npm test        # 7 tests with Vitest + React Testing Library
```

## What it does

- Add notes (validated form), tick them done, delete them, favorite them
- Search (debounced), filter (all / active / done / favorites) and sort
- Open a note in a dialog (lazy-loaded, closes with Escape)
- Light / dark theme

## Tech

React 19 · TypeScript (strict) · Vite · IBM Plex Mono (@fontsource) · TanStack Query · Zustand · React Hook Form + Zod · react-error-boundary · Vitest + React Testing Library · json-server

## Structure

```
src/
  api/notes.ts                  fetch functions + Note type
  features/
    notes/                      the main feature: page, list item, form, hooks, reducer, tests
    favorites/favoritesStore.ts Zustand store
    feedback/FeedbackForm.tsx   React 19 useActionState example (not shown on the page)
  shared/
    hooks/useDebounce.ts        reusable custom hook (+ test)
    context/ThemeContext.tsx    theme via Context
    components/ErrorFallback.tsx
```

Try it: stop `npm run api` and delete a note. It disappears at once, then comes back with an error message (optimistic update with rollback). Then reload to see the error boundary with a "Try again" button.
