# Erde — Geography Quiz Frontend

**Erde** is an interactive geography quiz web app built with React, TypeScript, and Vite under **gs0ciety**.

🔗 **Live App:** [Play Erde](https://www.gsociety.com.ar/erde/)

## Game Modes

- **Capital** — Guess the capital of the given country.
- **Flag** — Identify the country from its flag.
- **Shape** — Identify the country from its silhouette.
- **Name** — Match the country name to its flag/options.

## Tech Stack

- **React 18 + TypeScript**
- **Vite** (dev server & production bundler)
- **Redux Toolkit** (game mode, question state, and victory feedback)
- **Lottie & use-sound** (win animation & audio feedback)
- **Plain CSS** (responsive layout)

## Backend & Assets

This repository contains only the frontend. It fetches questions and country data from [`gs0ciety/erde-backend`](https://github.com/gs0ciety/erde-backend) (`https://erde.gsociety.com.ar/game`, configured in `src/Utils/APIUtils.tsx`).

## Running Locally

1. Ensure **Node.js** (v22+) and **npm** are installed.
2. Clone and install dependencies:
   ```bash
   git clone https://github.com/gs0ciety/Erde-web.git
   cd Erde-web
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start Vite dev server (`--host`).
- `npm run lint` — Run ESLint (`--max-warnings 0`).
- `npm run build` — Type-check (`tsc`) and build production bundle to `dist/`.
- `npm run preview` — Preview the production build locally.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): runs `npm ci`, `npm run lint`, and `npm run build` on pull requests and pushes to `main`.
- **Deploy** (`.github/workflows/deploy.yml`): builds and deploys `dist/` to `https://www.gsociety.com.ar/erde/` on pushes to `main`.
