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
| GitHub Actions | Automatización futura           |
| GitHub Pages   | Alojamiento previsto            |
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

## 4. Estructura prevista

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

La estructura será implementada progresivamente.
No todos los directorios existen durante la fase 01.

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

Estado: implementación parcial de la fase 02.

### Base implementada

| Archivo                      | Responsabilidad                              |
| ---------------------------- | -------------------------------------------- |
| src/types/site.ts            | Contrato SiteConfig y tipo Locale            |
| src/data/site.ts             | Datos básicos centralizados del sitio        |
| src/layouts/BaseLayout.astro | Documento HTML, metadatos y estilos globales |
| src/pages/index.astro        | Contenido provisional de la página principal |
| src/styles/global.css        | Entrada de Tailwind CSS                      |

El layout importa la hoja global y recibe el contenido mediante slot.
También permite personalizar el título y la descripción de cada página.

La URL de producción continúa definida en astro.config.mjs.

El tipo Locale prepara el tipado para español e inglés.
La internacionalización funcional todavía está pendiente.

### Pendiente dentro de la fase 02

- Componentes reutilizables.
- Estructura de navegación.
- Fundamentos de temas claro y oscuro.
- Fundamentos de internacionalización.
- Validación y cierre de la arquitectura base.

Los directorios y componentes se incorporarán conforme sean necesarios.
