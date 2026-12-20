# Contexto maestro del desarrollo

Última actualización: 20/12/2026. Este documento describe la rama de revisión;
no debe confundirse con la versión desplegada desde main.

## Estado actual

- Repositorio: https://github.com/Antoniox36/antoniox36.github.io
- Producción: https://antoniox36.github.io/
- Rama: `fix/phase05-motion-and-documentation`; [PR #1](https://github.com/Antoniox36/antoniox36.github.io/pull/1).
- Versión del paquete: 0.2.0. La entrega 0.3.0 sigue pendiente de integración y publicación.
- Fase 05: presentación de proyectos y ajustes móviles aceptados por Antonio.
- Fase 06: perfil y trayectoria implementados; pendiente revisar texto y aspecto.
- No se ha fusionado el PR ni cambiado el despliegue público durante esta revisión.

## Objetivo y dirección visual

Portafolio estático, modular y bilingüe con identidad **Digital Workspace —
Product Showcase**: composición editorial, monograma AR, tipografía expresiva,
proyectos con identidad propia y evidencias auténticas. Evitar una plantilla de
panel administrativo y una sucesión uniforme de tarjetas. Mantener español e inglés,
modos claro/oscuro/automático y movimiento reducido.

## Contenido vigente

| Proyecto         | Alcance presentado                                                  |
| ---------------- | ------------------------------------------------------------------- |
| PREVEX           | Prevención de riesgos laborales; matriz interactiva simplificada    |
| Sistema Atenea   | Gestión de tutorías; galería de capturas originales                 |
| AireCentinela AI | Monitoreo ambiental; demostración con datos sintéticos              |
| DexNova          | Aplicación Android personal en desarrollo; resumen técnico bilingüe |

VeloApex permanece fuera del catálogo. Las simulaciones y los resúmenes técnicos
se identifican como tales. No inventar capturas, métricas o resultados.

DexNova fue solicitado expresamente. La conexión devolvió 404 para PokedexApi y
DexNova el 19/12/2026; eso no prueba eliminación ni cambio de nombre. Su ficha usa
solo información confirmada en la conversación. No publicar código privado, APK,
recursos de terceros ni afirmar que su versión final está liberada.

## Fase 06: perfil y trayectoria

- `src/data/profile.ts`: contenido bilingüe tipado.
- `src/components/sections/Profile.astro`: sección `#about` en ambos inicios.
- Contenido confirmado: estudiante de Ingeniería en Sistemas y Redes Informáticas
  en la UGB, San Miguel; segundo año completado en diciembre de 2026;
  bachillerato técnico y formación en Cisco IT Essentials.
- Forma de trabajo: estructura modular, fases, coordinación de equipos,
  apoyo de IA, revisión de lógica, integración y pruebas.
- No atribuir título de ingeniero, experiencia laboral no confirmada,
  certificaciones no demostradas ni porcentajes de dominio.
- Cabecera: Inicio / Proyectos / Perfil. Las tecnologías se enlazan desde Perfil.
  Se conservan tres entradas para no ampliar la cabecera móvil aprobada.

## Plan conservado

| Fase                                  | Estado                                                  |
| ------------------------------------- | ------------------------------------------------------- |
| 00–04                                 | Completadas según historial                             |
| 05 — Proyectos                        | Aceptada por el usuario; integración pendiente          |
| 06 — Perfil y trayectoria             | Implementada en revisión                                |
| 07 — Internacionalización             | Parcial; contenido actual bilingüe, auditoría pendiente |
| 08 — SEO, accesibilidad y rendimiento | Parcial; auditoría pendiente                            |
| 09 — Pruebas automatizadas            | Parcial; siete pruebas de movimiento, sin suite E2E     |
| 10 — Despliegue                       | Infraestructura existente; revisión final pendiente     |
| 11 — Lanzamiento estable              | Pendiente                                               |

## Validación y aceptación

Antonio aprobó continuar después de los ajustes de cabecera y nombre en móvil
con DexNova integrado. Esto registra aceptación de esa vista, no una auditoría
exhaustiva de accesibilidad ni pruebas automáticas en todos los dispositivos.

El histórico 16/17 corresponde al 15/12/2026; no usarlo como contador actual.
La nueva sección Perfil requiere su propia revisión. Evidencias y límites:
[revisión técnica](REVISION_2026-12-19.md).

## Método de trabajo

1. Leer contexto y archivos actuales; usar código e historial como fuente de verdad.
2. Implementar bloques completos en la rama de revisión, sin rehacer lo validado.
3. Validar, actualizar documentación y publicar commits revisables.
4. Mantener actualizada la copia privada de revisión desde teléfono.
5. Entregar comandos y códigos completos cuando Antonio los solicite; no exigir
   pasos locales para tareas que el agente puede ejecutar por su autorización.
6. Distinguir implementación, aceptación, merge y despliegue. No afirmar que un
   cambio está en producción por estar en un PR o una copia privada.

No agregar dependencias, backend, frameworks ni nuevas fases sin justificación.

## Próximo paso

Revisar el contenido y la presentación de Perfil. Después continuar con la
fase 07: auditoría de traducciones y navegación localizada. La fase 08 cubrirá
SEO, accesibilidad y rendimiento. Preparar la entrega 0.3.0 al integrar la fase 05,
sin crear una etiqueta ni publicar una versión estable por adelantado.

## Recuperación del contexto

Leer CONTEXTO, PROGRESO, ARQUITECTURA, DECISIONES, CHANGELOG y el historial remoto.
Comprobar el estado del PR antes de escribir o actualizar su rama.
