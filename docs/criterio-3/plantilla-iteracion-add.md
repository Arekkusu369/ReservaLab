# Criterio 3 · Registro de la primera iteración ADD

> Completen esta plantilla en Markdown. Sustituyan las instrucciones entre corchetes. Esta entrega documenta el diseño de una iteración; no exige implementar el módulo. Pueden adjuntar un diagrama sencillo, pero la explicación escrita es obligatoria.

## Datos del equipo

- **Proyecto:** [nombre]
- **Integrantes:** [nombres]
- **Repositorio y rama/commit:** [URL y referencia]
- **Fecha:** [fecha]
- **Iteración:** 1
- **Módulo o elemento seleccionado:** [nombre]

## 1. Propósito y alcance de esta iteración

**¿Qué problema de diseño van a atender en esta iteración y qué parte del proyecto van a refinar?**

[Describan el alcance en 3–6 líneas. Indiquen qué queda dentro y fuera de esta iteración.]

## 2. Driver arquitectónico que guiará la iteración

Seleccionen un driver priorizado del proyecto. Puede ser un **atributo de calidad**, un requerimiento funcional/caso de uso primario o una restricción técnica o de negocio. Debe existir en el documento de drivers o árbol de utilidad del proyecto; si lo ajustan, expliquen por qué.

- **ID y nombre del driver:** [por ejemplo, QA-02 Consistencia de reservas en ReservaLab]
- **Tipo:** [atributo de calidad / funcional / restricción]
- **Fuente:** [usuario, normativa, sílabo del caso, plataforma, cliente, etc.]
- **Prioridad e importancia:** [valor o posición en el árbol y razón]
- **Riesgo o incertidumbre:** [qué podría fallar o qué falta validar]

### 2.1 Si eligieron un atributo de calidad

Redacten el escenario con sus partes completas:

| Parte | Descripción del equipo |
|---|---|
| Fuente del estímulo | [quién o qué origina el evento] |
| Estímulo | [evento o solicitud] |
| Artefacto | [sistema, módulo o dato afectado] |
| Entorno | [condición en la que ocurre] |
| Respuesta | [comportamiento esperado] |
| Medida de respuesta | [umbral verificable: tiempo, porcentaje, cantidad, etc.] |

### 2.2 Si eligieron un requerimiento funcional o una restricción

- **Caso de uso / regla / restricción:** [descripción concreta]
- **Condiciones de aceptación o cumplimiento:** [cómo se sabrá que se satisface]
- **Impacto arquitectónico:** [qué decisión o parte del diseño condiciona]

### 2.3 ¿Por qué se toma este driver ahora?

[Relacionen prioridad, impacto para los interesados y riesgo técnico. Expliquen por qué orienta la primera iteración mejor que otros drivers aún pendientes.]

## 3. Elemento que se va a descomponer

- **Elemento elegido:** [sistema completo o módulo existente]
- **Responsabilidad actual / situación inicial:** [qué hace hoy o qué problema presenta]
- **Motivo para seleccionarlo en esta iteración:** [riesgo, incertidumbre, driver relacionado]
- **Drivers asociados a este elemento:** [IDs y relación]

## 4. Concepto de diseño seleccionado

- **Patrón, táctica o principio que proponen:** [nombre]
- **Cómo responde al driver:** [mecanismo causal, no solo definición]
- **Alternativa de diseño considerada:** [otra forma posible]
- **Compromiso o costo aceptado:** [complejidad, rendimiento, mantenimiento, etc.]

## 5. Diseño propuesto del módulo

Describan el módulo con suficiente detalle para que otro equipo pueda entender qué hace y cómo colabora. No basta con indicar su nombre o dibujar una caja.

- **Nombre del módulo:** [nombre]
- **Responsabilidad principal (una frase):** [verbo + objeto + propósito]
- **Qué no es responsabilidad del módulo:** [límites explícitos]
- **Información o decisiones internas que oculta:** [p. ej., SQL, proveedor, algoritmo]
- **Elementos internos que propone:** [submódulos, clases, adaptadores o componentes]

| Elemento interno | Responsabilidad | Colabora con / depende de |
|---|---|---|
| [elemento 1] | [responsabilidad] | [contrato o módulo] |
| [elemento 2] | [responsabilidad] | [contrato o módulo] |
| [elemento 3] | [responsabilidad] | [contrato o módulo] |

### 5.1 Interfaz y colaboración

- **Operaciones o eventos que expone:** [nombre, propósito y datos principales]
- **Datos de entrada y salida:** [tipos/conceptos; no incluyan datos personales reales]
- **Dependencias permitidas:** [módulos/contratos necesarios]
- **Dependencias que deben evitarse:** [límites que protegen]
- **Flujo principal de colaboración:** [pasos numerados desde la solicitud hasta la respuesta]

### 5.2 Representación opcional

[Inserten un diagrama o describan el esquema. Indiquen qué significa cada flecha: por ejemplo, “A → B = A depende de B”.]

## 6. Verificación del driver y refinamiento

- **¿Cómo comprobarían que el diseño responde al driver?** [prueba, análisis, prototipo, revisión]
- **Medida o evidencia esperada:** [resultado observable y umbral, si aplica]
- **Restricciones convertidas en reglas para el módulo:** [reglas concretas]
- **Riesgos o preguntas que quedan abiertos:** [lista breve]
- **¿Qué elemento requiere otra iteración y por qué?:** [siguiente elemento]

## 7. Resumen de la iteración

[Redacten un párrafo de 120–200 palabras que conecte: driver priorizado → elemento elegido → concepto de diseño → módulo y responsabilidades → forma de verificación.]

## 8. Trazabilidad

| Driver (ID) | Decisión de diseño | Módulo / interfaz afectada | ADR que la registra | Evidencia de verificación |
|---|---|---|---|---|
| [ID] | [decisión] | [módulo] | [ADR-00X] | [prueba/medida] |
