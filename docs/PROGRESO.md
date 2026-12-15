# Registro de progreso — Developer Portfolio

## 1. Información general

| Campo           | Información                        |
| --------------- | ---------------------------------- |
| Proyecto        | Developer Portfolio                |
| Autor           | Antonio Ramos                      |
| GitHub          | Antoniox36                         |
| Fecha de inicio | 14/12/2026                         |
| Versión actual  | 0.0.1                              |
| Rama principal  | main                               |
| Estado          | Arquitectura base en desarrollo    |
| Fase actual     | 02 — Arquitectura y modularización |

Repositorio:

https://github.com/Antoniox36/antoniox36.github.io

URL prevista:

https://antoniox36.github.io

## 2. Objetivo

Desarrollar un portafolio personal profesional que permita
presentar proyectos de software, conocimientos técnicos,
experiencia académica y trayectoria profesional.

El sitio será bilingüe, adaptable, accesible y compatible
con temas claro y oscuro.

## 3. Entorno de desarrollo

| Herramienta        | Versión    |
| ------------------ | ---------- |
| Sistema operativo  | Windows    |
| Terminal           | PowerShell |
| Visual Studio Code | 1.150.0    |
| Git                | 2.54.0     |
| FNM                | 1.39.0     |
| Node.js            | 24.24.0    |
| npm                | 11.21.3    |
| Astro              | 7.5.1      |
| TypeScript         | 6.0.3      |
| Tailwind CSS       | 4.3.5      |
| Lucide             | 1.91.0     |
| ESLint             | 10.17.0    |
| Prettier           | 3.10.3     |

## 4. Plan general

| Fase | Descripción                      | Estado      |
| ---- | -------------------------------- | ----------- |
| 00   | Preparación del entorno          | Completada  |
| 01   | Inicialización del proyecto      | Completada  |
| 02   | Arquitectura y modularización    | En progreso |
| 03   | Identidad visual                 | Pendiente   |
| 04   | Página principal                 | Pendiente   |
| 05   | Portafolio de proyectos          | Pendiente   |
| 06   | Trayectoria y habilidades        | Pendiente   |
| 07   | Internacionalización             | Pendiente   |
| 08   | SEO, accesibilidad y rendimiento | Pendiente   |
| 09   | Pruebas automatizadas            | Pendiente   |
| 10   | Despliegue                       | Pendiente   |
| 11   | Lanzamiento estable              | Pendiente   |

## 5. Fase 00 — Preparación del entorno

Fecha: 14/12/2026.

- [x] Definición del proyecto.
- [x] Selección del stack tecnológico.
- [x] Verificación de Git.
- [x] Verificación de Visual Studio Code.
- [x] Instalación de FNM.
- [x] Instalación de Node.js.
- [x] Instalación de npm.
- [x] Configuración del perfil de PowerShell.
- [x] Instalación de extensiones de VS Code.
- [x] Verificación del entorno.

Resultado: fase completada.

## 6. Fase 01 — Inicialización del proyecto

Fecha de inicio: 14/12/2026.

- [x] Creación del proyecto Astro.
- [x] Selección de plantilla mínima.
- [x] Inicialización del repositorio Git.
- [x] Primera ejecución local.
- [x] Instalación de Tailwind CSS.
- [x] Instalación de Lucide.
- [x] Instalación de TypeScript.
- [x] Instalación de Astro Check.
- [x] Instalación de ESLint.
- [x] Instalación de Prettier.
- [x] Configuración de .gitignore.
- [x] Configuración de .editorconfig.
- [x] Configuración de .node-version.
- [x] Configuración de Astro.
- [x] Configuración de ESLint.
- [x] Configuración de Prettier.
- [x] Configuración de Visual Studio Code.
- [x] Creación de comandos personalizados de npm.
- [x] Creación del repositorio remoto.
- [x] Vinculación de main con origin/main.
- [x] Publicación del commit inicial de Astro.
- [x] Actualización del README.
- [x] Creación del CHANGELOG.
- [x] Documentación de arquitectura.
- [x] Registro de decisiones técnicas.
- [x] Registro de progreso.
- [x] Configuración de .gitattributes.
- [x] Validación integral.
- [x] Commit de configuración.
- [x] Publicación y revisión de los cambios.
- [x] Cierre de la fase 01.

Resultado: fase completada mediante el commit 4250424.

## 7. Registro de incidencias

### INC-001 — Inicialización de FNM

Problema:

FNM, Node.js y npm no eran reconocidos al abrir
una nueva sesión de PowerShell.

Solución:

Se configuró el perfil de PowerShell para localizar
el ejecutable de FNM, agregar su directorio al PATH
e inicializar el gestor de versiones.

La solución fue verificada mediante una nueva terminal.

Consideración:

Si una actualización modifica el directorio de FNM,
deberá revisarse el perfil de PowerShell.

Estado: Resuelta.

### INC-002 — Advertencias DEP0169

Problema:

Durante la instalación de extensiones de Visual Studio Code
aparecieron advertencias relacionadas con url.parse().

Resultado:

Todas las extensiones se instalaron correctamente.

Estado: Sin impacto funcional observado.

### INC-003 — Configuración obsoleta de TypeScript

Problema:

Visual Studio Code identificó typescript.tsdk
como una propiedad obsoleta.

Solución:

Se reemplazó por js/ts.tsdk.path en el archivo
.vscode/settings.json.

Estado: Corrección aplicada.

### INC-004 — Normalización de saltos de línea

Problema:

Git generaba advertencias relacionadas con la conversión
de saltos de línea LF a CRLF en Windows.

Solución aplicada:

- Creación del archivo .gitattributes.
- Configuración local de core.autocrlf.
- Normalización de archivos de texto mediante LF.
- Conservación de CRLF para scripts BAT y CMD.

Estado: Resuelta. Normalización verificada mediante Git.

## 8. Resultados de pruebas

| Prueba                           | Resultado |
| -------------------------------- | --------- |
| Servidor local                   | Correcto  |
| Respuesta HTTP                   | 200       |
| Compilación estática             | Exitosa   |
| Páginas generadas                | 1         |
| Último tiempo de compilación     | 648 ms    |
| Astro Check: errores             | 0         |
| Astro Check: advertencias        | 0         |
| Astro Check: sugerencias         | 0         |
| ESLint                           | Correcto  |
| Prettier: archivos seleccionados | Correcto  |
| Validación integral              | Exitosa   |

### Validación de la fase 02 — Bloque 1

- Astro Check: 0 errores, 0 advertencias y 0 sugerencias.
- ESLint: correcto.
- Prettier: correcto.
- Compilación estática: exitosa; 1 página generada.
- git diff --check: sin incidencias.
- Servidor de desarrollo: iniciado en http://localhost:4321.
- Revisión visual en escritorio: estilos, icono y contenido visibles.
- Navegación por teclado y adaptación móvil: pendientes de comprobación.

## 9. Historial de commits

| Hash    | Descripción                                                     |
| ------- | --------------------------------------------------------------- |
| d8073b5 | Initial commit from Astro                                       |
| 4250424 | chore: initialize portfolio project and development environment |

Próximo commit previsto:

feat: add base layout and typed site configuration

Su hash se registrará después de confirmar el commit y su publicación.

## 10. Versionado previsto

| Versión | Objetivo                            |
| ------- | ----------------------------------- |
| 0.0.1   | Inicialización del proyecto         |
| 0.1.0   | Arquitectura base                   |
| 0.2.0   | Identidad visual y página principal |
| 0.3.0   | Portafolio de proyectos             |
| 0.4.0   | Internacionalización                |
| 1.0.0   | Primera versión estable             |

## 11. Metodología de trabajo

1. Definir los objetivos de cada bloque.
2. Proporcionar comandos para crear archivos y directorios.
3. Indicar la ubicación exacta de cada archivo.
4. Implementar el código completo.
5. Ejecutar las pruebas correspondientes.
6. Corregir las incidencias detectadas.
7. Actualizar la documentación.
8. Realizar commit y push.
9. Revisar el repositorio remoto.
10. Avanzar a la siguiente etapa.

## 12. Restricciones

- No incorporar backend ni base de datos inicialmente.
- No agregar dependencias sin justificación.
- No almacenar credenciales en Git.
- No publicar información personal sensible.
- Mantener compatibilidad con GitHub Pages.
- Conservar package-lock.json.
- Mantener actualizada la documentación.

### 13. Punto de continuación

La fase 01 está completada y publicada mediante el commit 4250424.

La fase 02 — Arquitectura y modularización está en progreso.

### Bloque 1 — Configuración y layout

Implementado y validado localmente:

- src/types/site.ts: contrato de configuración y tipo Locale.
- src/data/site.ts: datos básicos centralizados del sitio.
- src/layouts/BaseLayout.astro: estructura HTML y metadatos básicos.
- Importación de global.css desde el layout.
- Enlace para saltar al contenido mediante teclado.
- src/pages/index.astro: presentación provisional con Tailwind y Lucide.

El tipo Locale contempla español e inglés, pero todavía no se han
implementado traducciones ni rutas por idioma.

La página provisional utiliza español y un tema claro.
La identidad visual definitiva corresponde a la fase 03.

### Estado de entrega

Validación técnica local completada.
Revisión visual en escritorio completada.
Comprobación móvil y navegación por teclado pendientes.
Commit y publicación del bloque pendientes de confirmación.

### Siguiente bloque

Bloque 2: componentes reutilizables y estructura de navegación.

Después se implementarán las bases de temas e internacionalización.
La fase 02 se cerrará con documentación y validación integral.
