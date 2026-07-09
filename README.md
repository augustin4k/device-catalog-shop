# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

### 🧩 Where AI Was Utilized:

1. **Theme Color Palette Research & CSS Variables:** AI was prompted to generate standard accessible color contrasts (WCAG-compliant dark/light mode ratios). The AI provided base hex values, which were manually adjusted to fit the component-specific variable bindings (`--theme-background`, `--theme-surface`).

2. **Boilerplate Layout Translation:**
   Used AI to convert basic component outlines and boilerplate static string values into cohesive English templates, ensuring unified accessibility mappings (`aria-labelledby`, `:alt` tags).

3. **State Management & Composables Quick-Reference:**
   Used AI as a fast syntactical reference to quickly recall specific Nuxt 3 / Vue 3 Composition API reactive hooks (such as `ref`, `useRoute`, and `useRouter` syntax wrappers). This accelerated the process of bridging the component state with URL query parameters, ensuring smooth data binding without spending time scrolling through documentation.