# Bitácora de ReservaLab

El primer registro es del 30 de noviembre de 2026. Algunas rutas de esa fecha cambiaron cuando dividimos el backend en capas. Los integrantes del grupo figuran en [contexto.md](contexto.md). En los primeros avances no quedó registrado quién participó en cada cambio.

## 30 de noviembre · Primera versión (0.1.0)

El punto de partida fue el commit `33054b8`. En ese momento el repositorio tenía el README y todavía faltaba la aplicación.

Lo primero fue resolver dos problemas. ¿Cómo evitamos que dos docentes reserven la misma aula a la misma hora (QA-02)? ¿Y cómo comprobamos quién está haciendo la reserva (QA-03)?

- Para los cuatro casos de uso armamos la API con Express, TypeScript y Mongoose. Creamos las colecciones `docentes`, `aulas` y `reservas`. El índice único se aplica solo a las reservas activas.
- Para el inicio de sesión usamos bcrypt, sesiones en MongoDB y un token CSRF. La primera interfaz estaba en `public/` y usaba HTML, CSS y JavaScript.
- El servidor arrancaba desde `src/server.ts`. Las rutas y los controladores estaban en `src/routes.ts`, `src/middleware.ts` y `src/controllers.ts`. La lógica de reservas se repartía entre `src/services/reservations.ts`, `src/repositories/reservations.ts` y `src/models.ts`.
- También quedaron listos `src/app.ts`, `src/seed.ts`, `.env.example` y los pasos de instalación en el README.

La descarga automática de MongoDB falló, así que las pruebas usaron el ejecutable local 9.0.4. Hubo que habilitar las conexiones locales en el entorno de pruebas. La revisión en navegador quedó pendiente porque se agotó el tiempo de espera.

La compilación y las siete pruebas de integración pasaron. Por HTTP se comprobó la consulta, la reserva, el rechazo de duplicados, el historial, la cancelación y el cierre de sesión con MongoStore. Tras actualizar Zod y Vitest, la consulta de npm de ese día reportó cero vulnerabilidades conocidas.

## 30 de noviembre · Capas, contrato y pruebas (0.2.0)

### Organización del backend

Hasta ese momento, para seguir una reserva había que buscar las rutas, las consultas y las reglas en varios archivos de `src/`. Con la separación por capas del Criterio 2, el recorrido quedó así.

| Carpeta | Cambio |
| --- | --- |
| `src/presentation/` | Pasaron aquí las rutas, los controladores y el middleware. Aquí se decide qué código HTTP devolver. |
| `src/application/` | Se agruparon el inicio de sesión, la disponibilidad, la reserva, el historial y la cancelación. |
| `src/domain/` | Se reunieron las validaciones, el manejo de fechas y los errores. |
| `src/persistence/` | Se agruparon modelos, índices y consultas. El repositorio reconoce los duplicados de MongoDB. |

El arranque pasó de `src/server.ts` a `src/index.ts`. También cambiaron `src/app.ts`, la carga de datos y los imports de las pruebas. La compilación, la prueba de capas que entonces estaba en `tests/architecture.test.ts` y las de integración pasaron.

### Contrato de la API

La primera versión de [OpenAPI](openapi.yaml) tenía ocho operaciones. Se documentaron las entradas, respuestas, ejemplos, cookies, origen y token CSRF. Las pruebas cubrieron consultas inválidas, aulas y reservas inexistentes, historial ajeno, cancelaciones repetidas, errores de inicio de sesión, límite de intentos, JSON mal formado, cuerpos demasiado grandes y la carga repetida de datos.

El primer chequeo de tipos falló en la definición de los métodos HTTP del validador. Después de corregirla pasaron `npm run typecheck`, `npm run validate:api` y las 25 pruebas de esa versión. Para MongoDB se indicó la ruta local en `MONGOMS_SYSTEM_BINARY`.

Los cambios quedaron en `scripts/validate-openapi.ts`, `tests/contract.ts`, `tests/openapi.test.ts`, `tests/integration.test.ts`, `src/presentation/errors.ts`, `tsconfig.check.json` y los archivos de npm.

### Documentación

Se prepararon el [contexto](contexto.md), el [recorrido por las capas](arquitectura.md), la [tabla de criterios](trazabilidad.md), la [guía de GitHub](github.md), la nota para Moodle y el [registro de pruebas](../VERIFICACION.md). Quedaban pendientes la revisión visual, la aprobación de MongoDB, el plazo de cancelación y la publicación del avance.

## 7 de diciembre · React y TypeScript (0.3.0)

La interfaz pasó de `public/` a `frontend/`. Para organizar los componentes tomamos como referencia `cliente_api_react` de Desarrollo Web. En `App.tsx` se maneja la sesión y se cambia entre **Aulas y laboratorios** y **Mis reservas**. La interfaz usa `useState`, `useEffect` y `fetch`.

Al comparar las dos partes del proyecto encontramos que CU-04 tenía dos significados. Para este avance quedó como inicio de sesión, siguiendo la Parte 2. El registro de personas que usan el aula y la gestión de espacios quedaron para más adelante.

En el backend se reemplazó Zod por funciones de validación y se retiraron las comprobaciones de esquemas y el análisis de imports que usaba la versión anterior. También se ajustaron `vite.config.ts`, `src/app.ts`, `scripts/setup.ts`, `.env.example`, los scripts de npm y las pruebas. Por eso cambió la cantidad de pruebas entre versiones.

En la primera revisión de la 0.3.0 pasaron 21 pruebas en dos archivos, la compilación, TypeScript y OpenAPI. En QA-02 se enviaron 100 pares de solicitudes y en cada par se confirmó una sola reserva. En QA-03 se rechazaron 30 solicitudes sin sesión.

### El problema con el archivo de configuración

Al iniciar la API apareció un error de `SESSION_SECRET`. Resulta que `.env` ya existía, pero seguía con el valor de ejemplo. Ahora `npm run setup` revisa la clave aunque el archivo ya exista. Si falta, es muy corta o empieza con `REEMPLAZAR`, genera otra y conserva el resto de las opciones.

Se volvió a ejecutar el comando y se comparó el hash del archivo antes y después. Una vez configurada la clave, el archivo quedó igual. También se actualizaron el README y el ZIP de esa entrega.

### Interfaz y exposición

Se cambió el tema de azul y blanco a carmesí y negro en `frontend/src/styles.css` y se ajustaron los botones principales. Se revisó el ingreso, la consulta de cuatro espacios y el cierre de sesión en escritorio y móvil.

Para la exposición de diez minutos se añadieron dos pruebas en `tests/domain.test.ts`. Con esas dos, el total del día pasó de 21 a 23. También pasaron la compilación y la revisión de tipos.

## 14 de diciembre · Modularidad de la Semana 6

La plantilla `modularidad-ts-main` usaba PostgreSQL y permitía consultar todas las reservas. En ReservaLab cada docente tiene su propio historial. Por eso mantuvimos las consultas de MongoDB y adaptamos las reglas de dependencias, la validación de campos y la publicación de OpenAPI.

Con `npm run architecture:check` se revisan las capas y con `npm run architecture:graph` se generan el [DOT](dependency-graph.dot) y el [PNG](dependency-graph.png). También quedaron el [registro de deuda técnica](registro-deuda-tecnica.md) y las plantillas [ADD](criterio-3/plantilla-iteracion-add.md) y [ADR](criterio-3/plantilla-adr.md). En la plantilla ADD se usa QA-02 para consistencia, igual que en el resto de ReservaLab.

Se añadieron cuatro pruebas. Una revisa el contrato publicado y las rutas de estado, otra comprueba que la API rechace campos adicionales y las otras dos revisan la aplicación y el repositorio por separado. Pasaron las 27 pruebas en cuatro archivos.

En la revisión de textos se acortaron los avisos de la interfaz y los comentarios del código. Los comandos de instalación quedaron en el README. Se repitieron las 27 pruebas, la compilación y las revisiones de tipos, contrato y arquitectura.

Para la entrega del grafo agregamos el [SVG](dependency-graph.svg) junto al [DOT](dependency-graph.dot) y conservamos el PNG. Las pruebas de la plantilla de PostgreSQL se ejecutan por separado de las de ReservaLab.

## Pendientes

Falta confirmar con el profesor la persistencia y el plazo de cancelación, unificar los códigos de los avances, revisar la documentación original del Criterio 3 y completar las mediciones de rendimiento, disponibilidad y usabilidad. Para Moodle falta comprobar la rama, el commit publicado y el acceso del profesor.

## Plantilla para el siguiente avance

```text
Fecha
Versión, rama y commit
Integrantes que participaron
Caso de uso o atributo de calidad
Qué cambió y por qué
Archivos modificados
Pruebas y resultados
Problemas y pendientes
```
