# Contexto de ReservaLab

Grupo 5, Arquitectura de Software, PUCE Sede Manabí. Versión de código 0.3.0.

Integrantes, según los avances entregados:

- Teddy Alexander Briones Tapia.
- Jorge Andrés Mora De La Cruz.
- Jorge Alexander Santana Sornoza.

Estos nombres identifican la autoría académica; las cuentas del sistema usan personas ficticias.

## Problema y objetivo

Los cruces de horarios pueden provocar que dos docentes intenten usar la misma aula o laboratorio. ReservaLab consulta disponibilidad y confirma reservas válidas automáticamente, sin una aprobación manual que retrase el proceso.

Usuarios principales: docentes autorizados. Coordinación y soporte son interesados del proyecto; no se construye un panel para esos roles en este incremento.

## Correspondencia entre los avances

| Tema | Parte 1 | Parte 2 | Decisión para esta versión |
| --- | --- | --- | --- |
| CU-01 | Consultar disponibilidad | Consultar disponibilidad | Implementado |
| CU-02 | Reservar espacio | Reservar espacio | Implementado, confirmación automática |
| CU-03 | Cancelar reserva | Cancelar reserva | Implementado con plazo configurable |
| CU-04 | Registrar usuarios de un aula | Iniciar sesión, código provisional | El usuario confirmó el 2026-12-07 mantener login como CU-04 para esta versión |
| CU-05 | Gestionar espacios/horarios, pendiente | No priorizado | Fuera de esta versión; datos de ejemplo mediante seed |
| Registro de personas que usarán un aula | Propuesta por validar | No incluido en flujos actuales | Se deja para otro avance; no se presenta como implementado |
| Rendimiento | Meta preliminar de 1 s sin carga definida | p95 ≤ 2 s con 60 usuarios y 10.000 reservas | Se conserva el escenario detallado de Parte 2 como meta futura, no como medición |

No se modificaron los PDFs ni se afirma que el profesor haya aprobado la renumeración. Antes de la entrega académica conviene unificar esos códigos en los documentos del equipo.

## Drivers y estado

| Driver | Medida propuesta en Parte 2 | Evidencia o pendiente |
| --- | --- | --- |
| QA-02 consistencia | 0 duplicados en 100 intentos concurrentes controlados | Índice único parcial de MongoDB; prueba que ejecuta 100 pares de solicitudes |
| QA-03 seguridad | 30 solicitudes sin permiso rechazadas y 0 reservas creadas | Prueba de 30 solicitudes anónimas; además se prueban estudiante, docente desautorizado y propietario ajeno |
| QA-01 rendimiento | p95 ≤ 2 s, error <1 %, 60 usuarios y 10.000 reservas, 10 min | Pendiente: no se implementan pruebas de carga en esta entrega |
| QA-04 disponibilidad | ≥99,5 % mensual con monitoreo cada minuto | Pendiente: no se configura monitoreo |
| QA-05 usabilidad | 8 de 10 docentes reservan en ≤3 min sin ayuda | Pendiente de una evaluación con participantes |

Los resultados efectivamente ejecutados se consignan en VERIFICACION.md. Las pruebas locales de QA-02/QA-03 no demuestran rendimiento de producción ni una auditoría de seguridad completa.

## Restricciones y reglas

- R-01: evidencias en GitHub; la publicación real y su SHA se deben comprobar antes de Moodle.
- R-02: Node.js, TypeScript, Express y MongoDB/Mongoose propuesto, pendiente de autorización docente. Se añade React/TSX tomando el ejemplo de Desarrollo Web; no cambia las reglas de reserva.
- R-03: solo docentes autorizados pueden reservar. No hay alta pública.
- R-04: reserva automática y sin duplicados en un mismo bloque. El índice de la base garantiza la exclusión.
- R-05: cancelación solo propia, antes del inicio y con anticipación mínima configurable; el valor institucional queda por validar.
- R-06: datos ficticios; sin integración real con sistemas universitarios.

Bloques completos de una hora, zona America/Guayaquil y horarios iniciales de 08:00 a 18:00. Días festivos, periodos académicos y administración de horarios no se modelan aún.

## Fuentes y preguntas abiertas

La Parte 1 distingue F-01 guía del proyecto, F-02 comentarios del profesor, F-03 propuestas del equipo y F-04 normas institucionales aún no consultadas. Se conserva esa distinción: los supuestos no se convierten en políticas reales por aparecer en el código.

Falta confirmar MongoDB, el plazo de cancelación, el calendario y la futura provisión de cuentas. No se realizaron entrevistas ni se inventa participación de integrantes en las actividades de implementación.
