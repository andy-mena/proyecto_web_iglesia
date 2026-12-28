# Instrucciones del Proyecto: Sitio Web de Iglesia

## 1. Arquitectura y Stack Tecnológico
* Framework: Next.js App Router (directorio `/app`). Prohibido usar el antiguo directorio `/pages`.
* Renderizado: Prioriza Server Components. Usa la directiva `'use client'` únicamente cuando el componente necesite interactividad del usuario (ej. menú móvil, selector de idiomas).
* Estilos: Utiliza exclusivamente clases de Tailwind CSS. No crees archivos CSS personalizados ni módulos CSS.

## 2. Sistema de Diseño
* **OBLIGATORIO:** Antes de construir o modificar cualquier interfaz, debes leer el archivo `docs/design.md`. Extrae de ahí la paleta de colores, tipografías y reglas de espaciado.
* Enfoque UI/UX: Aplica diseño "mobile-first". Estructura los componentes primero para pantallas pequeñas y utiliza los prefijos `md:` y `lg:` de Tailwind para adaptar el diseño a tablets y computadoras de escritorio.

## 3. Requerimientos Funcionales Específicos
* **Soporte Bilingüe (i18n):** Estructura el directorio `/app` para manejar rutas por idioma (ej. `/app/[lang]`). Utiliza diccionarios locales (archivos JSON) para alternar los textos entre Español e Inglés sin bases de datos.
* **Optimización Fotográfica:** Utiliza siempre el componente `<Image>` de `next/image` para todas las fotografías. Asegúrate de configurar correctamente los atributos `alt` y los tamaños para garantizar carga rápida (lazy loading).
* **Módulo de Contacto:** Construye el formulario de contacto preparando la función de envío (submit) para interactuar con una API de terceros (ej. Formspree o Web3Forms). No escribas código de conexión a bases de datos propias.
* **Multimedia y Geolocalización:**
  - Videos y Mapas: Insértalos mediante `iframe` utilizando la clase de Tailwind `aspect-video` para mantener la proporción responsiva.
  - Documentos PDF: Crea botones de redirección usando etiquetas `<a>` con los atributos `href` (hacia Google Drive), `target="_blank"` y `rel="noopener noreferrer"`.
- **Exportación Estática:** El proyecto debe compilar como sitio estático (`output: 'export'` en `next.config`). Usa `generateStaticParams` en rutas dinámicas como `[lang]` y configura `images: { unoptimized: true }` para compatibilidad con `<Image>` sin servidor Node.js.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
