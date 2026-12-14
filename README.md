# ReservaLab

Grupo 5 · Arquitectura de Software · PUCE Sede Manabí · Versión 0.3.0

Digamos que Ana y Luis quieren usar el Aula 101 mañana a las 8. Los dos consultan y a los dos les aparece libre. Hasta ahí, todo bien. ¿Qué pasa si los dos la reservan al mismo tiempo?

Ese es el problema que buscamos resolver con ReservaLab. Solo uno de los dos recibe la confirmación. Si luego cancela, el aula queda libre otra vez y la reserva cancelada sigue en su historial.

## Qué puede hacer un docente

| Caso de uso | En la aplicación |
| --- | --- |
| CU-01 | Consultar qué aulas y laboratorios están libres en una fecha y hora. |
| CU-02 | Reservar un espacio por una hora. La confirmación es automática. |
| CU-03 | Revisar sus reservas y cancelar las que todavía están dentro del plazo. |
| CU-04 | Iniciar y cerrar sesión. |

En la Parte 1, CU-04 tenía otro significado. Para este avance seguimos la Parte 2. La diferencia está en el [contexto del proyecto](docs/contexto.md).

## Cómo ponerlo en marcha

Usamos Node.js 24, npm y MongoDB. Las herramientas de arquitectura también admiten Node 22 desde la versión 22.12 y Node 26 en adelante. Queda pendiente la aprobación de MongoDB para la materia.

### 1. Preparar el proyecto

Abre la carpeta `ReservaLab` en VS Code. En la terminal, desde la carpeta que contiene `package.json`, ejecuta lo siguiente.

```powershell
npm ci
npm run setup
```

El segundo comando crea `.env` y genera la clave de sesión. Si ya tienes el archivo, conserva las demás opciones y solo cambia `SESSION_SECRET` cuando falta, tiene menos de 32 caracteres o empieza con `REEMPLAZAR`.

Revisa estas opciones en `.env` y evita subir el archivo a GitHub.

| Variable | Para qué sirve |
| --- | --- |
| `MONGODB_URI` | Dirección de la base. En local usamos `mongodb://127.0.0.1:27017/reservalab`. |
| `APP_ORIGIN` | Dirección desde la que abres React. En desarrollo usamos `http://localhost:5173`. |
| `DEMO_PASSWORD` | Contraseña de prueba de 12 a 128 caracteres para crear las cuentas. |

### 2. Iniciar MongoDB

Si MongoDB ya está activo en los servicios de Windows, pasa al siguiente paso. Si tienes solo el ejecutable, abre otra terminal y ajusta la ruta a la versión que tengas instalada.

```powershell
New-Item -ItemType Directory -Force .mongo-data
& 'C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe' --dbpath '.mongo-data' --bind_ip 127.0.0.1 --port 27017
```

Deja esa terminal abierta mientras uses la aplicación.

### 3. Cargar las aulas y las cuentas de prueba

```powershell
npm run seed
```

Esto crea dos aulas, dos laboratorios y las cuentas `ana@reservalab.test` y `luis@reservalab.test`. La contraseña inicial de las dos cuentas es la que hayas puesto en `DEMO_PASSWORD`.

¿Cambiaste `DEMO_PASSWORD` y Ana sigue entrando con la clave anterior? Es porque `seed` conserva las cuentas que ya existen, aunque lo ejecutes de nuevo.

### 4. Abrir ReservaLab

En una terminal inicia la API con `npm run api`. En otra, desde la misma carpeta, inicia React con `npm run dev`. Deja ambas abiertas y entra a [localhost:5173](http://localhost:5173).

¿Por qué dos terminales? Una corre Express en el puerto 3000 y la otra corre Vite en el 5173. Al consultar las aulas, Vite envía las peticiones de `/api` a Express. Si abres `index.html` directamente, te saltas ese paso.

Para probar la versión compilada, detén la API de desarrollo si está usando el puerto 3000 y ejecuta estos dos comandos.

```powershell
npm run build
npm start
```

Ahora entra a [localhost:3000](http://localhost:3000). Express sirve la API y la interfaz compilada. En desarrollo se aceptan ambos orígenes locales. Para producción se configura `NODE_ENV=production` y `APP_ORIGIN` con el dominio HTTPS.

## Por dónde empezar a leer el código

Para seguir una reserva desde el botón hasta MongoDB, abre el [recorrido por las capas](docs/arquitectura.md).

| Carpeta | Qué hay ahí |
| --- | --- |
| `frontend/src/` | Pantallas de React, horarios y peticiones a la API en `api.ts`. |
| `src/presentation/` | Rutas, controladores, sesión y respuestas HTTP. |
| `src/application/` | Reglas para consultar, reservar, cancelar e iniciar sesión. |
| `src/domain/` | Validaciones, fechas y errores. |
| `src/persistence/` | Consultas, modelos de Mongoose e índices de MongoDB. |
| `scripts/` | Configuración inicial, validación del contrato y generación del grafo. |
| `tests/` | Pruebas unitarias, de integración y de contrato. |

En `src/` también están `index.ts`, que inicia el servidor, `app.ts`, que configura Express, `config.ts` y `seed.ts`. Los imports que terminan en `.js` apuntan a los archivos que genera TypeScript al compilar.

## Grafo de dependencias de la Semana 6

**Archivos de la entrega** · [Grafo DOT](docs/dependency-graph.dot) · [Grafo SVG](docs/dependency-graph.svg) · [Vista en PNG](docs/dependency-graph.png)

El grafo de ReservaLab corresponde al código de `src/` en la raíz del repositorio. La carpeta `modularidad-ts-main/` de GitHub contiene el ejemplo de clase con sus propios grafos y pruebas.

```powershell
npm run architecture:check
npm run architecture:graph
```

El primer comando revisa las dependencias del backend. El segundo actualiza los tres archivos del grafo en `docs/`. Puedes ejecutar ambos con MongoDB apagado.

- [Cómo leer el grafo](docs/guia-grafo-dependencias.md)
- [Deuda técnica](docs/registro-deuda-tecnica.md)
- Plantillas del Criterio 3 para la [iteración ADD](docs/criterio-3/plantilla-iteracion-add.md) y los [registros de decisión](docs/criterio-3/plantilla-adr.md)

## Cómo probarlo

```powershell
npm run typecheck
npm run build
npm run validate:api
npm test
```

Para volver al ejemplo de Ana y Luis, la prueba de QA-02 repite el intento 100 veces con dos solicitudes a la vez. En cada par esperamos una reserva confirmada y un rechazo por horario ocupado. En QA-03 comprobamos que 30 solicitudes sin sesión dejen la base sin reservas nuevas.

Las pruebas de integración usan una base temporal. La primera vez puede hacer falta internet para descargar MongoDB. Si ya tienes `mongod` instalado, puedes indicar la ruta y la versión de tu equipo. En el nuestro usamos estos valores.

```powershell
$env:MONGOMS_SYSTEM_BINARY = 'C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe'
$env:MONGOMS_VERSION = '9.0.4'
npm test
```

Para correr solo las pruebas unitarias, usa `npm test -- tests/domain.test.ts tests/reservations.test.ts`.

Con la API encendida puedes abrir [OpenAPI](http://localhost:3000/openapi.yaml) y comprobar que el servidor responde en [`/health`](http://localhost:3000/health) o [`/api/health`](http://localhost:3000/api/health).

## Si algo falla al iniciar

| Problema | Qué revisar |
| --- | --- |
| VS Code marca errores de tipos | Abre la carpeta que contiene `tsconfig.json`, ejecuta `npm ci` y luego `npm run typecheck`. Si pasa, reinicia el servidor de TypeScript desde `Ctrl+Shift+P`. |
| La API no se conecta a MongoDB | Comprueba que MongoDB esté activo y que la dirección coincida con `MONGODB_URI`. |
| Aparece «Origen no permitido» | Revisa `APP_ORIGIN` y la dirección que abriste en el navegador. Reinicia la API si cambiaste `.env`. |
| La página abre, pero no carga datos | Revisa la terminal de `npm run api`. Si la consulta devuelve una lista vacía, comprueba que ejecutaste `npm run seed` en la misma base. |

## Documentos del proyecto

- [Contrato de la API](docs/openapi.yaml)
- [Bitácora](docs/bitacora.md)
- [Evidencias por criterio](docs/trazabilidad.md)
- [Resultados de las pruebas](VERIFICACION.md)
- [Guía para subir los cambios a GitHub](docs/github.md)
