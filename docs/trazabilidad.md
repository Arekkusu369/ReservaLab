# Evidencias del Criterio 2 del RdA 1

Esta matriz relaciona la entrega con la rúbrica. No predice una calificación.

| Criterio | Máximo | Evidencias |
| --- | ---: | --- |
| Flujos principales | 15 | React en frontend/src/components; API en src/presentation; funciones en src/application; pruebas de éxito/error en tests/integration.test.ts |
| Capas y dependencias | 12 | src/presentation, application, domain y persistence; recorrido explicado en docs/arquitectura.md |
| OpenAPI | 8 | docs/openapi.yaml con ocho operaciones, esquemas, entradas, errores, ejemplos, cookie y CSRF; validación con npm run validate:api |
| Pruebas | 10 | Dos unitarias de dominio sin base; Vitest con MongoDB temporal real, éxito y errores de CU-01 a CU-04; typecheck de backend y frontend |
| Bitácora y drivers | 5 | docs/bitacora.md, contexto y resultados reales; identificar el commit publicado que se entregue en Moodle |

## Trazabilidad de flujos

| Flujo | Entrada y resultado | Casos no exitosos |
| --- | --- | --- |
| CU-01 disponibilidad | Fecha/hora -> aulas con available | Fecha inexistente o parámetros inválidos 400; pasado/no habilitado no disponible |
| CU-02 reserva | Sesión docente + aula/fecha/hora -> 201 persistido | Inválido/pasado 400, aula inexistente 404, ocupado 409 |
| CU-03 historial/cancelación | Solo reservas propias -> cancelación 200 y liberación | Ajena 403, id inválido 400, inexistente 404, plazo/repetida 409 |
| CU-04 login | Credenciales de docente autorizado -> sesión y token; logout 204 | Inválido 400, credenciales/sesión 401, rol/autorización/origen/CSRF 403, límite 429 |

QA-02 se comprueba con 100 pares concurrentes y un índice real. QA-03 incluye 30 solicitudes anónimas sin modificar la base y pruebas de roles/propiedad. QA-01, QA-04 y QA-05 conservan sus metas teóricas; no se presentan como medidas.

## Alcance acordado el 7 de diciembre

CU-04 significa login en esta versión, como confirmó el usuario tras comparar las dos partes teóricas. Registrar usuarios de un aula y gestionar espacios quedan para un siguiente avance. La discrepancia de códigos sigue documentada en contexto.md y debe unificarse en la teoría antes de la entrega académica.

## Qué se simplificó

Se sustituyó la interfaz de DOM/JavaScript por componentes React/TypeScript parecidos a los del curso. Se quitaron Zod, helpers de esquemas JSON y la prueba que analizaba el AST de los imports. Las validaciones usan funciones e if; las pruebas llaman directamente a la API y revisan los resultados. La separación de capas se revisa leyendo las llamadas y no mediante una herramienta adicional.

No se eliminó el hash de contraseñas, la sesión, la validación de permisos ni el índice único para simplificar la apariencia del código. No se incluyen funcionalidades de clientes/productos del ejemplo ni infraestructura avanzada.
