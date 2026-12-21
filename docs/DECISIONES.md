# Registro de decisiones técnicas

Este documento registra las decisiones tecnológicas
y arquitectónicas del proyecto Developer Portfolio.

## ADR-001 — Framework principal

Estado: Aceptada.

Decisión: utilizar Astro.

Justificación: permite generar sitios estáticos mediante
componentes reutilizables y reducir el JavaScript enviado
al navegador.

## ADR-002 — Lenguaje

Estado: Aceptada.

Decisión: utilizar TypeScript en modo estricto.

Justificación: mejorar la detección de errores,
el mantenimiento y la consistencia del código.

## ADR-003 — Sistema de estilos

Estado: Aceptada.

Decisión: utilizar Tailwind CSS 4 mediante su integración
con Vite.

Justificación: facilitar el diseño adaptable y mantener
consistencia visual.

## ADR-004 — Alojamiento

Estado: Aceptada.

Decisión: utilizar GitHub Pages.

Justificación: publicar el portafolio estático sin contratar
inicialmente un servicio de alojamiento adicional.

## ADR-005 — Arquitectura estática

Estado: Aceptada.

Decisión: no incorporar backend ni base de datos
durante la primera versión.

Justificación: reducir la complejidad y facilitar
el mantenimiento y despliegue.

## ADR-006 — Gestión de dependencias

Estado: Aceptada.

Decisión: utilizar npm y conservar package-lock.json.

Justificación: garantizar instalaciones reproducibles.

## ADR-007 — Entorno de Node.js

Estado: Aceptada.

Decisión: utilizar FNM y Node.js 24.24.0 LTS.

Justificación: mantener una versión consistente mediante
el archivo .node-version.

## ADR-008 — Calidad de código

Estado: Aceptada.

Decisión: utilizar ESLint, Prettier y Astro Check.

Justificación: detectar errores y mantener consistencia
en el código fuente.

## ADR-009 — Internacionalización

Estado: Aceptada e implementada parcialmente.

Decisión: ofrecer contenido en inglés y español.

Justificación: ampliar el alcance del portafolio
a una audiencia nacional e internacional.

## ADR-010 — Control de versiones

Estado: Aceptada.

Decisión: utilizar Git, Conventional Commits y SemVer.

Justificación: mantener un historial organizado
y facilitar el seguimiento del desarrollo.

## ADR-011 — Iconografía

Estado: Aceptada.

Decisión: utilizar Lucide.

Justificación: mantener una iconografía consistente
y reutilizable.

## ADR-012 — Identidad visual

Estado: Aceptada e implementada parcialmente.

Decisión: implementar un diseño minimalista, adaptable
y compatible con temas claro y oscuro.

La fase 03 estableció la identidad Digital Workspace; los refinamientos
editoriales y la aceptación visual final se registran en CONTEXTO.md.

## ADR-013 — Documentación

Estado: Aceptada.

Decisión: mantener el README principal en inglés
y la documentación interna en español.

Justificación: facilitar la presentación internacional
y el mantenimiento del proyecto.

## ADR-014 — Repositorio remoto

Estado: Aceptada.

Decisión: utilizar un repositorio público en GitHub
desde las primeras etapas del desarrollo.

Justificación: facilitar la revisión del código,
el seguimiento de commits y la continuidad del proyecto.

## ADR-015 — Validación integral

Estado: Aceptada.

Decisión: centralizar las comprobaciones del proyecto
mediante npm run validate.

Justificación: establecer un procedimiento uniforme
de validación antes de integrar cambios.

## Historial de decisiones de consolidación v0.2.0

### Identidad visual

Se adopta Digital Workspace como identidad del portafolio,
con una estetica inspirada en entornos de desarrollo.

### Evidencias de proyectos

Se priorizan capturas originales, logotipos y diagramas
tecnicos sobre imagenes decorativas generadas por IA.

VeloApex queda excluido del catalogo inicial.

### Iconografia

Se conserva Lucide para iconos generales y se utiliza
un componente SVG independiente para GitHub.

### Temas

Se mantienen los modos claro, oscuro y automatico.
El refinamiento del modo claro quedó pendiente en esa etapa; consultar el estado vigente en CONTEXTO.md.

### Despliegue automatizado

Se sustituye la compilacion predeterminada de Jekyll
por un workflow de GitHub Actions compatible con Astro.

La publicacion requiere superar npm run validate.

## Historial de revisión visual y funcional — 15/12/2026

### Identidad visual y demostraciones

- Mantener una identidad editorial global.
- PREVEX: verde petroleo.
- Atenea: dorado y azul profundo.
- AireCentinela: azul y cian.
- Priorizar capturas originales cuando existan.
- Identificar explicitamente los datos simulados.
- Reutilizar componentes entre rutas.
- Utilizar CSS y APIs nativas para animaciones.
- Respetar prefers-reduced-motion.
- No incorporar dependencias innecesarias.

## ADR-016 — Animaciones progresivas y validación de cambios

Estado: Aceptada (19/12/2026).

El contenido se entrega visible. Solo los proyectos fuera de la ventana se animan
con IntersectionObserver. Movimiento reducido, fallo del observador y navegación
por teclado no deben dejar contenido oculto. Las pruebas de esta lógica utilizan
el ejecutor de Node.js sin dependencias adicionales.

Los pull requests ejecutan validación con permisos de lectura; publicar continúa
siendo responsabilidad del workflow de main. La validación técnica no sustituye
la aceptación visual ni autoriza por sí sola un aumento de versión.

## ADR-017 — Evidencias y privacidad de DexNova

Estado: Aceptada (19/12/2026).

Incluir DexNova como proyecto personal Android en desarrollo, usando información
confirmada. `repository: null` representa la ausencia de código público enlazable.
No publicar APK, código privado o capturas inventadas. El resumen visual es texto
técnico explícitamente identificado, no una simulación del producto.

## ADR-018 — Perfil y trayectoria verificables

Estado: Implementada para revisión (20/12/2026).

Mantener contenido bilingüe en `data/profile.ts` y presentación en `Profile.astro`.
Usar formación y forma de trabajo confirmadas por Antonio. No asignar porcentajes
de habilidad, títulos profesionales no obtenidos ni experiencia laboral inventada.
Distinguir trabajo asistido por IA de afirmaciones de desarrollo autónomo.

Perfil se integra como sección del inicio. La cabecera conserva tres enlaces para
respetar la composición móvil aceptada; las tecnologías se enlazan desde Perfil.

## ADR-019 — Estado de rama, aceptación y publicación

Estado: Aceptada (20/12/2026).

Registrar por separado implementación, aceptación del usuario, integración y
despliegue. El PR y la copia privada pueden contener avances no presentes en main.
Mantener 0.2.0 mientras no se prepare la entrega integrada 0.3.0; no crear una
etiqueta estable solo por superar las pruebas locales.

## ADR-020 — Portada visual, tema compacto y evidencia por proyecto

Fecha: 21/12/2026. Estado: implementada en revisión; aceptación visual pendiente.

Antonio pidió reducir texto, equilibrar celular y PC, usar imágenes/logos reales
y sustituir el selector por sol/luna con tema del sistema predeterminado.

La portada destaca dos proyectos y enlaza los restantes. El catálogo reutiliza
ProjectCard; las demos completas y galerías solo aparecen en cada caso. ProjectLogo
centraliza los originales y los recursos conceptuales identificados. El correo
facilitado por Antonio se incorpora como contacto público mediante mailto.

Se consolida la base global de estilos y se preserva la arquitectura Astro estática.
El tema se inicializa antes de pintar, escucha preferencias del sistema y cambios
entre pestañas y permite restablecer el modo automático. Siete pruebas cubren ese
comportamiento, incluido el almacenamiento bloqueado.

Consecuencia: menos contenido inicial y menor repetición de demos; el detalle
sigue accesible. DexNova conserva un icono provisional hasta obtener su original.
La ilustración de AireCentinela no es evidencia fotográfica. Ver REDISENO.md y
RECURSOS_VISUALES.md.
