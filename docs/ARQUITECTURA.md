# Arquitectura â€” Developer Portfolio

## 1. DescripciÃ³n general

Developer Portfolio es un sitio web personal construido mediante
una arquitectura modular basada en Astro y generaciÃ³n estÃ¡tica.

Su propÃ³sito es presentar proyectos de software, habilidades
tÃ©cnicas, experiencia acadÃ©mica y trayectoria profesional.

## 2. Stack tecnolÃ³gico

| TecnologÃ­a    | Responsabilidad                   |
| -------------- | --------------------------------- |
| Astro          | Framework y generaciÃ³n estÃ¡tica |
| TypeScript     | LÃ³gica y tipado estricto         |
| Tailwind CSS   | Estilos y diseÃ±o adaptable       |
| Lucide         | IconografÃ­a                      |
| Node.js        | Entorno de desarrollo             |
| npm            | GestiÃ³n de dependencias          |
| ESLint         | AnÃ¡lisis estÃ¡tico               |
| Prettier       | Formato de cÃ³digo                |
| GitHub Actions | AutomatizaciÃ³n futura            |
| GitHub Pages   | Alojamiento estático              |
| Playwright     | Pruebas automatizadas futuras     |

## 3. Capas de arquitectura

### PresentaciÃ³n

Componentes Astro, layouts, navegaciÃ³n, estilos, iconos
y elementos visuales reutilizables.

### LÃ³gica

Funciones TypeScript responsables de la interactividad,
gestiÃ³n de temas, idiomas y utilidades generales.

### Datos

Archivos estructurados que almacenarÃ¡n informaciÃ³n sobre
proyectos, habilidades y trayectoria.

### DistribuciÃ³n

GeneraciÃ³n de archivos estÃ¡ticos mediante Astro y publicaciÃ³n
automatizada en GitHub Pages.

## 4. Estructura inicial prevista (referencia histórica)

```text
antoniox36.github.io/
â”œâ”€â”€ .github/
â”‚   â””â”€â”€ workflows/
â”œâ”€â”€ .vscode/
â”œâ”€â”€ docs/
â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ images/
â”‚   â””â”€â”€ icons/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ data/
â”‚   â”œâ”€â”€ i18n/
â”‚   â”œâ”€â”€ layouts/
â”‚   â”œâ”€â”€ pages/
â”‚   â”œâ”€â”€ styles/
â”‚   â””â”€â”€ utils/
â”œâ”€â”€ tests/
â”œâ”€â”€ astro.config.mjs
â”œâ”€â”€ package.json
â””â”€â”€ tsconfig.json
```

La estructura serÃ¡ implementada progresivamente.
No todos los directorios existen durante la fase 01.

## 5. Flujo de construcciÃ³n

```text
CÃ³digo fuente
     |
     v
ValidaciÃ³n de tipos y calidad
     |
     v
CompilaciÃ³n mediante Astro
     |
     v
Directorio dist/
     |
     v
GitHub Actions
     |
     v
GitHub Pages
```

## 6. Principios de desarrollo

- SeparaciÃ³n de responsabilidades.
- Componentes reutilizables.
- Tipado estricto.
- DiseÃ±o adaptable.
- Accesibilidad.
- Rendimiento.
- Dependencias justificadas.
- Mantenimiento sencillo.
- Contenido separado de la presentaciÃ³n.

## 7. Seguridad y privacidad

- No almacenar credenciales en el repositorio.
- No publicar informaciÃ³n personal sensible.
- Revisar las dependencias incorporadas.
- Excluir archivos de entorno mediante .gitignore.
- Evitar servicios externos innecesarios.

## 8. Restricciones

La primera versiÃ³n no utilizarÃ¡ backend, base de datos
ni frameworks adicionales de interfaz.

El proyecto deberÃ¡ mantener compatibilidad con alojamiento
estÃ¡tico mediante GitHub Pages.

## 9. Estado de la arquitectura

Referencia histórica: arquitectura base de la versión 0.1.0.

- types/site.ts: configuración tipada e idiomas admitidos.
- data/site.ts: datos centrales del sitio.
- i18n/ui.ts: textos de interfaz en español e inglés.
- layouts/BaseLayout.astro: estructura y metadatos por idioma.
- components/ui/Container.astro: ancho y márgenes compartidos.
- components/layout/: cabecera, navegación y pie.
- components/common/ThemeScript.astro: gestión del tema.
- components/sections/HomePage.astro: presentación compartida.
- pages/index.astro y pages/en/index.astro: rutas estáticas.
- styles/global.css: Tailwind y colores de ambos temas.

Todas las rutas anteriores son relativas a src/.

Astro genera las versiones española e inglesa compartiendo componentes.
La navegación de idioma utiliza astro:i18n.
La preferencia visual se guarda en localStorage.

Pendiente: identidad visual definitiva, contenido del portafolio,
SEO avanzado, pruebas automatizadas y despliegue.

## Arquitectura visual v0.2.0

### Componentes

- common/ThemeScript.astro: gestion de apariencia.
- icons/GitHubIcon.astro: icono SVG reutilizable.
- layout/SiteHeader.astro: navegacion principal.
- layout/SiteFooter.astro: pie de pagina bilingue.
- sections/HomePage.astro: composicion de inicio.
- sections/Hero.astro: presentacion principal.
- sections/FeaturedProjects.astro: proyectos destacados.
- sections/TechStack.astro: tecnologias.
- ui/Brand.astro: identidad visual.
- ui/Container.astro: contenedor reutilizable.
- ui/ProjectCard.astro: presentacion de proyectos.
- ui/ProjectVisual.astro: recursos visuales.
- ui/Terminal.astro: terminal interactiva.

### Datos y tipos

- data/site.ts: configuracion general.
- data/projects.ts: informacion de proyectos.
- types/site.ts: tipos generales.
- types/project.ts: tipos de proyectos.
- i18n/ui.ts: traducciones de interfaz.

### Estilos

- styles/global.css: sistema visual compartido.
- styles/refinements.css: ajustes de composicion responsive.

### Recursos

Los recursos graficos se organizan dentro de src/assets.
Las representaciones conceptuales se diferencian de las
capturas reales de los sistemas.

### Despliegue

.github/workflows/deploy.yml automatiza la instalacion,
validacion, compilacion y publicacion del directorio dist.

## Revision visual y funcional - 2026-12-15

### Componentes de demostracion

- src/components/demos/PrevexDemo.astro
- src/components/demos/AireCentinelaDemo.astro
- src/components/projects/ProductShowcase.astro

ProductShowcase centraliza la seleccion de demostraciones
y galerias de productos.

### Capas de estilos

- global.css: fundamentos.
- refinements.css: ajustes iniciales.
- editorial.css: identidad global.
- product-themes.css: identidades individuales.
- demos.css: ventanas interactivas.
- projects.css: catalogo y casos de estudio.
- polish.css: refinamiento espacial pendiente de validar.

MotionScript.astro introduce animaciones progresivas
mediante IntersectionObserver, pendiente de validacion.
