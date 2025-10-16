# Coaching Frontend SvelteKit Repository

## Project Overview

This is a **Svelte 5 + SvelteKit** frontend application for a coaching platform. The project uses modern web technologies and best practices.

## Tech Stack

- **Framework**: SvelteKit 2.43.2
- **Language**: TypeScript 5.9.2
- **Svelte Version**: 5.39.5 (latest)
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.1.13
- **Package Manager**: pnpm
- **Code Quality**: ESLint 9.36.0, Prettier 3.6.2

## Key Dependencies

- `@sveltejs/adapter-auto` - Auto-adapter for SvelteKit deployments
- `@tailwindcss/vite` - Tailwind CSS Vite integration
- `svelte-check` - Type checking for Svelte components
- `@neoconfetti/svelte` - Confetti animation component
- Prettier plugins for Svelte and Tailwind CSS formatting

## Project Structure

```
src/
  ├── lib/           # Reusable components and utilities
  ├── routes/        # SvelteKit page routes
  ├── app.html       # HTML entry point
  ├── app.css        # Global styles
  ├── app.d.ts       # Global type definitions

public/             # Static assets
  ├── backgrounds/   # Background images (webp)
  ├── fonts/         # Custom fonts
  ├── sounds/        # Audio files (mp3)
  ├── textures/      # Texture images
  └── vocab-images/  # Vocabulary learning images

scripts/            # Deployment and build scripts
.zencoder/rules/    # AI assistant rules and documentation
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Type check with svelte-check
- `npm run check:watch` - Watch mode type checking
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint code with ESLint

## Configuration

- **TypeScript**: Strict mode enabled, module resolution set to "bundler"
- **ESLint**: Latest v9 with Prettier integration
- **Prettier**: Configured with Svelte and Tailwind CSS plugins
- **Vite**: Used as build tool through SvelteKit

## Important Notes

- Svelte 5 Runes are used for reactivity (`$state`, `$derived`, etc.)
- SvelteKit automatically handles routing based on file structure in `src/routes/`
- CSS in Svelte components is scoped by default
- TypeScript is strict and enforced throughout
- The `.gitignore` excludes `public/` directory from version control

## Deployment

- Uses SvelteKit's auto-adapter
- Build outputs to standard SvelteKit build directory
- Deployment scripts available in `scripts/` directory (frontend-deploy.sh)
