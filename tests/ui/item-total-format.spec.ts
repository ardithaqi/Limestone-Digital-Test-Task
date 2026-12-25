import { unroundedTotalProducts } from '../../src/data/checkout';
import { expectKnownDefect, knownDefects } from '../../src/data/knownDefects';
import { expect, test } from '../../src/fixtures/test';

test('checkout overview shows the item total with two decimals', async ({
  userRole,
  cartPage,
  checkoutOverviewPage,
}) => {
  await cartPage.prefill(unroundedTotalProducts.map(({ id }) => id));
  await checkoutOverviewPage.open();
  await expect(checkoutOverviewPage.list.names).toHaveText(unroundedTotalProducts.map(({ name }) => name));

  expectKnownDefect(knownDefects.itemTotalFormat, userRole);
  await expect(checkoutOverviewPage.itemTotal).toHaveText(/\$\d+\.\d{2}$/);
});
