/** «Є 18 шт., у замовленні 24» when the order asks for more than the stock; null otherwise. */
export const stockShortage = (stock: number | null, quantity: number): string | null =>
  stock !== null && quantity > stock ? `Є ${stock} шт., у замовленні ${quantity}` : null;
