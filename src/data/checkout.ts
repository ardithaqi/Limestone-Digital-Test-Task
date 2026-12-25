/** Not published by SauceDemo; inferred from the observed app (see README, Assumptions). */
export const TAX_RATE_PERCENT = 8;

export const productsToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

/** Products whose prices add up to an unrounded item total. `id` is SauceDemo's own cart id. */
export const unroundedTotalProducts = [
  { id: 0, name: 'Sauce Labs Bike Light' },
  { id: 5, name: 'Sauce Labs Fleece Jacket' },
];

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const customer: Customer = { firstName: 'Ada', lastName: 'Tester', postalCode: '10001' };
