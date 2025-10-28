# TicketHub

A lightweight ticket management web app built with React and Vite.

This repository contains a small, component-driven React app for creating, viewing, and managing tickets. It includes a context-based auth and ticket state management system, reusable UI components, and helper hooks.

## Quick overview

- Framework: React (functional components + hooks)
- Bundler: Vite
- Styling: Plain CSS modules/files in `src` (component-scoped styles)
- Routing: `react-router-dom`

## Features

- Create, edit and list tickets
- Authentication context and hooks
- Reusable UI components (Button, Card, Modal, Toast)
- Client-side form validation utilities

## Tech stack

- React 19
- Vite
- ESLint
- Framer Motion (for UI animations)

## Installation (Windows — cmd.exe)

1. Install dependencies

```cmd
npm install
```

2. Start the dev server

```cmd
npm run dev
```

3. Build for production

```cmd
npm run build
```

4. Preview the production build locally

```cmd
npm run preview
```

5. Run the linter

```cmd
npm run lint
```

These scripts are taken directly from `package.json` (dev, build, preview, lint).

## Project structure

Top-level files/folders you'll commonly use:

- `index.html` — Vite entry
- `src/` — application source
	- `App.jsx` — root app component
	- `main.jsx` — client entry
	- `components/` — UI components grouped by `common`, `layout`, `pages`, `tickets`
	- `context/` — `AuthContext.jsx`, `TicketContext.jsx`
	- `hooks/` — custom hooks like `useAuth.js`, `useToast.js`
	- `utils/` — helpers like `storage.js`, `validation.js`
- `public/` — static assets
- `vite.config.js` — Vite config
- `package.json` — scripts and dependencies

Example important component files:

- `src/components/common/Button.jsx` — app button component
- `src/components/layout/Header.jsx` — top navigation
- `src/components/pages/Dashboard.jsx` — main dashboard
- `src/tickets/TicketForm.jsx` — create/edit ticket form

## Scripts (from package.json)

- `npm run dev` — start dev server (Vite)
- `npm run build` — build production bundle
- `npm run preview` — locally preview the production build
- `npm run lint` — run ESLint across the project

## Development notes

- This project uses Context for auth and ticket state. Check `src/context/` to see how state flows.
- Styling is plain CSS with files colocated next to components for clarity.
- Hooks are lightweight and intended to be reusable.

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit changes and open a PR

Please include tests for new behaviors where feasible and keep changes small and focused.

## License

This project is provided under the MIT License — see the `LICENSE` file or add one if you plan to open-source.

## Contact

If you need help or want to collaborate, open an issue or reach out to the maintainer in the repository.

---

Generated README updated to include run instructions for Windows `cmd.exe` and an overview of the code structure.
