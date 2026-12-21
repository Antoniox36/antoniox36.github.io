# Revisión de diseño — 21/12/2026

## Evaluación desde tres perspectivas

| Perspectiva                   | Problema observado                                                                          | Cambio aplicado                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Empleador                     | Nombre y decoración ocupaban gran parte de la primera pantalla; costaba llegar a evidencia. | Introducción breve, dos proyectos destacados y contacto inmediato.                                                   |
| Responsable de contratación   | Mucho texto y recuentos técnicos sin distinguir aportación de resultados.                   | Formación y método verificables; arquitectura y cifras tras un desplegable, sin presentarlas como impacto comercial. |
| Persona que necesita software | La navegación exigía recorrer varias demos y no ofrecía un canal de contacto.               | Tarjetas con propósito claro, casos separados y correo público autorizado.                                           |

## Decisiones aplicadas

- Cabecera compacta: navegación, idioma y botón de tema. Sin selector extenso.
- Tema del sistema por defecto; sol/luna para elegir manualmente y control en el
  pie para restablecer el seguimiento del sistema. Etiquetas accesibles bilingües.
- Nombre con máximo de 5.5 rem en escritorio y escala fluida en móvil.
- Dos tarjetas destacadas; otros dos proyectos como accesos compactos.
- Logos originales, captura real de Atenea y propuesta conceptual de AireCentinela.
- Perfil resumido, formación ampliable y tecnologías vinculadas a proyectos.
- Una definición de contenedor y tokens globales, sin tres capas de overrides.
- Se mantienen Astro, TypeScript, Tailwind y las doce rutas localizadas.

## Alcance y pendientes

El trabajo está en PR #1; no supone merge ni despliegue público. La aceptación
visual anterior no cubre este rediseño. Se inspeccionaron escritorio y vistas de 320, 390 y 768 px en navegador,
con cambio claro/oscuro. Falta aceptación del usuario, teléfono físico y auditoría
completa de teclado/zoom. No confundir reglas responsive y build
correcto con una auditoría visual ejecutada en dispositivos reales.

Rediseño aceptado por Antonio. DexNova incorpora su icono original en PNG y
versión personal 2.0.0 terminada. Queda confirmar la aportación individual
detallada en proyectos de equipo antes de ampliarla.
No se inventaron resultados cuantitativos, clientes, experiencia ni testimonios.

Las siguientes fases conservan su orden: 07 traducciones/navegación, 08 SEO y
accesibilidad/rendimiento, 09 pruebas completas, 10 despliegue, 11 lanzamiento.
