import { test as base } from '@playwright/test';
import { JsonPlaceholderClient } from '../api/JsonPlaceholderClient';
import type { UserRole } from '../config/env';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { HeaderComponent } from '../pages/HeaderComponent';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

/** Set per project in playwright.config.ts, next to the matching storageState. */
export interface TestOptions {
  userRole: UserRole;
}

interface Fixtures {
  loginPage: LoginPage;
  header: HeaderComponent;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  api: JsonPlaceholderClient;
}

export const test = base.extend<TestOptions & Fixtures>({
  userRole: ['standard', { option: true }],
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  header: async ({ page }, use) => use(new HeaderComponent(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInformationPage: async ({ page }, use) => use(new CheckoutInformationPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  api: async ({ request }, use) => use(new JsonPlaceholderClient(request)),
});

export { expect } from '@playwright/test';
