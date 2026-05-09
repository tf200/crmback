## Project Configuration

- **Language**: TypeScript
- **Package Manager**: bun
- **Add-ons**: prettier, eslint, tailwindcss, sveltekit-adapter, mcp, paraglide

---

## Product Architecture

- This app is **client-side rendered only**. Do not introduce SSR-based solutions.
- Prefer a **SPA architecture** with SvelteKit routing and static deployment.
- Assume UI state, route data fetching, and interactions happen on the client unless explicitly documented otherwise.
- Keep the codebase compatible with `@sveltejs/adapter-static` deployment requirements.

## Coding Guidelines

### 1. Svelte and SvelteKit

- Use **Svelte 5 runes only** in app code.
- Prefer `+page.ts` / `+layout.ts` for route-level client data loading.
- Do not introduce `+page.server.ts`, `+layout.server.ts`, form actions, or server-only modules for app features.
- Keep route files thin; extract reusable logic into `$lib`.
- Use `$app/state` rather than legacy `$app/stores`.

### 2. State Management

- Use `$state` for local component state.
- Use `$derived` for computed state.
- Use `$effect` only for real side effects, not for normal data derivation.
- Use shared `.svelte.ts` modules only for cross-component or app-wide client state.
- Prefer URL search params for UI state that should survive reload/navigation (filters, tabs, sorting, pagination).
- Avoid side effects inside `load` functions.

### 3. Project Structure

- Put shared UI components in `src/lib/components`.
- Put shared business logic, helpers, and client services in `src/lib`.
- Keep route-specific components close to the route when they are not reused.
- Prefer clear feature-oriented grouping when a domain grows beyond a few files.

### 4. TypeScript

- Follow `strict` TypeScript rules; do not weaken compiler settings.
- Fully type public component props, exported helpers, and API-facing data structures.
- Prefer narrow explicit types over `any`.
- Use generated SvelteKit `$types` where applicable.

### 5. Styling

- Follow a **Tailwind-first** approach.
- Prefer utility classes in markup over custom CSS.
- Add custom CSS only when utilities are insufficient or when defining shared global styles/tokens.
- Keep styling consistent with the existing global `src/routes/layout.css` setup.
- Prefer semantic, composable class patterns over long one-off class piles when a component becomes complex.

### 6. Internationalization

- All user-facing text must go through **Paraglide**.
- Do not hardcode visible UI strings in components unless they are clearly non-product/internal-only.
- Preserve the existing locale structure and message organization defined in `project.inlang/settings.json`.
- Any new route or UI flow should be reviewed for localization impact.

### 7. Data Fetching

- For page-entry data, use client `load` functions in `+page.ts` / `+layout.ts`.
- For component-driven client interactions, use typed fetch wrappers or dedicated client services in `$lib`.
- Centralize repeated request logic instead of duplicating fetch code across routes/components.
- Keep data access patterns consistent and explicit.

### 8. Accessibility and UX

- Use semantic HTML first.
- Ensure keyboard accessibility and proper button/link usage.
- Prefer clear loading, empty, and error states for async UI.
- Avoid interactions that depend solely on color or pointer hover.

### 9. Quality Gates

- Code should pass `bun run format`, `bun run lint`, and `bun run check` before completion when changes are substantial.
- Respect existing ESLint and Prettier configuration.
- Keep files small and focused; refactor early when a file becomes hard to scan.

### 10. Things to Avoid

- No SSR-first patterns.
- No legacy Svelte syntax when a runes-based equivalent exists.
- No untyped shared data flows.
- No hardcoded user-facing copy outside localization messages.
- No unnecessary custom CSS when Tailwind is sufficient.

## Implementation Defaults

- New shared component: `src/lib/components/...`
- New reusable client logic: `src/lib/...`
- New app-wide client state: `src/lib/*.svelte.ts`
- New route data requirement: `+page.ts` or `+layout.ts`
- New visible copy: Paraglide message first

## SvelteKit SPA Requirement

- Keep the app configured for client-side rendering.
- Root layout should disable SSR for the app.
- Static deployment should use adapter-static fallback behavior appropriate for the hosting platform.
- Do not add server-dependent features unless the architecture is explicitly changed later.

## UI Design Direction

### 1. Design System: iOS Crimson Glass

- The default product style is **iOS Crimson Glass**: Apple-inspired precision combined with bold glassmorphism.
- UI should feel layered, translucent, soft-edged, and high-clarity rather than flat or heavily outlined.
- Prefer premium dashboard/product UI patterns over playful, noisy, or overly decorative layouts.

### 2. Color Palette

- Primary brand color:
  - Light mode: `#FF3B30`
  - Dark mode: `#FF453A`
- Accent color:
  - Light mode: `#FF9500`
  - Dark mode: `#FF9F0A`
- Backgrounds:
  - Light: `#F2F2F7`
  - Dark: `#000000`
- Glass surfaces:
  - Light: `rgba(255, 255, 255, 0.7)`
  - Dark: `rgba(39, 39, 42, 0.5)`
- Use crimson for primary actions, active navigation, and high-priority indicators.
- Use orange for warnings, secondary emphasis, and energy/activity metrics.

### 3. Surfaces, Geometry, and Depth

- Favor **squircle-like curvature** over standard rounded rectangles.
- Default radii:
  - Large containers/cards/modals: `rounded-[2.5rem]`
  - Secondary containers/sidebar/widgets: `rounded-[2rem]`
  - Buttons/icon buttons/interactive controls: `rounded-2xl`
- Glass panels should typically combine:
  - translucent background
  - `backdrop-blur-2xl`
  - subtle border
  - soft shadow
- Border treatment:
  - Light: `border-black/5`
  - Dark: `border-white/10`
- Shadow treatment:
  - Light: soft shadows such as `shadow-xl shadow-black/5`
  - Dark: deeper shadows such as `shadow-2xl shadow-black/40`
- Use abstract blurred background blobs for ambient lighting, especially in page corners, with tones like `red-600/20` and `orange-500/10` and blur strengths around `blur-[120px]`.

### 4. Typography and Iconography

- Use the system sans stack for an Apple-like feel.
- Prefer `tracking-tight` for headings and dense UI labels.
- Weight hierarchy:
  - headers / key numeric values: `font-extrabold` or `font-black`
  - labels / section titles: `font-semibold`
  - body copy: `font-medium`
- Typical hierarchy:
  - page/section headers: around `text-4xl`
  - metadata/kickers: `text-[10px] tracking-[0.2em] font-bold uppercase`
- Icons should use **Bits UI-compatible icon components** with a clean outlined style such as Lucide.
- Prefer icon stroke widths around `2` to `2.5` for crispness.

### 5. Motion and Interaction

- Interactions should feel smooth and polished, not abrupt.
- Default transition style: `transition-all duration-500`.
- Hover states should be subtle: brightness lifts, opacity shifts, or gentle background changes.
- Press states should feel tactile with light scale-down behavior such as `active:scale-95`.
- Avoid exaggerated bounces or flashy motion unless a screen explicitly calls for it.

### 6. Tailwind Implementation Rules

- Tailwind utilities should express the design system directly in markup.
- Prefer reusable utility patterns for glass surfaces, active nav items, pills, cards, and panels.
- Recommended glass card baseline:
  - `bg-white/70 dark:bg-zinc-800/50 backdrop-blur-2xl border border-black/5 dark:border-white/10 rounded-[2.5rem] shadow-xl`
- Recommended active navigation baseline:
  - `bg-[#FF3B30] dark:bg-[#FF453A] text-white shadow-lg shadow-red-500/20 rounded-2xl px-4 py-3`
- Recommended progress track baseline:
  - track: `h-3 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`
  - fill: `rounded-full bg-[#FF453A] shadow-[0_0_15px_rgba(255,59,48,0.5)]`
- Prefer semantic extraction when a class list becomes repeated or too long, but keep Tailwind as the primary styling method.

### 7. Bits UI Component Policy

- Use **Bits UI** as the default headless UI library for shared interactive primitives.
- Common UI components such as dialogs, popovers, dropdowns, selects, tabs, accordions, comboboxes, and menus should be built on top of Bits UI primitives rather than custom interaction logic from scratch.
- Wrap styled Bits UI primitives in reusable local components under `src/lib/components` so visual rules stay consistent.
- Apply the iOS Crimson Glass styling to Bits UI parts with Tailwind classes.
- Prefer styling via stable component APIs and `data-*` state attributes instead of brittle DOM selectors.
- Keep behavior headless and accessible; keep branding, glass styling, spacing, and motion in our wrapper components.

### 8. UI Consistency Rules

- Every new screen should define a clear hierarchy of:
  - background atmosphere
  - primary glass surfaces
  - emphasis color usage
  - strong headline/value typography
- Avoid mixing unrelated visual languages on the same screen.
- Avoid flat enterprise-grey panels when a glass surface is appropriate.
- Avoid tiny radii, harsh borders, muddy shadows, and visually heavy black overlays.
- New common components should match this design direction by default unless a documented exception exists.

---

You are able to use the Svelte MCP server, where you have access to comprehensive Svelte 5 and SvelteKit documentation. Here's how to use the available tools effectively:

## Available Svelte MCP Tools:

### 1. list-sections

Use this FIRST to discover all available documentation sections. Returns a structured list with titles, use_cases, and paths.
When asked about Svelte or SvelteKit topics, ALWAYS use this tool at the start of the chat to find relevant sections.

### 2. get-documentation

Retrieves full documentation content for specific sections. Accepts single or multiple sections.
After calling the list-sections tool, you MUST analyze the returned documentation sections (especially the use_cases field) and then use the get-documentation tool to fetch ALL documentation sections that are relevant for the user's task.

### 3. svelte-autofixer

Analyzes Svelte code and returns issues and suggestions.
You MUST use this tool whenever writing Svelte code before sending it to the user. Keep calling it until no issues or suggestions are returned.

### 4. playground-link

Generates a Svelte Playground link with the provided code.
After completing the code, ask the user if they want a playground link. Only call this tool after user confirmation and NEVER if code was written to files in their project.
