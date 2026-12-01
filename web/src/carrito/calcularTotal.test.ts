import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento y redondea a 2 decimales', () => {
    const items = [{ precio: 100, cantidad: 2, descuento: 0.15 }];

    expect(calcularTotal(items)).toBe(170);
  });

  it('redondea correctamente a 2 decimales con decimales periódicos', () => {
    const items = [{ precio: 10, cantidad: 1, descuento: 1 / 3 }];

    expect(calcularTotal(items)).toBe(6.67);
  });

  it('lanza un error si alguna cantidad es negativa', () => {
    const items = [
      { precio: 50, cantidad: 2 },
      { precio: 25, cantidad: -1 },
    ];

    expect(() => calcularTotal(items)).toThrowError('Cantidad inválida');
  });
});
