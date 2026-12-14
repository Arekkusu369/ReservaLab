# Cómo leer el grafo de ReservaLab

![Dependencias del backend de ReservaLab](dependency-graph.png)

¿Dónde empieza el recorrido de una reserva? Si queremos seguir lo que pasa después de pulsar **Reservar**, conviene empezar por `presentation/controllers.ts`.

De ahí sale una flecha hacia `application/reservations.ts`. Esa flecha indica que el controlador importa el módulo de reservas. Si seguimos las flechas de ese módulo, llegamos a las validaciones, al manejo de fechas y a los repositorios de aulas y reservas.

Hay dos archivos que se llaman `reservations.ts`. El de `application` decide si se puede hacer la reserva. El de `persistence` se encarga de guardarla y por eso apunta a `models.ts`. Ahí está el índice que evita que dos docentes se queden con el mismo horario.

React se comunica con el backend por HTTP. El dibujo muestra los imports dentro de `src/`, así que los componentes de React quedan fuera.

## ¿Para qué sirve el archivo .dot?

El [DOT](dependency-graph.dot) guarda las relaciones en texto. Por ejemplo, esta línea corresponde a la primera flecha que acabamos de seguir.

```dot
"src/presentation/controllers.ts" -> "src/application/reservations.ts"
```

Graphviz usa esas relaciones para dibujar el grafo y el proyecto guarda la imagen en [SVG](dependency-graph.svg) y [PNG](dependency-graph.png). Las herramientas `@viz-js/viz` y `@resvg/resvg-js` vienen con las dependencias de desarrollo. En Windows tampoco hace falta instalar Graphviz por separado.

## Cómo actualizarlo

Si acabas de descargar el proyecto, ejecuta `npm ci` en la raíz de ReservaLab. Cuando cambies un import, puedes revisar las dependencias y volver a generar los tres archivos con estos comandos.

```powershell
npm run architecture:check
npm run architecture:graph
```

El primero revisa las [reglas de dependency-cruiser](../.dependency-cruiser.cjs). Incluye los imports de tipos y los paquetes externos que usa el backend directamente. El segundo actualiza el DOT, el SVG y el PNG. Puedes correr los dos con la API y MongoDB apagados.

| Qué revisamos | Ejemplo que daría error |
| --- | --- |
| Dependencias circulares | Un controlador importa un servicio y ese servicio vuelve a importar el controlador. |
| Acceso a la base | Una ruta importa Mongoose o un modelo de persistencia directamente. |
| Independencia del dominio | Una validación importa Express, Mongoose u otra capa del backend. |
| Archivos que faltan | Cambiamos el nombre de un archivo y dejamos el import anterior. |

El grafo nos dice qué archivos dependen de otros. Si queremos comprobar qué pasa cuando dos docentes intentan reservar el mismo bloque, tenemos que ejecutar `npm test`. En el [registro de deuda técnica](registro-deuda-tecnica.md) anotamos otros problemas que podrían aparecer al modificar el código.
