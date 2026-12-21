# Registro de progreso — Developer Portfolio

## 1. Información general

| Campo           | Información         |
| --------------- | ------------------- |
| Proyecto        | Developer Portfolio |
| Autor           | Antonio Ramos       |
| GitHub          | Antoniox36          |
| Fecha de inicio | 14/12/2026          |
| Versión actual  | 0.2.0               |
| Rama principal  | main                |
| Estado          | Desarrollo activo   |
| Fase actual     | 06 - Revisión       |

Repositorio:

https://github.com/Antoniox36/antoniox36.github.io

URL de producción:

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

| Fase | Descripción                      | Estado                                          |
| ---- | -------------------------------- | ----------------------------------------------- |
| 00   | Preparación del entorno          | Completada                                      |
| 01   | Inicialización del proyecto      | Completada                                      |
| 02   | Arquitectura y modularización    | Completada                                      |
| 03   | Identidad visual                 | Completada                                      |
| 04   | Página principal                 | Completada                                      |
| 05   | Portafolio de proyectos          | Aceptada; integración pendiente                 |
| 06   | Trayectoria y habilidades        | Implementada en revisión                        |
| 07   | Internacionalización             | Parcial                                         |
| 08   | SEO, accesibilidad y rendimiento | Parcial                                         |
| 09   | Pruebas automatizadas            | Parcial: siete pruebas de movimiento            |
| 10   | Despliegue                       | Despliegue verificado; revisión final pendiente |
| 11   | Lanzamiento estable              | Pendiente                                       |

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

## 8. Resultados históricos de pruebas (fases 01 y 02)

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

| Hash    | Descripción                                                      |
| ------- | ---------------------------------------------------------------- |
| d8073b5 | Initial commit from Astro                                        |
| 4250424 | chore: initialize portfolio project and development environment  |
| cdb502e | feat: add base layout and typed site configuration               |
| bbde374 | feat: complete base architecture with themes and bilingual pages |

Implementación publicada. La tabla anterior conserva los primeros commits;
la revisión vigente parte de `02432e8` (consolidación del contexto).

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
2. Crear o modificar los archivos autorizados; proporcionar comandos cuando se soliciten.
3. Indicar la ubicación exacta de cada archivo.
4. Implementar bloques completos en la rama de revisión.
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

## 13. Punto de continuación — 20/12/2026

Versión del paquete: **0.2.0**. La entrega 0.3.0 está pendiente de integración;
no se ha publicado una etiqueta ni una nueva versión de producción.

- Fase 05: cuatro proyectos bilingües, incluido DexNova; ajustes de cabecera y
  nombre en móvil aceptados por Antonio al pedir continuar con la documentación.
- Fase 06: perfil y trayectoria implementados en español e inglés. Formación,
  método de trabajo y aprendizaje aplicado, sin experiencia o credenciales inventadas.
- Perfil se incorpora al inicio mediante datos separados y un componente reutilizable.
  La cabecera conserva tres entradas: Inicio, Proyectos y Perfil.
- Pruebas actuales: siete casos de movimiento; compilación de doce páginas.
  La auditoría E2E y la de accesibilidad siguen pendientes, aunque exista aceptación visual.
- Cambios en PR #1 y copia privada de revisión; main sigue separado de esta entrega.
- Próximo paso: revisión de Perfil, después fase 07 (auditoría de internacionalización).

Evidencias y límites: [revisión técnica](REVISION_2026-12-19.md).

## 14. Fase 06 — Perfil y trayectoria

- [x] Datos confirmados y tipados en `src/data/profile.ts`.
- [x] Formación técnica y universitaria, con fecha solo donde fue confirmada.
- [x] Forma de trabajo modular, coordinación y apoyo de IA descritos con transparencia.
- [x] Componente bilingüe y adaptación a una columna en móvil.
- [x] Enlace desde cabecera y acceso al bloque de tecnologías.
- [ ] Aceptación del nuevo texto y presentación por Antonio.

## Historial — Consolidación v0.2.0

### Fases 03 y 04: identidad visual y pagina de inicio

- Identidad visual Digital Workspace.
- Monograma personal AR.
- Terminal interactiva.
- Pagina de inicio bilingue.
- Presentacion de proyectos destacados.
- Recursos graficos originales de Sistema Atenea y PREVEX.
- Visualizaciones conceptuales de PREVEX y AireCentinela AI.
- Tecnologias organizadas por categorias.
- Componentes reutilizables de interfaz.
- Refinamientos de distribucion y tipografia responsive.

### Incidencias atendidas

- Importacion incompatible del icono Github de Lucide.
- Advertencia del editor sobre @theme de Tailwind CSS.
- Sobrescritura accidental de BaseLayout.astro.
- Incompatibilidad del despliegue automatico mediante Jekyll.

### Infraestructura

Se incorpora un workflow de GitHub Actions para validar,
compilar y desplegar el sitio estatico generado por Astro.

La configuracion se adelanta respecto a la fase 10.
El workflow de main `02432e8` finalizó correctamente; véase la revisión del 19/12/2026.

### Pendientes registrados en esa etapa

- Refinar la identidad del tema claro.
- Revisar contraste y consistencia cromatica.
- Mejorar el aprovechamiento del espacio.
- Incorporar iconos de tecnologias.
- Ampliar las evidencias visuales de los proyectos.
- Completar la auditoria responsive y de accesibilidad.

### Continuación histórica

La fase 05 incorporó el catálogo y los casos de estudio. El estado vigente figura en la sección 13.

## Historial — Revisión visual y funcional del 15/12/2026

### Resultados de aceptacion

| Apartado                    | Resultado |
| --------------------------- | --------- |
| Inicio                      | 2/3       |
| PREVEX                      | 3/3       |
| Atenea                      | 3/3       |
| AireCentinela               | 4/4       |
| Temas, idiomas y responsive | 4/4       |
| Total                       | 16/17     |

En esa revisión, la distribución espacial quedó pendiente y la fase 05 permaneció
abierta. Los ajustes posteriores y la aceptación actual constan en la sección 13.

## Rediseño transversal — 21/12/2026

Solicitado tras revisar el sitio como empleador, responsable de contratación y
cliente potencial. Ajusta fases 03–06 sin cambiar el orden del plan.

- [x] Cabecera y nombre compactos; tarjetas compartidas y demos solo en casos.
- [x] Botón sol/luna, sistema por defecto y restauración del automático.
- [x] Contacto por correo autorizado; perfil y tecnologías abreviados.
- [x] Logos originales de PREVEX/Atenea y propuesta conceptual de AireCentinela.
- [x] Estilos globales consolidados y pruebas de regresión del tema.
- [x] Obtener logo original de DexNova y servir todos los iconos en PNG.
- [x] Rediseño aceptado por Antonio el 21/12/2026.
- [ ] Integrar PR #1 y publicar 0.3.0 cuando corresponda.

Las aprobaciones anteriores se conservan como historial, no como validación de
esta composición nueva. Detalles: REDISENO.md y RECURSOS_VISUALES.md.

## Actualización de DexNova e iconos — 21/12/2026

Antonio confirmó DexNova terminada y aceptó el rediseño. El acceso a PokedexApi
ya funciona; su README de develop confirma la instalación personal 2.0.0. Se
sustituye el icono provisional por el launcher original dn_launcher, convertido
sin rediseñarlo de VectorDrawable a PNG de 512 px. Fuente: recurso mipmap-anydpi
dn_launcher.xml, blob 7c56d40c75299724fff5f194c19e07d76a6d9b9a.

Los cuatro iconos de proyecto se sirven como PNG con transparencia. Capturas de
interfaz conservan WebP. No se publica código ni APK de DexNova, ni se cambia la
visibilidad de su repositorio. Las menciones anteriores a falta de acceso o
proyecto en desarrollo quedan como historial y son sustituidas por este estado.
