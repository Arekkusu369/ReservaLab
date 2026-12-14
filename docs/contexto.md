# ReservaLab · Contexto del proyecto

Arquitectura de Software · Grupo 5 · PUCE Sede Manabí · Versión 0.3.0

## Integrantes

- Teddy Alexander Briones Tapia
- Jorge Andrés Mora De La Cruz
- Jorge Alexander Santana Sornoza

## El problema

Un docente puede consultar si un laboratorio está libre antes de salir de su clase y reservarlo unos minutos después. En ese rato, otro docente ya pudo haberlo reservado. Si el sistema se queda con lo que mostraba la primera consulta, los dos podrían terminar con el mismo laboratorio a la misma hora.

La idea de ReservaLab es que el docente sepa en ese momento si se quedó con el espacio. Si la reserva se confirma, queda registrada a su nombre. Si el horario ya está ocupado, puede consultar otro. Coordinación y soporte también tienen interés en el proyecto, aunque por ahora solo tenemos la interfaz para docentes.

## Por qué CU-04 aparece con dos nombres

En la Parte 1 usamos CU-04 para registrar a las personas que iban a usar un aula. En la Parte 2 ese mismo código pasó a identificar el inicio de sesión. El 7 de diciembre tomamos la Parte 2 como referencia para esta versión. Queda pendiente unificar los códigos en los dos documentos y revisarlos con el profesor.

| Caso | Parte 1 | Parte 2 | En ReservaLab |
| --- | --- | --- | --- |
| CU-01 | Consultar disponibilidad | Consultar disponibilidad | Consulta por fecha y hora. |
| CU-02 | Reservar espacio | Reservar espacio | Confirmación automática por una hora. |
| CU-03 | Cancelar reserva | Cancelar reserva | Historial y cancelación de reservas propias dentro del plazo. |
| CU-04 | Registrar usuarios de un aula | Iniciar sesión (código provisional) | Inicio y cierre de sesión. El registro de asistentes queda pendiente. |
| CU-05 | Gestionar espacios y horarios | Sin prioridad en este avance | Por ahora cargamos los espacios con `npm run seed`. |

En rendimiento también hubo un cambio. La Parte 1 proponía una respuesta en un segundo, pero quedaba la duda de cuántas personas estarían usando el sistema. Por eso tomamos el escenario de la Parte 2, que sí define la carga.

## Atributos de calidad

| ID | Qué queremos comprobar | Cómo vamos |
| --- | --- | --- |
| QA-02 · Consistencia | Cero duplicados en 100 intentos simultáneos por pares. | En cada par quedó una reserva activa para ese bloque. |
| QA-03 · Seguridad | Rechazar 30 intentos sin permiso y dejar cero reservas nuevas. | Se rechazaron los 30. También se probaron cuentas deshabilitadas, estudiantes y cancelaciones ajenas. |
| QA-01 · Rendimiento | p95 de hasta 2 s y menos del 1 % de errores con 60 usuarios y 10.000 reservas durante 10 minutos. | Falta la prueba de carga. |
| QA-04 · Disponibilidad | Al menos 99,5 % al mes, con una revisión por minuto. | Falta configurar el monitoreo y medir un mes. |
| QA-05 · Usabilidad | Que 8 de 10 docentes reserven en tres minutos o menos sin ayuda. | Falta hacer la prueba con docentes. |

Los [resultados de las pruebas](../VERIFICACION.md) corresponden al entorno local.

## Restricciones del proyecto

| ID | Regla |
| --- | --- |
| R-01 | Publicar la evidencia en GitHub y comprobar la rama y el commit antes de entregar en Moodle. |
| R-02 | Usamos Node.js, TypeScript, Express y React. La propuesta de MongoDB con Mongoose sigue pendiente de aprobación. |
| R-03 | Solo pueden reservar los docentes autorizados. Las cuentas se crean fuera de la página. |
| R-04 | Cada aula admite una sola reserva activa por fecha y hora. |
| R-05 | Cada docente puede cancelar sus propias reservas antes de que empiecen. El plazo mínimo es configurable y falta definir el valor institucional. |
| R-06 | Las cuentas y los datos de prueba son ficticios. La aplicación funciona por separado de los sistemas de la universidad. |

Los horarios de prueba van de 08:00 a 18:00, con bloques de una hora en `America/Guayaquil`. El último empieza a las 17:00. Quedan pendientes los feriados, los periodos académicos y la administración de horarios.

## Fuentes y decisiones pendientes

La Parte 1 distingue la guía del proyecto (F-01), los comentarios del profesor (F-02), las propuestas del equipo (F-03) y las normas institucionales (F-04). Todavía falta consultar estas últimas y definir cómo se van a crear las cuentas, qué calendario se aplicará y con cuánta anticipación se podrá cancelar. Hasta este avance no se han hecho entrevistas.
