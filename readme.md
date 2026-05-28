# Yendou SWE Case Study

Small TypeScript React application for the Yendou software engineering case study.

## Features

- `CounterProvider` stores the counter value globally with React context.
- `useCounter()` exposes the current `count` and an `increment()` function.
- `Counter` renders the current value and a `+1` button.
- A toast appears after each increment and displays the updated value.
- The toast is styled with the provided dark background, green accent, gradient border, and large check icon.

## Assessment checklist

- Built with React and TypeScript.
- Counter state has a single source of truth in context.
- The toast value is derived from the updated global count.
- The UI includes keyboard focus styles and an accessible live region for toast updates.
- `npm run lint` and `npm run build` pass.

## State behavior

The counter resets to `0` after a page refresh because the value is stored in React state with `useState`. React state lives in memory for the current page session only. Persisting the value across reloads would require adding storage such as `localStorage`, session storage, or a backend.

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run build
```
