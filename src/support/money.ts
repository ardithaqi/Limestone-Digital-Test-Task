/** Money is compared in integer cents, so floating-point noise cannot affect a result. */
export function parseCents(text: string): number {
  const match = /\$(\d+)\.(\d{2})\s*$/.exec(text);
  if (!match) throw new Error(`Expected text ending in a price such as "$9.99", got "${text}"`);
  return Number(match[1]) * 100 + Number(match[2]);
}

export interface OrderTotals {
  itemTotal: number;
  tax: number;
  total: number;
}

/** @param taxRatePercent whole-number percentage, e.g. 8 for 8% */
export function calculateTotals(pricesInCents: number[], taxRatePercent: number): OrderTotals {
  const itemTotal = pricesInCents.reduce((sum, price) => sum + price, 0);
  const tax = Math.round((itemTotal * taxRatePercent) / 100);
  return { itemTotal, tax, total: itemTotal + tax };
}
