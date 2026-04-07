# Vue 3 SPA Starter

> **Current version 1.0.0-beta** - A production-ready Vue 3 SPA template built with Vite, TypeScript, and Tailwind CSS. Designed to connect to a separate backend API.

This project is being created to learn and provide a template for me and others to quickly set up a frontend application using Vue to avoid having to rewrite the same code for every project, to help focus on the unique features of the application and not have to worry about building from scratch every time.

This boilerplate is using [Better-Auth](https://better-auth.com/) Client's library for handling authentication; it uses TypeScript for type safety and a better development experience, and it's designed to seamlessly integrate with my backend template [Express-BetterAuth-Boilerplate](https://github.com/mrmovas/Express-BetterAuth-Boilerplate)

Pages have been set up to cover common use cases like SEO, navigation, authentication and protected routes, but the template is flexible and can be easily modified to fit the needs of your project.

![Vue3-BetterAuth-Template](./docs/image.jpg)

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
├── composables/
├── config/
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