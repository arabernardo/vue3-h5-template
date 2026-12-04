# Vue 3 H5 Template

A mobile (H5) starter built with Vue 3, TypeScript and Vite.

## Tech stack

-   [Vue 3](https://vuejs.org/) + TypeScript + [Vite](https://vitejs.dev/)
-   [Vant 4](https://vant-ui.github.io/vant/#/en-US) mobile UI components
-   [Pinia](https://pinia.vuejs.org/) for state, [Vue Router](https://router.vuejs.org/), [vue-i18n](https://vue-i18n.intlify.dev/)
-   [UnoCSS](https://unocss.dev/) for utility classes
-   [Iconify](https://icones.js.org/) icons (Element Plus, Tabler, Material Symbols)
-   Inter font

## Requirements

-   Node.js 22.14.0 or later (see `.nvmrc`)

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:8087.

## Scripts

| Command             | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the dev server                |
| `npm run build`     | Type-check and build for production |
| `npm run build:fat` | Build for the FAT environment       |
| `npm run build:uat` | Build for the UAT environment       |
| `npm run preview`   | Preview the production build        |
| `npm run lint`      | Lint `.ts` and `.vue` files         |

## Using components and icons

Vant components and icons are auto-imported, so you can use them directly in any `.vue` file:

```vue
<van-button type="primary">Click me</van-button>

<icon-tabler-home />
<icon-ep-bell />
<icon-material-symbols-person-rounded />
```

Icon names follow `icon-{set}-{name}`. Browse icons at [icones.js.org](https://icones.js.org/).

## Project structure

```
src/
├── api/          # API calls
├── assets/       # Images and fonts
├── lang/         # Translations (i18n)
├── router/       # Routes
├── stores/       # Pinia stores
├── styles/       # Global styles
├── utils/        # Helpers (request, storage, auth)
└── views/        # Pages
```

## Environment variables

Settings live in `.env` files (`.env.dev`, `.env.fat`, `.env.uat`, `.env.production`). Copy `.env.example` to `.env.local` for local-only settings such as the API proxy path.

## Author

Arianna Maouna Bernardo ([ariannamaounab@gmail.com](mailto:ariannamaounab@gmail.com))
