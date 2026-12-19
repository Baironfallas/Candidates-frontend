# Lotus · Candidates Frontend

[![CI](https://github.com/Baironfallas/Candidates-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Baironfallas/Candidates-frontend/actions/workflows/ci.yml)

Web client for a job platform: candidates register, pick their skills, browse the job offers that match those skills and apply to them. Admins register companies and publish job offers.

> Started as an academic project and later refactored and redesigned: aligned with the API contract, role-based routing, an admin panel, bilingual UI, dark mode, tests and CI.

It consumes the **[Candidates API](https://github.com/Baironfallas/Candidates-backend)** (.NET 8, SQL Server, JWT).

![Job offers](docs/screenshots/jobs-dark.png)

## Features

- **Auth**: register and log in with JWT; the session expires with the token and any `401` sends the user back to the login.
- **Skills**: candidates toggle their skills and the matching offers update instantly.
- **Job offers**: offers that ask for at least one of the user's skills, with those skills highlighted and already-applied offers marked.
- **Applications**: list of applications with the option to withdraw.
- **Admin panel** (Admin role only): create companies and job offers, with summary stats and tables.
- **Spanish / English** switch, remembered per browser and defaulting to the browser language.
- **Light / dark mode**, following the system preference until the user picks one.
- **Responsive**: sidebar on desktop, slide-in menu and card layouts on mobile.

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **TanStack Router** (route guards with `beforeLoad`), **TanStack Query** (server state and cache invalidation), **TanStack Form** (validation), **TanStack Table**
- **Tailwind CSS 4**
- **Axios** with interceptors for the token and `401` handling
- **Vitest** + **Testing Library**
- **GitHub Actions** (lint, tests and build on every push and PR)

## Project structure

```
src/
├── api/          Axios instance, interceptors and API error helper
├── components/
│   ├── ui/       Reusable UI: Button, Card, form fields, skeletons, icons...
│   ├── layout/   App layout with sidebar, auth layout, theme and language toggles
│   ├── jobs/     Job offer card
│   └── skills/   Skills selector
├── hooks/        TanStack Query hooks (queries and mutations)
├── i18n/         Typed translations (es/en) and language context
├── pages/        One component per route
├── routes/       Route tree and guards
├── services/     API calls, one module per resource
└── types/        Types matching the API DTOs
```

Data flows **page → hook → service → API**. Pages never call Axios directly; hooks own caching and invalidation, so applying to an offer or changing a skill refreshes every screen that depends on it.

## Screenshots

| Login | Profile |
| --- | --- |
| ![Login](docs/screenshots/login.png) | ![Profile](docs/screenshots/profile.png) |

| Applications | Admin panel |
| --- | --- |
| ![Applications](docs/screenshots/applications.png) | ![Admin panel](docs/screenshots/admin.png) |

| Light mode | Mobile |
| --- | --- |
| ![Light mode](docs/screenshots/jobs-light.png) | <img src="docs/screenshots/mobile.png" alt="Mobile" width="260"> |

## Getting started

### 1. Run the API

Follow the [backend README](https://github.com/Baironfallas/Candidates-backend#getting-started): copy its `.env.example` to `.env` and run `docker compose up`. On startup it creates the database, sample companies and job offers, and the admin user. The API listens on `http://localhost:8080`.

### 2. Run the frontend

Requires **Node.js 20+**.

```bash
cd candidates-front
npm install
npm run dev
```

Open **http://localhost:5173**.

The API URL defaults to `http://localhost:8080/api`. To change it, copy `.env.example` to `.env` and set `VITE_API_URL`.

### Demo accounts

- **Admin**: the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the backend `.env` (`admin@example.com` / `Admin123!` with the example values).
- **Candidate**: create one from the register page.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit tests |
| `npm run preview` | Preview the production build |

## Tests

Unit tests cover the JWT session parsing (valid, expired, malformed token and admin role), the API error helper, the job offer card and the translations. They run in CI on every push and pull request.

```bash
npm test
```

## Author

**Bairon Fallas** ([@Baironfallas](https://github.com/Baironfallas))
