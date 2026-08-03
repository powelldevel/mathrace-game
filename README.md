# Math Raceway

A local two-player arithmetic racing game built with React. Players answer the same timed questions, build streaks, and move their cars toward the finish line.

## What it demonstrates

- React state and component composition
- Keyboard-driven two-player interaction
- Timers, round transitions, scoring, and difficulty levels
- Responsive arcade-inspired interface

This is a focused frontend project. It does not use AI, a backend, online multiplayer, or persistent accounts.

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm start
```

Then open `http://localhost:3000`.

## Validate

```bash
npm test
npm run build
```

The original Create React App toolchain was replaced with Vite so the project no longer depends on an abandoned build stack with known audit findings.

## Repository hygiene

Dependencies and generated builds are intentionally excluded from version control. Install dependencies from `package-lock.json` and create a production bundle with `npm run build`.
