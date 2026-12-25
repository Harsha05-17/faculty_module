# Faculty Management Module

A dashboard-style web application prototype for exploring faculty lifecycle management workflows, from recruitment and onboarding through academic assignments, research activities, and exit processes.

## Project status and boundaries

This repository contains a Next.js frontend and a minimal Flask API example. The API currently returns a health-style message and static sample dashboard metrics; it is not connected to a production database or an authenticated faculty-management system.

The interface is a prototype. Screens and sample metrics must not be interpreted as live institutional records.

## Technology

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling/UI:** Tailwind CSS and Radix-based components
- **Charts and interaction:** Recharts, Framer Motion
- **Backend example:** Flask

## Modules represented

1. Recruitment and onboarding
2. Academic assignments and tasks
3. Research and development
4. Exit and retirement

## Prerequisites

- Node.js 20 or later
- npm
- Python 3.10+ (only if running the Flask example)

## Run the frontend

```bash
git clone https://github.com/Harsha05-17/faculty_module.git
cd faculty_module
npm ci
npm run dev
```

Open the local URL printed by Next.js (normally `http://localhost:3000`).

## Run the Flask example

From the repository root:

```bash
python -m venv .venv
```

Activate the environment, then install Flask:

**Windows PowerShell**
```powershell
.\.venv\Scripts\Activate.ps1
pip install Flask
python backend/app.py
```

**macOS / Linux**
```bash
source .venv/bin/activate
pip install Flask
python backend/app.py
```

The example exposes:

- `GET /` — returns a simple API message.
- `GET /api/metrics` — returns static demonstration metrics.

The sample Flask app currently runs with debug mode enabled. Use it only for local development; configure production settings, authentication, validation, and persistence before deployment.

## Development commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the frontend |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run the configured Next.js lint command |

GitHub Actions runs `npm ci` and the Next.js production build on pushes and pull requests targeting `master`.

## Security and data

- Never commit real faculty records, credentials, database files, or environment secrets.
- Use synthetic data for screenshots and demonstrations.
- Do not expose this prototype to real users without authentication, authorization, input validation, logging, and privacy review.
- Review any third-party assets and dependencies before redistribution.

## License status

The package manifest currently declares `ISC`, but this repository does not contain a `LICENSE` file. Treat the repository's reuse terms as unresolved until the project authors confirm the intended licence and add the corresponding licence text. Do not assume that the package metadata alone grants permission to reuse all source files or assets.
