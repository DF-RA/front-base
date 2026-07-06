# Front Base

Base de arranque para proyectos web con desarrollo dirigido por componentes.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Material UI v9** + Emotion, con integración SSR para el App Router
  (`@mui/material-nextjs`, sin flash de estilos)
- **Storybook 10** (`nextjs-vite`) conectado al tema, con addons de a11y,
  docs y tests (Vitest)

## Estructura

```
src/
├─ app/                 # rutas y layout (App Router); aquí vive el BFF (app/api)
├─ theme/               # design system
│  ├─ palette.ts        # tokens de color crudos
│  ├─ theme.ts          # tema MUI (appTheme)
│  ├─ ThemeRegistry.tsx # provider cliente (SSR de Emotion)
│  └─ Foundations.stories.tsx  # referencia viva de tokens
├─ domain/              # lógica pura de negocio (sin React) — reusable en el BFF
└─ components/
   ├─ atoms/            # piezas mínimas
   ├─ molecules/        # combinaciones
   └─ organisms/        # ensamblajes complejos
```

## Comandos

```bash
pnpm dev         # app en http://localhost:3000
pnpm sb          # Storybook en http://localhost:6006
pnpm build       # build de producción de Next
pnpm build-sb    # build estático de Storybook
pnpm typecheck   # comprobación de tipos (tsc --noEmit)
pnpm lint        # ESLint
```

## Cómo re-marcar

1. Ajusta los tokens en `src/theme/palette.ts`.
2. Afina tipografía, forma y overrides en `src/theme/theme.ts`.
3. Cambia la fuente base en `src/app/layout.tsx`.

## Metodología

Se construyen los componentes de forma aislada en Storybook (atoms → molecules
→ organisms) y luego se ensamblan en las páginas de `src/app`, como un
rompecabezas.
