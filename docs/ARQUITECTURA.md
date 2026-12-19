# Arquitectura — Developer Portfolio

## 1. Descripción general

Developer Portfolio es un sitio web personal construido mediante
una arquitectura modular basada en Astro y generación estática.

Su propósito es presentar proyectos de software, habilidades
técnicas, experiencia académica y trayectoria profesional.

## 2. Stack tecnológico

| Tecnología     | Responsabilidad                 |
| -------------- | ------------------------------- |
| Astro          | Framework y generación estática |
| TypeScript     | Lógica y tipado estricto        |
| Tailwind CSS   | Estilos y diseño adaptable      |
| Lucide         | Iconografía                     |
| Node.js        | Entorno de desarrollo           |
| npm            | Gestión de dependencias         |
| ESLint         | Análisis estático               |
| Prettier       | Formato de código               |
| GitHub Actions | Validación y despliegue         |
| GitHub Pages   | Alojamiento estático            |
| Playwright     | Pruebas automatizadas futuras   |

## 3. Capas de arquitectura

### Presentación

Componentes Astro, layouts, navegación, estilos, iconos
y elementos visuales reutilizables.

### Lógica

Funciones TypeScript responsables de la interactividad,
gestión de temas, idiomas y utilidades generales.

### Datos

Archivos estructurados que almacenarán información sobre
proyectos, habilidades y trayectoria.

### Distribución

Generación de archivos estáticos mediante Astro y publicación
automatizada en GitHub Pages.

## 4. Estructura inicial prevista (referencia histórica)

```text
antoniox36.github.io/
├── .github/
│   └── workflows/
├── .vscode/
├── docs/
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── components/
│   ├── data/
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── utils/
├── tests/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Esta estructura refleja la planificación inicial; consultar las capas actuales al final del documento.

## 5. Flujo de construcción

```text
Código fuente
     |
     v
Validación de tipos y calidad
     |
     v
Compilación mediante Astro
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

- Separación de responsabilidades.
- Componentes reutilizables.
- Tipado estricto.
- Diseño adaptable.
- Accesibilidad.
- Rendimiento.
- Dependencias justificadas.
- Mantenimiento sencillo.
- Contenido separado de la presentación.

## 7. Seguridad y privacidad

- No almacenar credenciales en el repositorio.
- No publicar información personal sensible.
- Revisar las dependencias incorporadas.
- Excluir archivos de entorno mediante .gitignore.
- Evitar servicios externos innecesarios.

## 8. Restricciones

La primera versión no utilizará backend, base de datos
ni frameworks adicionales de interfaz.

El proyecto deberá mantener compatibilidad con alojamiento
estático mediante GitHub Pages.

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

Esta sección describe la base histórica de 0.1.0; las secciones siguientes registran su evolución.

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
- polish.css: refinamiento espacial y estados de animación; aceptación visual pendiente.

La revisión del 19/12/2026 detectó que MotionScript.astro estaba vacío.
Ahora carga utils/motion.ts, que aplica IntersectionObserver a los proyectos
marcados con data-reveal. El contenido queda visible sin JavaScript, con movimiento
reducido o si falla el observador. El foco de teclado revela el proyecto de inmediato.

Las pruebas unitarias se ejecutan con npm test y forman parte de npm run validate.
El workflow ci.yml valida pull requests sin publicar. deploy.yml conserva la
publicación de main. La revisión visual en navegador sigue pendiente.
