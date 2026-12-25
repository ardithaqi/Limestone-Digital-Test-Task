import type { Locator, Page } from '@playwright/test';
import { ItemList } from './ItemList';

export class CartPage {
  readonly list: ItemList;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.list = new ItemList(page);
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** Fills the cart through the browser storage SauceDemo keeps it in. Call before opening a page. */
  async prefill(productIds: number[]): Promise<void> {
    await this.page.addInitScript((ids) => {
      localStorage.setItem('cart-contents', JSON.stringify(ids));
    }, productIds);
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
