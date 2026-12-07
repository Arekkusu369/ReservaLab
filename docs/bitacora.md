# Bitácora de incrementos y cambios

Este registro documenta trabajo efectivamente realizado sobre ReservaLab el 30 de noviembre de 2026, en America/Guayaquil. No reconstruye actividades de semanas anteriores. Integrantes/presentes: nombres no proporcionados; completar por el equipo sin atribuir participación retrospectiva.

Los apartados de noviembre describen versiones anteriores y archivos que después se movieron o retiraron. Los resultados de la versión vigente están en VERIFICACION.md y en el incremento de diciembre.

## 2026-11-30 - Incremento inicial v0.1.0

- **Necesidad / drivers:** CU-01 a CU-04; prioridad QA-02 (consistencia) y QA-03 (autorización).
- **Estado previo:** clon del repositorio del equipo, commit `33054b8`, con un README y sin aplicación.
- **Cambios:** backend Express/TypeScript, Mongoose y colecciones docentes/aulas/reservas; índice único parcial para reservas activas; autenticación con bcrypt, sesiones MongoDB y CSRF; interfaz HTML/CSS/JS; configuración, seed y documentación de instalación.
- **Componentes de ese incremento:** `src/controllers.ts`, `src/routes.ts`, `src/middleware.ts`, `src/services/reservations.ts`, `src/repositories/reservations.ts`, `src/models.ts`, `src/app.ts`, `src/server.ts`, `src/seed.ts`, `public/`, `tests/integration.test.ts`, README y `.env.example`.
- **Pruebas ejecutadas:** compilación TypeScript; 7 pruebas de integración con MongoDB temporal real; prueba HTTP sobre servidor compilado y sesión MongoStore.
- **Resultado:** compilación correcta, 7/7 pruebas aprobadas; consulta, reserva, rechazo duplicado, listado, cancelación y logout comprobados por HTTP. La auditoría de instalación terminó sin vulnerabilidades conocidas tras actualizar Zod y Vitest.
- **Incidencias:** descarga automática de MongoDB falló; se utilizó el binario local 9.0.4. Conexiones de loopback requirieron permiso fuera del sandbox. El visor de navegador agotó tiempo de espera.
- **Pendientes de ese incremento:** contrato OpenAPI, bitácora estructurada, evitar atajos de capas, revisión visual y aprobación académica de persistencia/plazo de cancelación.

## 2026-11-30 - Incremento v0.2.0: capas del monolito

- **Necesidad / drivers:** criterio 2 de la rúbrica (12 puntos), trazabilidad de CU-01 a CU-04 y QA-02/QA-03.
- **Cambios:** rutas/controladores/middleware en presentación; autenticación y listado propio pasan a aplicación; repositorios de docentes y espacios encapsulan consultas; modelos/índices quedan en persistencia; validación, tiempo y categorías de error se localizan en dominio. La persistencia traduce el duplicado MongoDB a un error propio; solo presentación decide códigos HTTP.
- **Archivos:** `src/presentation/*`, `src/application/*`, `src/domain/*`, `src/persistence/*`, composición en `src/app.ts`; entrada pasa de `src/server.ts` a `src/index.ts`; se ajustan seed e imports de pruebas. Las carpetas anteriores se reemplazan por estas ubicaciones.
- **Pruebas:** compilación y `tests/architecture.test.ts`, más regresión de integración.
- **Resultado:** el código compila y las pruebas de capas/integración pasan en la ejecución conjunta registrada para v0.2.0 en `VERIFICACION.md`.
- **Pendiente:** revisar cambios y publicarlos como incremento real del equipo; no se introduce arquitectura hexagonal.

## 2026-11-30 - Incremento v0.2.0: contrato y pruebas

- **Necesidad / drivers:** criterios 3 y 4 (8 y 10 puntos), éxito/error de los cuatro CU; QA-02 y QA-03.
- **Cambios:** contrato OpenAPI 3.0.3 con ocho operaciones, seguridad cookie/CSRF/origen, cuerpos, esquemas, respuestas, errores y ejemplos; script de validación; pruebas de ejemplos y contraste de respuestas reales con esquemas. Se agregan errores de consulta, identificadores inexistentes, listado aislado, cancelación repetida, login malformado, rate limit, JSON malformado/oversize y seed idempotente.
- **Archivos:** `docs/openapi.yaml`, `scripts/validate-openapi.ts`, `tests/contract.ts`, `tests/openapi.test.ts`, ampliación de `tests/integration.test.ts`, `src/presentation/errors.ts`, `package.json`, lockfile y `tsconfig.check.json`.
- **Pruebas ejecutadas:** `npm run validate:api`; `npm test` con `MONGOMS_SYSTEM_BINARY` apuntando al MongoDB local; comprobación de tipos para código y pruebas.
- **Resultado observado:** contrato válido; 25 pruebas aprobadas en tres archivos. La primera comprobación de tipos de las pruebas detectó el tipo enum de métodos HTTP del validador; se corrigió el helper antes de la comprobación final consignada en `VERIFICACION.md`.
- **Pendientes:** no se probaron caída prolongada de base de datos, producción HTTPS o carga; no se declara cobertura exhaustiva.

## 2026-11-30 - Incremento v0.2.0: documentación y entrega

- **Necesidad / drivers:** criterio 5 (5 puntos), evidencia localizable de los otros cuatro criterios y convenciones del starter del profesor.
- **Cambios:** contexto y preguntas abiertas; mapa de capas y recorrido de cada CU; matriz de trazabilidad con pesos de la rúbrica; guía GitHub adaptada al repositorio existente; README y resultados de verificación actualizados.
- **Archivos:** `docs/contexto.md`, `docs/arquitectura.md`, `docs/trazabilidad.md`, `docs/github.md`, esta bitácora, README y `VERIFICACION.md`.
- **Resultado:** documentación preparada junto al código; sin atribuir un puntaje al proyecto, sin inventar integrantes ni historial Git de semanas anteriores.
- **Pendientes para el equipo:** completar integrantes; aprobar MongoDB y plazo de cancelación con el profesor; integrar los cambios sin sobrescribir trabajo posterior; hacer commit/push, dar acceso al docente y completar rama/SHA de Moodle. Esta bitácora todavía no demuestra por sí sola publicación en GitHub.

## Plantilla para próximos incrementos

```text
Fecha real:
Versión / rama / commit:
Integrantes que participaron:
Flujo, driver o necesidad:
Cambio y motivo:
Archivos/componentes:
Pruebas ejecutadas:
Resultado observado:
Incidencias y pendientes:
```

## 2026-12-07 - Versión 0.3.0: simplificación según Desarrollo Web y teoría

- **Motivo:** el usuario pidió una implementación más parecida al proyecto base y a cliente_api_react, conservando TypeScript y un nivel didáctico acorde a la rúbrica.
- **Fuentes revisadas:** cliente_api_react; ReservaLab (Parte 1); Avance proyecto integrador Grupo 5 (Parte 2); nuevas instrucciones del Criterio 2. Se extrajeron los textos completos y se inspeccionaron las páginas relevantes. Los originales no se modificaron.
- **Decisión de alcance:** la Parte 1 llama CU-04 a registrar usuarios de un aula; la Parte 2 lo llama login y declara sus códigos provisionales. El usuario confirmó mantener login y los cuatro flujos actuales. Registrar usuarios de aula y gestionar espacios quedan para otro avance. No se atribuye esta confirmación al profesor.
- **Cambios:** frontend React/TSX con App, Header, Navegacion, InicioSesion, Aulas, Aula y MisReservas; useState/useEffect/fetch como en clase. Se conserva la separación backend presentación -> aplicación -> persistencia. Se reemplaza Zod por funciones con if y se retiran los helpers de esquemas y análisis AST. La fuente de programación ya no incluye archivos .js/.jsx; Vite/TypeScript generan JavaScript ignorado por Git.
- **Instalación:** scripts npm run setup, api y dev; .env creado con secreto aleatorio sin sobrescribir configuraciones existentes. README explica npm ci y cómo resolver los errores de dependencias/tipos de las capturas.
- **Drivers:** CU-01 a CU-04; prioridad QA-02 y QA-03. Se añaden exactamente 100 pares concurrentes y 30 solicitudes anónimas como comprobaciones controladas propuestas en Parte 2; no son pruebas de carga.
- **Archivos:** frontend/, vite.config.ts, configuración y validación del backend, src/app.ts, tests/integration.test.ts y openapi.test.ts, scripts/setup.ts, package.json/lock, .env.example y documentación.
- **Pruebas ejecutadas:** typecheck, build de API y React, validación OpenAPI y Vitest con MongoDB real temporal 9.0.4. Primera ejecución: 21 pruebas aprobadas en dos archivos; 100 pares produjeron una confirmación y un rechazo por bloque; 30 solicitudes anónimas no crearon reservas. La instalación terminó con cero vulnerabilidades conocidas en la consulta realizada.
- **Estado y pendientes:** ver VERIFICACION.md para las comprobaciones adicionales y límites finales. Faltan aprobación de MongoDB/plazo, unificar los códigos en los PDFs del equipo, evaluaciones de rendimiento/disponibilidad/usabilidad y publicación con rama/SHA reales. La identificación de integrantes procede de los documentos nuevos; no acredita participación individual en cambios anteriores.

## 2026-12-07 - Corrección de setup para .env preexistente

- El arranque del usuario mostró que .env existía pero SESSION_SECRET seguía sin configurar.
- Se ajustó scripts/setup.ts para reparar solo un secreto ausente, corto o con el marcador REEMPLAZAR; las demás variables se conservan. Un secreto válido no se cambia.
- Se ejecutó setup en la carpeta del usuario. La configuración se cargó sin errores y typecheck pasó. Una segunda ejecución mantuvo idéntico el archivo .env, comprobado mediante hash sin mostrar su contenido.
- Se actualizó README y el ZIP. El secreto permanece únicamente en el archivo ignorado .env.

## 2026-12-07 - Tema carmesí y pruebas unitarias

- **Cambios:** frontend/src/styles.css y clase del botón principal en tres componentes; se mantienen las operaciones y reglas. Se añaden dos pruebas de dominio sin HTTP ni MongoDB en tests/domain.test.ts.
- **Drivers:** QA-05 (presentación legible, sin afirmar una prueba con usuarios), CU-01 a CU-04 y evidencia de pruebas del Criterio 2.
- **Pruebas:** typecheck/build correctos y suite completa de 23 pruebas aprobadas. Navegador: login, consulta de cuatro aulas y logout; estilos revisados en escritorio y móvil sin desbordamiento horizontal en el tamaño medido.
- **Pendientes:** evaluaciones de calidad ya indicadas y validación académica de persistencia y políticas.
