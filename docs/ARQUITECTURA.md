# Arquitectura — Developer Portfolio

Estado de la rama de revisión al 21/12/2026. Arquitectura estática y modular con
Astro, TypeScript y Tailwind CSS; publicación en GitHub Pages.

## Capas

| Capa         | Responsabilidad                                        | Ubicación                      |
| ------------ | ------------------------------------------------------ | ------------------------------ |
| Datos        | Configuración, proyectos, casos y perfil bilingüe      | `src/data/`                    |
| Tipos        | Idiomas, configuración, proyectos y casos de estudio   | `src/types/`                   |
| Interfaz     | Textos compartidos y navegación localizada             | `src/i18n/ui.ts`               |
| Presentación | Componentes de página, demos y elementos reutilizables | `src/components/`              |
| Estructura   | Documento, metadatos, cabecera, pie y scripts          | `src/layouts/BaseLayout.astro` |
| Rutas        | Inicio, catálogo y cuatro casos por idioma             | `src/pages/`                   |
| Lógica       | Rutas de proyecto y aparición progresiva               | `src/utils/`                   |
| Entrega      | Validación de PR y despliegue de main                  | `.github/workflows/`           |

## Rutas generadas

| Página   | Español            | Inglés               |
| -------- | ------------------ | -------------------- |
| Inicio   | `/`                | `/en/`               |
| Catálogo | `/proyectos/`      | `/en/projects/`      |
| Caso     | `/proyectos/{id}/` | `/en/projects/{id}/` |

IDs: `prevex`, `atenea`, `airecentinela`, `dexnova`. Total: **12 páginas**.
Los archivos `[id].astro` generan las rutas desde `projects`. El selector de idioma
conserva el caso o catálogo actual. Perfil (`#about`) y tecnologías (`#technologies`)
son secciones del inicio, no rutas adicionales.

## Datos y componentes activos

- `data/site.ts`: identidad, descripción y enlaces generales.
- `data/projects.ts`: cuatro proyectos; `repository` puede ser `null` para evitar
  enlaces vacíos o publicación de repositorios privados.
- `data/case-studies.ts`: contexto, solución, características y estructura técnica.
- `data/profile.ts`: perfil, forma de trabajo y tres hitos de formación/aprendizaje.
  Textos tipados como `LocalizedText`; no hay escalas de dominio.
- `sections/HomePage.astro`: Hero → FeaturedProjects → Profile → TechStack.
- `sections/Profile.astro`: dos columnas en escritorio y una en móvil, estilos
  encapsulados y detalles desplegables para ampliar formación y método.
- `projects/ProjectCard.astro`: tarjeta visual compartida por inicio y catálogo.
- `projects/ProjectLogo.astro`: recursos originales de PREVEX/Atenea, emblema conceptual
  de AireCentinela y launcher original de DexNova. Los iconos se sirven en PNG. Procedencia en RECURSOS_VISUALES.md.
- `projects/ProjectCatalog.astro` y `ProjectDetail.astro`: vistas derivadas de datos.
- `projects/ProductShowcase.astro`: galería de Atenea, demos de PREVEX/AireCentinela
  o resumen técnico `DexNovaOverview.astro`, explícitamente no presentado como captura.
  Solo se carga en el caso individual, no en portada ni catálogo.
- `layout/SiteHeader.astro`: navegación, temas y cambio de idioma. Dos filas en
  móvil, monograma compacto y posición no fija; tres enlaces principales.
- `ui/Brand.astro` y `layout/SiteFooter.astro`: identidad y contacto por correo,
  enlace GitHub y restauración del tema del sistema.

`ui/Terminal.astro`, `ui/ProjectCard.astro`, `ui/ProjectVisual.astro` y `ui/Container.astro`
se conservan como componentes anteriores; no describirlos como la portada vigente.

## Estilos

BaseLayout importa `global.css`, `product-themes.css` y `demos.css`. Las páginas
de catálogo/caso importan además `projects.css`. Los componentes añaden estilos
encapsulados. Se eliminaron refinements.css, editorial.css y polish.css.

- `global.css`: única definición de contenedor y tokens de tema; Tailwind, botones,
  tipografía compartida, grilla de tarjetas, foco, aparición y movimiento reducido.
- `product-themes.css`: identidad de las demostraciones.
- `demos.css`: simulaciones de riesgo y ambiente.
- `projects.css`: casos, catálogo y detalles técnicos desplegables.

Los márgenes anidados deben revisarse en móvil. No ocultar desbordamientos globales
para disimular errores de ancho. Mantener objetivos táctiles y texto legible.

## Interactividad y accesibilidad

- ThemeScript se ejecuta en head antes de pintar. Sin elección guardada sigue el
  sistema; el botón sol/luna alterna claro/oscuro y guarda la preferencia. El pie
  permite borrarla y volver al sistema. Sin JavaScript se ocultan los controles.
  Se sincronizan cambios del sistema y entre pestañas; localStorage es opcional.
- MotionScript carga `utils/motion.ts`. Los elementos `data-reveal` están visibles
  por defecto; IntersectionObserver anima solo los que quedan fuera de la ventana.
- Movimiento reducido, foco de teclado o fallo del observador no dejan contenido oculto.
- Demos y galerías emplean componentes y APIs nativas; no requieren React ni backend.
- Las imágenes originales se procesan con Astro. Datos sintéticos y resúmenes
  conceptuales están etiquetados. DexNova no incluye APK ni recursos privados.

## Calidad y distribución

`npm run validate` ejecuta tipos → lint → formato → pruebas → build.
`npm test` usa el ejecutor de Node.js para siete casos de movimiento y siete casos de tema.
Playwright no es una dependencia del proyecto ni hay una suite E2E implementada.

`ci.yml` valida pull requests con permisos de lectura. `deploy.yml` publica main
en GitHub Pages tras la validación. `dist/` es salida generada, no fuente editable.

La copia privada de Sites se genera desde el mismo build para revisión del usuario.
No sustituye GitHub Pages, no modifica la audiencia del repositorio y no añade
configuración de Sites al proyecto Astro. Debe actualizarse después de cambios
visibles; su publicación no implica que main haya recibido esos cambios.

## Límites

Sin backend ni base de datos. No guardar credenciales o información sensible.
No inventar hechos del perfil ni evidencia de proyectos. La validación técnica,
la aceptación del usuario y el despliegue son comprobaciones distintas; consultar
PROGRESO y el informe de revisión para su estado.
