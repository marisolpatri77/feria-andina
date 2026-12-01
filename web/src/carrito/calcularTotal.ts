export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total de los productos del carrito aplicando los descuentos
 * opcionales (de 0 a 1) y redondeando el resultado a 2 decimales.
 */
export function calcularTotal(items: readonly ItemCarrito[]): number {
  const total = items.reduce((acumulado, item) => {
    if (item.cantidad < 0) {
      throw new Error('Cantidad inválida');
    }

    const descuento = item.descuento ?? 0;
    const subtotal = item.precio * item.cantidad * (1 - descuento);
    return acumulado + subtotal;
  }, 0);

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
