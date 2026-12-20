# Iglesia Cristiana del Dios Vivo — Frontend

Sitio web oficial bilingüe (`es` / `en`) de la Iglesia Cristiana del Dios Vivo, desarrollado con Next.js (App Router), diccionarios JSON locales (`dictionaries/es.json` y `dictionaries/en.json`) y configurado para exportación estática (`output: "export"`).

## Rutas

Los idiomas soportados en `lib/i18n.ts` son `es` y `en`, generados estáticamente mediante `generateStaticParams`:

- `/` (`app/page.tsx`): redirige a `/es`.
- `/[lang]` (`app/[lang]/page.tsx`): Inicio (`/es`, `/en`).
- `/[lang]/soy-nuevo` (`app/[lang]/soy-nuevo/page.tsx`): Soy Nuevo (`/es/soy-nuevo`, `/en/soy-nuevo`).
- `/[lang]/sobre-nosotros` (`app/[lang]/sobre-nosotros/page.tsx`): Sobre Nosotros (`/es/sobre-nosotros`, `/en/sobre-nosotros`).
- `/[lang]/ministerios` (`app/[lang]/ministerios/page.tsx`): Ministerios (`/es/ministerios`, `/en/ministerios`).
- `/[lang]/contacto` (`app/[lang]/contacto/page.tsx`): Contacto (`/es/contacto`, `/en/contacto`).

Rutas de metadatos y error:

- `/robots.txt` (`app/robots.ts`)
- `/sitemap.xml` (`app/sitemap.ts`)
- Páginas 404 (`app/not-found.tsx` y `app/[lang]/not-found.tsx`)

## Stack tecnológico y configuración

### Dependencias (`package.json`)

- **Producción:** `next` (`16.4.3`), `react` (`19.3.0`), `react-dom` (`19.3.0`)
- **Desarrollo y estilos:** `tailwindcss` (`^4`), `@tailwindcss/turbopack` (`^4`), `typescript` (`^5`), `eslint` (`^9`), `eslint-config-next` (`16.4.3`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`)

### Configuración (`next.config.ts`)

- `output: "export"`: genera la salida estática en `out/`.
- `images: { unoptimized: true }`: desactiva la optimización en servidor para compatibilidad con la exportación estática.
- `productionBrowserSourceMaps: false`: desactiva los source maps en producción.
- `experimental: { agentFeedback: true }`.
- `turbopack.rules`: aplica el loader `@tailwindcss/turbopack` a archivos `*.css`.

## Estructura resumida de carpetas

```text
.
├── app/                # App Router (layout.tsx, page.tsx, globals.css, not-found.tsx, robots.ts, sitemap.ts)
│   ├── [lang]/         # Rutas bilingües (es / en)
│   └── components/     # Componentes reutilizables de la interfaz
├── dictionaries/       # Diccionarios de traducción locales (es.json, en.json)
├── docs/               # Documentación de diseño (design.md), requerimientos (requeriments.md) y mockups/
├── lib/                # Utilidades de internacionalización (i18n.ts) y URL base (site.ts)
└── public/             # Activos estáticos (logo.png y carpeta images/)
```

## Comandos para desarrollo y build local

Scripts definidos en `package.json`:

```bash
# Servidor local de desarrollo (next dev)
npm run dev

# Compilación y exportación estática en out/ (next build)
npm run build

# Verificación de lint (eslint)
npm run lint
```

> Nota: `npm run start` (`next start`) también está definido en `package.json`, pero con `output: "export"` el resultado compilado es un sitio estático en `out/`.

## Imágenes locales

Las imágenes locales del proyecto se almacenan en `public/logo.png` y en `public/images/` (15 archivos `.webp`: `home.webp`, `contact.webp`, `footer_1.webp`–`footer_6.webp` y fotografías de ministerios `ministro_*.webp` / `minstro_evangelismo.webp`). Se referencian mediante rutas absolutas desde `public/` (`/logo.png`, `/images/...`) y se renderizan con `next/image` bajo `images: { unoptimized: true }` para mantener compatibilidad con la exportación estática.
