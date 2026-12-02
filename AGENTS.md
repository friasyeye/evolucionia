# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


# Web de Evolución IA

## Stack
- Next.js 16 (App Router, React 19, TypeScript estricto)
- Tailwind CSS v4 y `cn()` de `src/lib/utils.ts`

## Comandos
- `npm run dev`: servidor de desarrollo
- `npm run check`: lint, typecheck y build

## Estilo de código
- TypeScript estricto, sin `any`
- Exports con nombre, componentes en PascalCase, utilidades en camelCase
- Clases de Tailwind, indentación de 2 espacios, mobile-first

## Estructura
```
src/app/                    # Rutas
src/components/site/
  layout/                   # Cabecera y pie
  home/                     # Secciones de la home
  servicios/                # Índice de servicios
  service-page/             # Plantilla y contenido de cada servicio
  casos-de-exito/           # Plantilla y contenido de cada caso
  contacto/                 # Formulario de contacto
  shared/                   # Componentes comunes e iconos
public/images/              # Imágenes
public/seo/                 # Favicon
```
