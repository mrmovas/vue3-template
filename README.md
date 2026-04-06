# Vue 3 SPA Starter

A production-ready Vue 3 client-side application template built with Vite. Designed to work as a standalone frontend that connects to a separate backend API.

> This template is still in development.

## Stack

| Technology | Purpose |
|---|---|
| **Vue 3** | Composition API with TypeScript |
| **Vite** | Fast dev server and build tool |
| **vite-ssg** | Static site generation and prerendering for public pages |
| **Vue Router 4** | Client-side routing with navigation guards |
| **Pinia** | Global state management with persisted state |
| **Tailwind CSS v4** | Utility-first styling |
| **@vueuse/head** | Per-route meta and OG tags |
| **Better Auth** | Authentication client |
| **Vue DevTools** | In-browser debugging panel |

## Features

- Layout system (default, auth, profile)
- Protected routes with auth guards
- Session fetched once, shared globally via Pinia
- Cookie consent state persisted to localStorage
- Per-route SEO meta tags prerendered at build time
- TypeScript throughout

## Project Structure

```
src/
├── components/
├── layouts/
├── lib/
├── pages/
├── router/
└── stores/
```

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```