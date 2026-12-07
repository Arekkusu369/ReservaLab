# ReservaLab

Proyecto universitario del Grupo 5 - Arquitectura de Software.
Versión 0.3.0: React + TypeScript, con una API Express sencilla y organizada en capas.

La interfaz usa un tema carmesí y negro con degradados suaves.

## Qué hace

- CU-01: consultar disponibilidad de aulas y laboratorios.
- CU-02: reservar un bloque de una hora con confirmación automática.
- CU-03: ver y cancelar únicamente las reservas propias.
- CU-04: iniciar y cerrar sesión como docente autorizado.

CU-04 se usa aquí como login, según la Parte 2 y la confirmación del equipo del 7 de diciembre. En la Parte 1 ese código tenía otro significado; ver docs/contexto.md. Registrar usuarios de un aula y gestionar espacios quedan fuera de esta versión.

## Antes de comenzar

Necesitas Node.js 22.12 o superior (recomendado 24), npm y MongoDB funcionando. La tecnología de MongoDB sigue pendiente de aprobación del profesor; las instrucciones de Semana 5 permiten una alternativa con evidencias equivalentes.

Descomprime esta versión en una carpeta nueva para no mezclarla con los archivos de v0.1/v0.2. Abre en VS Code la carpeta completa ReservaLab, donde está package.json. Abre Terminal > Nueva terminal y ejecuta:

```powershell
npm ci
npm run setup
```

setup crea .env con un secreto aleatorio. Si .env ya existe, conserva sus opciones y solo repara SESSION_SECRET cuando falta, es demasiado corto o conserva el marcador REEMPLAZAR. Revisa MONGODB_URI y DEMO_PASSWORD en ese archivo. Para una base local se usa mongodb://127.0.0.1:27017/reservalab.

Si ya existía un .env de la versión anterior, conserva tu contraseña y cambia APP_ORIGIN a http://localhost:5173 para el desarrollo con React.

## Iniciar MongoDB

Si MongoDB está instalado como servicio de Windows, abre Servicios y comprueba que el servicio MongoDB esté iniciado. Si ya está funcionando por tu proyecto de clase, no arranques otra instancia en el mismo puerto.

Si tienes el ejecutable pero no un servicio, puedes usar una terminal adicional. Ajusta la ruta a la versión instalada:

```powershell
New-Item -ItemType Directory -Force .mongo-data
& 'C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe' --dbpath '.mongo-data' --bind_ip 127.0.0.1 --port 27017
```

Mantén esa terminal abierta. También puedes usar una instancia propia accesible mediante MONGODB_URI. No publiques credenciales ni el archivo .env.

## Cargar los datos ficticios

Con MongoDB funcionando:

```powershell
npm run seed
```

Crea cuatro espacios y estas cuentas:

| Correo | Contraseña |
| --- | --- |
| ana@reservalab.test | El valor de DEMO_PASSWORD |
| luis@reservalab.test | El valor de DEMO_PASSWORD |

La plantilla usa DocenteDemo2026! como contraseña ficticia inicial. Puedes cambiarla antes del primer seed. Si la base ya tenía esas cuentas, el seed conserva sus contraseñas anteriores. No hay registro público ni datos institucionales reales.

## Ejecutar como en Desarrollo Web

Usa dos terminales en la misma carpeta:

Terminal 1, API:

```powershell
npm run api
```

Terminal 2, React con Vite:

```powershell
npm run dev
```

Abre http://localhost:5173. Mantén las dos terminales abiertas. La API escucha en 3000; Vite envía /api a ese puerto mediante un proxy. No hace falta configurar CORS.

No abras index.html con file:// ni con Live Server: React/TSX necesita Vite y las reservas necesitan la API.

## Ejecutar la versión compilada

```powershell
npm run build
npm start
```

Abre http://localhost:3000. Express sirve la API y frontend/dist. En development también se admite ese origen local, por lo que no necesitas cambiar APP_ORIGIN al alternar entre estas dos formas de ejecución. En producción se debe configurar APP_ORIGIN con el dominio HTTPS real y NODE_ENV=production.

## Organización

```text
ReservaLab/
  src/
    index.ts                Arranque de la API
    app.ts                  Express y sesión
    config.ts               Variables de entorno
    presentation/           Rutas, controladores y middleware HTTP
    application/            Funciones con reglas de cada caso de uso
    domain/                 Validación, fechas y errores
    persistence/            Modelos Mongoose y consultas
    seed.ts                 Preparación de datos ficticios
  frontend/
    index.html
    src/
      main.tsx
      App.tsx
      api.ts                Fetch y token de sesión
      types.ts
      horarios.ts
      components/           Header, Navegacion, InicioSesion, Aulas, Aula, MisReservas
      styles.css
  tests/                    Pruebas de flujos y contrato
  scripts/                  Setup y validación OpenAPI
  docs/                     Contexto, arquitectura, bitácora y contrato
```

Se mantiene el estilo de componentes, useState, useEffect y fetch del ejemplo cliente_api_react, escrito en .ts/.tsx. El backend conserva las carpetas del proyecto base de Arquitectura para cumplir la separación en capas. No se usan Redux, contextos globales, microservicios ni arquitectura hexagonal.

Todos los archivos fuente de programación son TypeScript/TSX. Las extensiones .js de algunos imports del backend se refieren al resultado compilado de TypeScript para Node, no a archivos fuente que tengas que crear. Vite también genera JavaScript para que lo ejecute el navegador; esos archivos generados están ignorados por Git.

## Pruebas

```powershell
npm run typecheck
npm run build
npm run validate:api
npm test
```

- typecheck comprueba backend, frontend y pruebas.
- build compila API y React.
- validate:api valida docs/openapi.yaml.
- test ejecuta Vitest: éxito y errores de los cuatro flujos, persistencia, sesión, índice único, 100 pares concurrentes de QA-02 y 30 solicitudes anónimas de QA-03.

Hay dos pruebas unitarias de dominio independientes de MongoDB en tests/domain.test.ts. Para ejecutarlas por separado: `npm test -- tests/domain.test.ts`. Las demás pruebas son de integración o validación de contrato; no se las presenta como unitarias.

Las pruebas usan MongoDB real temporal, sin tocar tu base de aplicación. La primera ejecución descarga un binario y requiere internet. Si ya tienes mongod instalado puedes evitar la descarga, ajustando esta ruta:

```powershell
$env:MONGOMS_SYSTEM_BINARY = 'C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe'
$env:MONGOMS_VERSION = '9.0.4'
npm test
```

Esos valores corresponden al entorno verificado; usa la ruta y versión reales de tu máquina. Para validar solo el contrato, sin MongoDB: npm run validate:api. No se midieron rendimiento con 60 usuarios, 10.000 reservas, disponibilidad mensual ni usabilidad con docentes.

## Si VS Code muestra errores como los de las capturas

1. Asegúrate de abrir la carpeta completa que contiene package.json y tsconfig.json.
2. Ejecuta npm ci en esa carpeta y comprueba que termine correctamente. Instala Express, Mongoose y los tipos de Node/React.
3. Ejecuta npm run typecheck.
4. Si el comando pasa pero el editor sigue rojo, usa Ctrl+Shift+P > TypeScript: Restart TS Server.

No cambies .ts a .js ni borres los tipos para ocultar los errores. Si npm ci falla, conserva el mensaje de la terminal para revisar la causa.

Si aparece un error de conexión a MongoDB, comprueba que el servicio esté iniciado y que MONGODB_URI sea correcto. Si dice Origen no permitido, entra por localhost:5173 y revisa APP_ORIGIN. Si falla la conexión a la API desde React, comprueba la terminal de npm run api.

## Documentación de la entrega

- [Contexto y correspondencia con tus avances](docs/contexto.md)
- [Capas y recorrido del código](docs/arquitectura.md)
- [Contrato OpenAPI](docs/openapi.yaml)
- [Bitácora](docs/bitacora.md)
- [Evidencias por criterio](docs/trazabilidad.md)
- [Guía GitHub](docs/github.md)
- [Resultados reales y límites](VERIFICACION.md)

La carpeta del ejemplo de clase y los PDFs originales no se modificaron. Los datos de la aplicación son ficticios. Para entregar el enlace en Moodle, indicar la rama y el commit publicados que debe evaluar el profesor.
