# Arquitectura sencilla

ReservaLab es un monolito. Express atiende la API y, cuando se compila, sirve también React. Vite es una herramienta de desarrollo; no es un microservicio del negocio.

## Relación con los ejemplos de clase

El frontend sigue el ejemplo cliente_api_react: App, Header, Navegacion, componentes de listado/formulario, useState, useEffect y fetch. Se escribe en TypeScript/TSX. No se trasladan funciones de clientes/productos ni la carga de imágenes porque no pertenecen a ReservaLab.

El proyecto base de Arquitectura aporta src/index.ts, configuración TypeScript, Vitest, README y docs/contexto.md, bitacora.md y github.md. La rúbrica de Semana 5 requiere separar los controladores de las reglas y del acceso a MongoDB, por eso no se copia el acceso directo a modelos que aparece en algunos controladores del ejemplo Web.

## Capas

| Carpeta | Qué contiene | A quién llama |
| --- | --- | --- |
| frontend/src | React, formularios, listas y fetch | API HTTP |
| src/presentation | Rutas, controladores, sesión, protección HTTP y errores JSON | Aplicación |
| src/application | Funciones para autenticar, consultar, reservar, listar y cancelar | Repositorios |
| src/persistence | Modelos Mongoose, índices y consultas | MongoDB |
| src/domain | Funciones de validación, fechas y categorías de error | No accede a HTTP ni a la base |

La dirección principal es presentación -> aplicación -> persistencia. Dominio contiene funciones compartidas. config.ts es configuración; app.ts e index.ts conectan las piezas. seed.ts es un script para preparar datos, no una ruta pública.

## Recorrido para leer el código

1. Abre frontend/src/components/Aulas.tsx: consultar envía fecha/hora con fetch; reservar envía aula, fecha y hora.
2. src/presentation/routes.ts asigna GET rooms y POST reservations a los controladores.
3. Los controladores llaman a availability o reserve en src/application/reservations.ts.
4. La aplicación valida datos y reglas; consulta roomRepository y reservationRepository.
5. Mongoose lee o guarda los datos. El índice único parcial rechaza duplicados.
6. La aplicación informa el resultado y presentación responde JSON con 200, 201 o el error correspondiente.

CU-03 sigue ese mismo recorrido para el historial propio y la cancelación. CU-04 comprueba el hash y la autorización; el controlador crea o destruye la sesión HTTP. Cada solicitud protegida vuelve a verificar que el docente siga autorizado.

## Datos y reglas importantes

- docentes: email único, hash de contraseña, rol y autorización.
- aulas: nombre, tipo, capacidad y bloques habilitados.
- reservas: docente, aula, fecha local, hora, inicio UTC, estado y marcas temporales.
- sessions: almacenamiento técnico de sesiones, gestionado por connect-mongo.

El índice de reservas es único para room/date/slot solo cuando status=active. No basta con consultar primero si el aula estaba libre: MongoDB evita que dos solicitudes simultáneas confirmen el mismo bloque. Cancelar cambia el estado a cancelled, conserva el historial y libera el bloque.

## Seguridad conservada

Se usan contraseñas hasheadas y cookie HttpOnly/SameSite. Un pequeño token de sesión protege escrituras mediante X-CSRF-Token. El docente se obtiene de la sesión, no de un identificador enviado por el cliente. Se comprueba propietario y plazo al cancelar. Son controles de los casos de uso, aunque la interfaz sea sencilla.

No hay Redux, inyección de dependencias, puertos hexagonales, eventos, colas, microservicios o panel administrativo.
