# Kris Humphries Foundation Web

A Next.js 14 experience for the Kris Humphries Foundation, built with the App Router, Tailwind CSS, and a youthful brand system that highlights the foundation's impact programming.

## Tech stack

- [Next.js 14 App Router](https://nextjs.org/) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) for theming and design tokens
- ESLint, Prettier, and Husky hooks for consistent code quality

## Getting started

```bash
npm install
npm run dev
```

The development server will be available at [http://localhost:3000](http://localhost:3000). Edit any file in the `app` directory to see updates instantly.

## Available scripts

- `npm run dev` – start the local development server with Turbopack
- `npm run build` – generate an optimized production build
- `npm run start` – serve the built application
- `npm run lint` – run ESLint using the shared configuration
- `npm run format` – format project files with Prettier
- `npm run format:check` – validate formatting without applying changes

## Project structure

```
app/               # App Router routes, layout, and global styles
components/        # Shared UI components (header, footer, etc.)
lib/               # Constants and utilities (contact info, state lists)
public/assets/     # Brand visuals, hero artwork, and social previews
```

## Contributing

Husky pre-commit hooks run linting and formatting checks automatically. Ensure all checks pass before opening a pull request.
