# Pruebas de ReservaLab 0.3.0

## 14 de diciembre de 2026

Pasaron **27 pruebas en cuatro archivos**. La ejecución anterior a la integración de la Semana 6 tenía 23. La [bitácora](docs/bitacora.md) explica qué se añadió en cada fecha.

| Archivo | Pruebas | Qué se revisó |
| --- | ---: | --- |
| [domain.test.ts](tests/domain.test.ts) | 2 | Horas de Guayaquil y UTC, fechas que no existen y bloques enteros. |
| [reservations.test.ts](tests/reservations.test.ts) | 2 | Rechazo de entradas inválidas antes de consultar la base y manejo de errores del repositorio. |
| [integration.test.ts](tests/integration.test.ts) | 21 | Los cuatro casos de uso con MongoDB temporal, incluidos los permisos, duplicados, campos adicionales y cancelaciones. |
| [openapi.test.ts](tests/openapi.test.ts) | 2 | Validación del contrato, descarga del YAML y respuestas de las dos rutas de estado. |

### ¿Qué pasó con las reservas simultáneas?

En QA-02 se enviaron dos solicitudes para la misma aula, fecha y hora. Una recibió `201` y la otra `409`. La prueba repitió el ejercicio 100 veces, cambiando la fecha en cada intento. Al consultar la base quedaron 100 reservas activas, una por bloque. También se revisó el índice único parcial de MongoDB.

En QA-03 se intentó reservar 30 veces sin iniciar sesión. Las 30 solicitudes recibieron `401` o `403` y se crearon cero reservas. Las pruebas también cubrieron contraseñas incorrectas, estudiantes, docentes deshabilitados, cancelaciones ajenas, tokens inválidos y solicitudes desde otro origen.

### Compilación y arquitectura

Las comprobaciones se hicieron en Windows con Node.js 24.18.0.

| Comando | Resultado |
| --- | --- |
| `npm run typecheck` | Sin errores de tipos en backend, frontend, scripts ni pruebas. |
| `npm run build` | Se compilaron la API y la interfaz de React. |
| `npm run validate:api` | Contrato OpenAPI 3.0.3 válido. |
| `npm run architecture:check` | 28 módulos y 50 dependencias revisados, sin infracciones. |
| `npm run architecture:graph` | [DOT](docs/dependency-graph.dot) con 17 archivos del backend y 32 conexiones internas. [PNG](docs/dependency-graph.png) de 2400 × 1559 píxeles. |
| `npm test` | 27 de 27 pruebas aprobadas. |

El grafo solo muestra las conexiones internas del backend. La revisión de arquitectura también cuenta las dependencias externas directas. De ahí la diferencia entre los dos totales.

Para probar las reglas se usó una copia temporal con cinco fallos. La herramienta detectó el ciclo, el import inexistente, el acceso de presentación a persistencia y las dos dependencias prohibidas de dominio.

### Servidor compilado

Con `dist/index.js` y una base temporal de MongoDB 9.0.4 se comprobaron el HTML, los archivos JS y CSS, el inicio de sesión, la consulta de cuatro espacios, el rechazo de campos adicionales, la reserva, el historial, la cancelación y la salida. La respuesta de `/openapi.yaml` coincidió con [el archivo del proyecto](docs/openapi.yaml). Tanto `/health` como `/api/health` respondieron 200.

La instalación se revisó en seco con `npm ci --dry-run --offline --ignore-scripts`. Después de ajustar los textos se repitieron las comprobaciones de tipos, compilación, contrato, arquitectura y las 27 pruebas. La última revisión visual en navegador corresponde al 7 de diciembre.

## 7 de diciembre de 2026 · Paso a React

Para esta versión se revisaron `cliente_api_react`, las partes 1 y 2 de ReservaLab, las instrucciones del Criterio 2 y la rúbrica. El cambio de CU-04 está explicado en el [contexto](docs/contexto.md).

### Instalación y pruebas

En una carpeta limpia, `npm ci` instaló 245 paquetes y en esa consulta reportó cero vulnerabilidades conocidas. `npm run setup` creó `.env`. Al repetir el comando, el hash del archivo se mantuvo igual.

Pasaron la revisión de tipos, la compilación de la API y React con Vite 8.4.1 y la validación de OpenAPI. En la primera ejecución pasaron 21 pruebas. Después se agregaron las dos de dominio y el día cerró con 23, repartidas entre 20 de integración, dos de dominio y una de contrato. Se usó MongoDB 9.0.4.

### Servidor y navegador

- Vite sirvió React en el puerto 5173 y envió las llamadas de `/api` a Express. MongoStore permitió recuperar la sesión.
- Por HTTP se comprobaron la consulta de cuatro espacios, la reserva (201), el duplicado (409), el historial, la cancelación (200), el cierre de sesión (204) y el acceso posterior sin sesión (401).
- Express sirvió el frontend compilado en el puerto 3000.
- En el navegador se probó el ingreso, una reserva del Aula 101, la cancelación desde **Mis reservas**, el historial, el cierre de sesión y el mensaje de contraseña incorrecta.
- Primero se revisó la interfaz azul y blanca. Después de cambiar a carmesí y negro, se repitieron el ingreso, la consulta y la salida. En escritorio (1200 × 800) y móvil (390 × 844) se revisó la distribución. En el tamaño móvil probado no hubo desplazamiento horizontal.

## Qué queda por comprobar

- **QA-01.** Medir durante diez minutos el p95 y la tasa de errores con 60 usuarios y 10.000 reservas. Las metas son hasta dos segundos y menos del 1 % de errores.
- **QA-04.** Medir la disponibilidad mensual con una consulta por minuto. La meta es 99,5 %.
- **QA-05.** Probar con diez docentes si al menos ocho pueden reservar en tres minutos o menos sin ayuda.
- **Despliegue.** Probar HTTPS en producción, los proxies y la recuperación ante fallos. Quedan pendientes una revisión completa de seguridad y una evaluación de accesibilidad.
- **Entrega.** Confirmar MongoDB y el plazo de cancelación, unificar CU-04 y comprobar la rama, el commit y los permisos de lectura en GitHub. En la copia de la plantilla faltaban los dos DOCX de la Semana 7 y `docs/semana-5.md` citados en su README.
