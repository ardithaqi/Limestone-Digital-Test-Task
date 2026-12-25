import { customer, productsToBuy, TAX_RATE_PERCENT } from '../../src/data/checkout';
import { expectKnownDefect, knownDefects } from '../../src/data/knownDefects';
import { expect, test } from '../../src/fixtures/test';
import { calculateTotals } from '../../src/support/money';

// Runs once per signed-in user: see the ui-standard and ui-problem projects.
test('checkout overview totals agree with the prices of the two items added', async ({
  userRole,
  header,
  inventoryPage,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
}) => {
  const prices: number[] = [];

  await test.step('add two items to the cart', async () => {
    await inventoryPage.open();
    await expect(header.title).toHaveText('Products');
    for (const product of productsToBuy) {
      prices.push(await inventoryPage.list.priceOf(product));
      await inventoryPage.addToCart(product);
    }
    await expect(header.cartBadge).toHaveText(String(productsToBuy.length));
  });

  await test.step('start checkout from the cart', async () => {
    await header.openCart();
    await expect(cartPage.list.names).toHaveText(productsToBuy);
    await cartPage.checkout();
    await expect(header.title).toHaveText('Checkout: Your Information');
  });

  expectKnownDefect(knownDefects.checkoutLastName, userRole);

  await test.step('enter customer information', async () => {
    await checkoutInformationPage.fill(customer);
    await expect(checkoutInformationPage.lastName).toHaveValue(customer.lastName);
    await expect(checkoutInformationPage.firstName).toHaveValue(customer.firstName);
    await checkoutInformationPage.continue();
  });

  await test.step('verify the overview', async () => {
    await expect(header.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.list.names).toHaveText(productsToBuy);
    for (const [index, product] of productsToBuy.entries()) {
      expect(await checkoutOverviewPage.list.priceOf(product), `${product} price`).toBe(prices[index]);
    }
    expect(await checkoutOverviewPage.displayedTotals()).toEqual(calculateTotals(prices, TAX_RATE_PERCENT));
  });
});
