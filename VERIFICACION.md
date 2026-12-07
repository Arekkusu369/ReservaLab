# Verificación de ReservaLab 0.3.0

Fecha: 7 de diciembre de 2026, America/Guayaquil.

## Alcance y fuentes

Se revisaron el cliente React de Desarrollo Web, ReservaLab (Criterio 1 Parte 1), el Avance del Grupo 5 (Parte 2), las instrucciones nuevas del Criterio 2 y la rúbrica previamente aportada. Se extrajo el texto completo de los tres PDFs nuevos y se revisaron visualmente las páginas relevantes. Los originales y la carpeta del ejemplo no se modificaron.

El usuario confirmó mantener CU-04 como login y los cuatro flujos actuales. La discrepancia con la Parte 1 queda documentada, sin presentar esa decisión como una aprobación docente. No se añadieron registro de personas de aula ni panel de gestión.

## Código entregado

- Frontend React con componentes TypeScript/TSX, useState, useEffect, formularios y fetch.
- Backend Express/TypeScript con presentación, aplicación, dominio y persistencia Mongoose.
- Validación mediante funciones e if, sin Zod.
- Se retiraron el helper Ajv de respuestas y el análisis AST de dependencias. OpenAPI se valida con un comando y las pruebas verifican directamente las respuestas de los flujos.
- No hay archivos fuente .js/.jsx. TypeScript/Vite generan JavaScript para ejecución, excluido del ZIP/Git junto a dependencias, dist, cachés y .env.

## Compilación y contrato

Comprobaciones ejecutadas correctamente:

- npm run typecheck: backend, frontend, scripts y pruebas sin errores TypeScript.
- npm run build: API compilada y frontend React construido por Vite 8.4.1.
- npm run validate:api: contrato OpenAPI 3.0.3 válido, versión de aplicación 0.3.0.

Entorno: Node.js 24.18.0 y MongoDB 9.0.4 instalado en el equipo. La propuesta de persistencia continúa pendiente de aprobación docente; no se verificaron MongoDB 7/8 en esta máquina.

## Pruebas automatizadas

npm test: **23 pruebas aprobadas en tres archivos** incluidas dos pruebas unitarias de dominio.

- tests/integration.test.ts: 20 pruebas de éxito/error, base real temporal, autorización, fechas, índice único, plazo, propiedad, sesión, límites JSON y seed idempotente.
- tests/domain.test.ts: dos unitarias de fechas y bloques, sin HTTP ni MongoDB.
- tests/openapi.test.ts: validez del contrato y presencia de las operaciones/respuestas de los cuatro flujos.

QA-02: se ejecutaron 100 pares controlados de solicitudes concurrentes. Cada par produjo 201 y 409; se comprobó exactamente una reserva activa por bloque y 100 reservas en total, sin duplicados. Se verificó el índice único parcial real en MongoDB.

QA-03: 30 solicitudes anónimas de creación se rechazaron con 401/403 y no se creó ninguna reserva. Además se rechazaron credenciales incorrectas, estudiantes, docentes desautorizados, cancelación ajena, CSRF inválido y origen externo.

Esto es una prueba controlada local de las reglas prioritarias; no es una prueba de carga ni una garantía universal de seguridad.

## HTTP y sesión MongoDB

Se arrancaron Vite y el servidor compilado sobre MongoDB temporal. Se comprobó por HTTP real:

- Frontend React/TSX y CSS servidos correctamente desde localhost:5173.
- Proxy /api de Vite hacia Express; login y recuperación de sesión con MongoStore real.
- Consulta de cuatro espacios, reserva 201, duplicado 409, listado, cancelación 200, logout 204 y acceso posterior 401.
- Express sirve el frontend compilado y sus archivos CSS/JavaScript desde localhost:3000.

Los datos de verificación son ficticios y temporales. El equipo debe iniciar su MongoDB y ejecutar setup/seed para usar la aplicación sobre su propia base.

## Navegador y estilos

Se comprobó en navegador el flujo real de React: login, selección de fecha futura, consulta, reserva de Aula 101, cambio a Mis reservas, cancelación con confirmación, historial cancelado, logout y mensaje de contraseña incorrecta.

Se revisaron estilos en escritorio a 1200 x 800 y móvil a 390 x 844. La revisión inicial correspondía al tema azul/blanco; la revisión del tema carmesí se detalla más abajo. En el tamaño móvil medido no hubo desbordamiento horizontal. Esta revisión reemplaza la limitación de visor de la versión anterior; no es una evaluación con docentes ni un estudio completo de accesibilidad.

## Instalación desde una carpeta limpia

Se preparó una carpeta nueva solo con los archivos de entrega, sin node_modules ni .env. npm ci instaló 245 paquetes correctamente y reportó cero vulnerabilidades conocidas en esa consulta. npm run setup creó el .env; al ejecutarlo por segunda vez se comprobó mediante hash que no sobrescribió la configuración. En esa copia pasaron typecheck, build de API/React, validate:api y las 21 pruebas automatizadas que había en ese momento. Después se añadieron dos unitarias y la suite actual pasó con 23. No se incluyen los secretos de esa copia en la entrega.

## Límites y pendientes

- QA-01: no se midieron p95, error <1 %, 60 usuarios ni 10.000 reservas durante 10 minutos.
- QA-04: no se midió 99,5 % mensual ni se instaló monitoreo cada minuto.
- QA-05: no se hizo una prueba con 10 docentes ni se midió éxito en 3 minutos.
- No se probaron producción HTTPS, proxies de despliegue, recuperación de fallos o una auditoría completa de seguridad.
- Falta aprobar MongoDB/plazo de cancelación y unificar los códigos de casos de uso en los avances teóricos.
- Para Moodle se debe identificar la rama y SHA evaluables del repositorio y comprobar el acceso de lectura del profesor.
- La calificación final la determina el docente; no se garantiza un puntaje por disponer de esta documentación.

## Tema carmesí y pruebas unitarias

Se sustituyeron los colores por carmesí/negro, degradados estáticos, bordes y fondos oscuros con estados diferenciados. Se revisó en navegador el login y la consulta de aulas en escritorio (1200 x 800) y móvil (390 x 844); la medición móvil no mostró desbordamiento horizontal. Login, consulta y logout funcionaron durante esa revisión. No se crearon reservas adicionales para comprobar un cambio visual.

Se ejecutaron typecheck y build correctamente. Las dos pruebas nuevas de tests/domain.test.ts pasaron solas y la suite completa pasó con 23 pruebas en tres archivos, manteniendo las 20 de integración y la de contrato. No se atribuye cobertura de negocio al CSS: las pruebas unitarias comprueban reglas de dominio sin HTTP ni base de datos.
