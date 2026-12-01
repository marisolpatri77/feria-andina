# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: GitHub Copilot (agente en VS Code), rama `copilot-calcular-total`
- Herramienta B: Antigravity (IDE, modelo Gemini 4 Hydrogen, High), rama `antigravity-calcular-total`

Las dos ramas salen del mismo `main`, que ya tenía `AGENTS.md`, `.github/copilot-instructions.md` y la configuración de Vitest en `web/`. Usé el mismo prompt, sin cambios, en ambas.

Intenté usar Cursor como segunda herramienta, pero se agotó la cuota del plan gratuito y no pude completar la tarea, así que usé Antigravity.

## Comparación
| Criterio | Copilot | Antigravity |
|---|---|---|
| Tiempo hasta una versión aceptable | Unos 2 minutos (prompt enviado a las 2:36, terminó a las 2:38) | 39 segundos de trabajo del agente |
| Correcciones necesarias | Ninguna sobre el código | Ninguna sobre el código |
| Tests (¿pasan? ¿cubren casos borde?) | 3 de 3 pasan. Cubre los 3 casos pedidos. El test de descuento (19.99 × 2 con 15%) sí ejercita el redondeo | 4 de 4 pasan. Cubre los 3 pedidos y agrega uno de decimales periódicos. El test del descuento (100 × 2 con 15%) da 170 exacto, así que no ejercita el redondeo; ese caso lo cubre el test extra |
| Fidelidad a AGENTS.md | Adjuntó `AGENTS.md` y `package.json` como referencias. No leyó `copilot-instructions.md`. No usa `any`, error exacto "Cantidad inválida", nombres en español | Leyó solo `AGENTS.md`. No usa `any`, error exacto "Cantidad inválida", nombres en español |

### Evidencia: resultado de `npm test`

Copilot:
```
  ✓ lanza un error si la cantidad es negativa 1ms

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  02:44:36
   Duration  263ms (transform 63%, import 23%, worker 10%, tests 5%)
```

Antigravity:
```
 ✓ src/carrito/calcularTotal.test.ts (4 tests) 4ms
   ✓ calcularTotal (4)
     ✓ devuelve 0 cuando el carrito está vacío 1ms
     ✓ calcula el total de un producto con descuento y redondea a 2 decimales 0ms
     ✓ redondea correctamente a 2 decimales con decimales periódicos 0ms
     ✓ lanza un error si alguna cantidad es negativa 1ms

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  03:38:25
   Duration  286ms (import 44%, transform 31%, worker 16%, tests 9%)
```

### Diferencias en el código
- Las dos funciones tienen la misma lógica: validan `cantidad < 0`, tratan `descuento` ausente como 0 (`?? 0`) y redondean con `Math.round((total + Number.EPSILON) * 100) / 100`.
- Antigravity exporta la `interface ItemCarrito`, usa `readonly ItemCarrito[]` y agregó un comentario JSDoc que no se había pedido. Copilot usa un `type` sin exportar y no agrega comentarios.
- El test de cantidad negativa de Antigravity mezcla un item válido y uno inválido, así que comprueba que el error se detecta en cualquier posición. El de Copilot usa un solo item.

## Qué acepté, qué corregí y por qué
No corregí el código de ninguna de las dos herramientas: aceptar la creación de los archivos con la función y los tests me pareció razonable porque, al leerlos, cumplían lo pedido y las reglas de `AGENTS.md` (sin `any`, mensaje de error exacto, nombres en español).

La única corrección fue del entorno, no del código. En mi primera prueba con Copilot, el agente creó la función y los tests pero no pudo ejecutarlos, porque en el proyecto no había `package.json` ni Vitest instalado. Instalé las dependencias manualmente en `web/` (`npm init -y`, `npm install -D vitest typescript` y el script `"test": "vitest run"`). Con eso los tests corrieron. Después descarté esa primera rama y repetí la prueba con Copilot desde un `main` actualizado, para que las dos herramientas partieran de las mismas condiciones. Sin esas dependencias instaladas, los tests no corren con ninguna de las dos herramientas.

También observé que `copilot-instructions.md` no lo leyó ninguna de las dos herramientas en esta prueba, aunque existía en `main`. Ambas se guiaron por `AGENTS.md`.

## Un caso borde que el prompt no contemplaba
Ninguna de las dos funciones valida el `descuento` ni el precio. Ejemplos:
- `descuento: 1.5` hace que `(1 - 1.5)` sea negativo, y el producto resta del total (`{ precio: 100, cantidad: 1, descuento: 1.5 }` da -50).
- `descuento: -0.2` sube el precio un 20%.
- `precio: -50` pasa sin error.
- `cantidad: NaN` también pasa, porque `NaN < 0` es `false`.

El prompt decía que el descuento va de 0 a 1, pero no indicaba qué hacer si no se cumple, y las dos herramientas lo dejaron sin validar. En una próxima versión del prompt agregaría esa regla, por ejemplo lanzar un error con un mensaje como "Descuento inválido" cuando el valor esté fuera de 0 a 1.

## Para qué tarea usaría cada herramienta
- **Copilot:** para trabajar dentro de VS Code con el código a la vista, revisando y aceptando cambios paso a paso. Tardó más, pero queda integrado al editor donde ya estoy.
- **Antigravity:** para tareas chicas y bien definidas que quiero resolver rápido. Fue mucho más veloz que Copilot (39 segundos) y agregó un test extra que no se había pedido.
- **Cursor:** su plan gratuito se agotó antes de poder usarlo, por lo que no lo recomendaría como única opción sin plan pago.

Esta conclusión se basa en una sola tarea chica, así que no puedo generalizarla.