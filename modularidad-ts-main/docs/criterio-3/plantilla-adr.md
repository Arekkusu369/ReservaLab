# Plantilla · Registro de decisión arquitectónica (ADR)

> Usen una copia de esta plantilla por cada decisión. Para C3 deben entregar **al menos tres ADR**. Cada registro debe tratar una decisión arquitectónica concreta y comparar **dos o más alternativas reales**. Sustituyan todas las instrucciones entre corchetes.

## ADR-[número]: [decisión expresada en una frase]

- **Estado:** [propuesta / aceptada / rechazada / reemplazada]
- **Fecha:** [AAAA-MM-DD]
- **Responsables:** [equipo o persona]
- **Iteración ADD relacionada:** [enlace o ruta a `iteracion-1.md`]
- **Módulo(s) relacionado(s):** [nombres]
- **Drivers relacionados:** [IDs del documento de drivers / árbol de utilidad]

## 1. Contexto

### Problema que requiere una decisión

[Describan la situación concreta y por qué el equipo debe decidir. Eviten comenzar con la tecnología elegida.]

### Drivers y restricciones

- [Driver priorizado y cómo incide]
- [Restricción técnica/de negocio relevante]
- [Supuestos importantes]

### Consecuencia de no decidir

[¿Qué riesgo, inconsistencia o bloqueo se mantiene si no se toma una decisión?]

## 2. Alternativas consideradas

Incluyan dos o más opciones plausibles. Pueden incluir mantener la situación actual si es una alternativa real. Comparen las opciones con los drivers y restricciones; no basta con enumerarlas.

| Alternativa | Cómo funcionaría | Ventajas respecto a los drivers | Costos, riesgos o límites |
|---|---|---|---|
| A. [nombre] | [descripción] | [beneficio] | [trade-off] |
| B. [nombre] | [descripción] | [beneficio] | [trade-off] |
| C. [opcional] | [descripción] | [beneficio] | [trade-off] |

## 3. Decisión

**Se decide:** [opción elegida, expresada de forma concreta.]

**Justificación:** [por qué esta alternativa satisface mejor los drivers priorizados y cumple las restricciones. Indiquen qué compromiso se acepta y por qué es razonable.]

## 4. Consecuencias

### Positivas

- [beneficio esperado y driver que apoya]

### Costos o consecuencias negativas

- [complejidad, trabajo, limitación o impacto aceptado]

### Riesgos y mitigaciones

| Riesgo | Mitigación / responsable |
|---|---|
| [riesgo] | [acción] |

## 5. Verificación y condiciones para revisar la decisión

- **Evidencia para comprobarla:** [prueba, métrica, revisión o demostración]
- **Resultado esperado:** [criterio medible/observable]
- **Se revisará esta ADR si:** [cambio en drivers, escala, restricción o evidencia]

## 6. Trazabilidad y referencias

- **Driver(s):** [IDs y enlaces]
- **Sección de la iteración ADD:** [enlace/ruta y paso relacionado]
- **Archivos/código afectados o previstos:** [rutas, si aplica]
- **Fuentes consultadas:** [referencias breves]

