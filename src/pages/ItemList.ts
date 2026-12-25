import type { Locator, Page } from '@playwright/test';
import { parseCents } from '../support/money';

/** Product rows, which use the same markup on the inventory, cart and overview pages. */
export class ItemList {
  readonly names: Locator;
  private readonly items: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
  }

  item(name: string): Locator {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async priceOf(name: string): Promise<number> {
    return parseCents(await this.item(name).getByTestId('inventory-item-price').innerText());
  }
}
