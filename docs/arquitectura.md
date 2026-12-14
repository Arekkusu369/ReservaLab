# Cómo funciona ReservaLab

## ¿Qué pasa cuando alguien pulsa «Reservar»?

Supongamos que Ana consulta el Aula 101 para mañana a las 8. La página le dice que está disponible y ella se queda viendo si le conviene más ese horario o el de las 9. Mientras tanto, Luis reserva el aula de 8 a 9.

Ahora Ana vuelve a la página y pulsa **Reservar**. ¿Por qué le sale que el aula está ocupada si hace un momento le aparecía libre? Porque la consulta le mostró cómo estaba el aula en ese momento. Hasta que la reserva se guarda, cualquiera de los dos puede quedarse con ese horario.

## De la pantalla a la base de datos

1. En [Aulas.tsx](../frontend/src/components/Aulas.tsx), Ana elige el día y la hora. [api.ts](../frontend/src/api.ts) consulta `GET /api/rooms` y, al reservar, envía `room`, `date` y `slot` a `POST /api/reservations`.
2. [routes.ts](../src/presentation/routes.ts) comprueba el origen, el token CSRF y la sesión. [createReservation](../src/presentation/controllers.ts) toma el identificador de Ana de esa sesión.
3. [reserve](../src/application/reservations.ts) revisa los datos, calcula el inicio del bloque y comprueba que el aula exista y atienda a esa hora. Para eso usa [validation.ts](../src/domain/validation.ts), [time.ts](../src/domain/time.ts) y el [repositorio de aulas](../src/persistence/rooms.ts).
4. El [repositorio de reservas](../src/persistence/reservations.ts) intenta guardar la reserva. En [models.ts](../src/persistence/models.ts) hay un índice único por aula, fecha y hora. El índice solo cuenta las reservas activas.
5. Si Luis ya reservó, MongoDB rechaza el duplicado. El repositorio convierte el error `11000` en `OccupiedSlotError` y la API responde `409`. React vuelve a consultar los horarios. Si el aula sigue libre y se guarda la reserva, la respuesta es `201`.

¿Y si los dos pulsan el botón al mismo tiempo? Ahí entra el mismo índice. Aunque ambas consultas hayan devuelto «Disponible», solo se puede guardar una reserva activa para ese bloque. Eso es lo que comprobamos en la prueba de concurrencia de [QA-02](../tests/integration.test.ts).

## Cómo se reparte el trabajo

ReservaLab es un monolito en capas. En desarrollo usamos Vite para React y Express para la API. Una vez compilado el proyecto, Express sirve ambas partes.

| Carpeta | Qué resuelve | Ejemplo |
| --- | --- | --- |
| `frontend/src` | Lo que ve y hace el docente | Muestra qué aulas están libres. |
| `src/presentation` | Las solicitudes y respuestas HTTP | Devuelve un conflicto con el código `409`. |
| `src/application` | Las reglas de cada caso de uso | Comprueba si todavía se puede cancelar. |
| `src/domain` | Las validaciones, fechas y errores compartidos | Convierte las 08:00 de Guayaquil a las 13:00 UTC. |
| `src/persistence` | El acceso a MongoDB mediante Mongoose | Guarda una reserva o consulta el historial. |

En [index.ts](../src/index.ts) se abre la conexión y se preparan los índices antes de aceptar solicitudes. [app.ts](../src/app.ts) configura Express y las sesiones. [config.ts](../src/config.ts) lee las variables de entorno. [seed.ts](../src/seed.ts) carga los datos de prueba.

## ¿Qué pasa con la reserva de Luis si la cancela?

En **Mis reservas**, Luis ve sus propias reservas, empezando por las de inicio más reciente. Para cancelar, la aplicación revisa quién hizo la reserva, si sigue activa y cuánto falta para que empiece. Con `CANCELLATION_NOTICE_HOURS=0` puede cancelarla hasta antes de las 8.

Al cancelar, el estado pasa de `active` a `cancelled`. Luis sigue viendo la reserva en su historial y Ana ya puede reservar ese mismo bloque. Si Ana intenta cancelar la reserva de Luis, la API responde `403`.

## Qué guardamos en MongoDB

| Colección | Datos |
| --- | --- |
| `docentes` | Correo único, nombre, hash de la contraseña, rol y autorización. |
| `aulas` | Nombre, tipo, capacidad y horas de atención. |
| `reservas` | Docente, aula, fecha y hora locales, inicio UTC, estado y fechas de creación, actualización y cancelación. |
| `sessions` | Sesiones que administra `connect-mongo`. |

Al iniciar sesión, [auth.ts](../src/application/auth.ts) compara la contraseña con el hash y comprueba el permiso del docente. El navegador recibe una cookie `HttpOnly` con `SameSite=Lax`. Para las operaciones de escritura posteriores al ingreso también envía `X-CSRF-Token`. En cada solicitud protegida se vuelve a revisar el permiso, ya que la cuenta podría haberse deshabilitado con la sesión abierta.

## Qué tomamos de los ejemplos de clase

De `cliente_api_react` tomamos la forma de organizar los componentes y usar `useState`, `useEffect` y `fetch`. Del proyecto base de Arquitectura usamos la estructura de TypeScript, Vitest y la separación por capas.

La plantilla de la Semana 6 usaba PostgreSQL y listaba todas las reservas. En ReservaLab mantuvimos MongoDB y adaptamos la consulta para que cada docente vea su historial. La elección de MongoDB sigue pendiente de aprobación para la materia.

También incorporamos el [grafo de dependencias](dependency-graph.png), las [reglas de modularidad](guia-grafo-dependencias.md) y el [registro de deuda técnica](registro-deuda-tecnica.md). La API publica el [contrato](openapi.yaml) en `/openapi.yaml` y responde en `/health` y `/api/health`.
