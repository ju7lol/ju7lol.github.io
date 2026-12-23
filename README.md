# ju7lol — Portafolio

Sitio estático hecho con [Astro](https://astro.build) y TypeScript, publicado en
[ju7lol.github.io](https://ju7lol.github.io).

## Comandos

Requiere Node 22.24.0 (ver `.nvmrc`).

| Comando           | Acción                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Instala dependencias                            |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`      |
| `npm run build`   | Revisa tipos y genera el sitio en `dist/`       |
| `npm run preview` | Sirve el build de producción en local           |

## Dónde está cada cosa

- `src/data/site.ts`: nombre, URL, SEO y canales de contacto.
- `src/data/projects.ts` y `src/data/experience.ts`: contenido de proyectos y experiencia.
- `src/i18n/es.ts`: todos los textos de la interfaz.
- `src/styles/`: tokens de diseño y estilos globales.

Para añadir capturas reales de un proyecto, guárdalas en `src/assets/work/<proyecto>/`, impórtalas en
`projects.ts` y agrégalas a `screenshots`. La galería del caso de estudio aparece en cuanto hay alguna.

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila el sitio y lo publica en GitHub
Pages. En el repositorio, Settings → Pages → Source debe estar en **GitHub Actions**.

`package.json` → `overrides.svgo` fuerza versiones parcheadas de `css-select` / `css-what`. Se puede quitar
cuando `svgo` las incluya por sí mismo.
