# ReservaLab · Criterio 2 del RdA 1

## Dónde revisar cada criterio

| Criterio | Puntaje máximo | Archivos y pruebas |
| --- | ---: | --- |
| Flujos principales | 15 | [Interfaz](../frontend/src/components), [rutas](../src/presentation/routes.ts), [casos de uso](../src/application) y [pruebas de integración](../tests/integration.test.ts). |
| Capas y dependencias | 12 | [Recorrido de una reserva](arquitectura.md), [grafo](dependency-graph.png) y `npm run architecture:check`. |
| OpenAPI | 8 | [Contrato](openapi.yaml) y `npm run validate:api`. A las ocho operaciones iniciales se sumaron `/health` y `/openapi.yaml` en la Semana 6. |
| Pruebas | 10 | [Dominio](../tests/domain.test.ts), [aplicación y repositorio](../tests/reservations.test.ts), [integración](../tests/integration.test.ts) y [contrato](../tests/openapi.test.ts). |
| Bitácora y drivers | 5 | [Cambios por fecha](bitacora.md), [atributos de calidad](contexto.md) y [resultados](../VERIFICACION.md). Falta adjuntar el commit publicado. |

## Qué debería pasar en cada caso

| Caso | Resultado esperado | Otras respuestas |
| --- | --- | --- |
| CU-01 · Consultar | La lista indica qué espacios están disponibles. Un horario pasado o fuera de atención aparece como no disponible. | Una fecha inexistente o una hora inválida devuelve 400. |
| CU-02 · Reservar | La API guarda la reserva y responde 201. | Datos inválidos, campos adicionales o bloque pasado (400), aula inexistente (404) y bloque ocupado (409). |
| CU-03 · Ver y cancelar | Cada docente ve su historial. Al cancelar recibe 200 y se libera el bloque. | Identificador inválido (400), reserva ajena (403), inexistente (404), cancelada o fuera de plazo (409). |
| CU-04 · Iniciar y cerrar sesión | Al entrar se crea la sesión y se recibe el token CSRF. Al salir se recibe 204. | Datos inválidos (400), credenciales incorrectas o sesión ausente (401), permisos, origen o token inválidos (403) y límite de intentos (429). |

Hay un detalle con las solicitudes sin sesión. Si alguien intenta reservar sin el token CSRF, la API puede responder 403 antes de llegar a la comprobación de la sesión. Por eso la prueba de QA-03 también revisa cuántas reservas se guardaron después de los 30 intentos. El resultado esperado es cero.

Para QA-02, en cambio, sí esperamos una reserva por cada par de solicitudes. La prueba repite el caso 100 veces y comprueba el índice de MongoDB. Las metas de QA-01, QA-04 y QA-05 siguen pendientes de medición.

El [contexto](contexto.md) explica el cambio de CU-04 entre los dos avances. La [bitácora](bitacora.md) recoge el paso a React y las [reglas de modularidad](../.dependency-cruiser.cjs) de la Semana 6.
