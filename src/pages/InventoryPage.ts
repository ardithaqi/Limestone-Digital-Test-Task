import type { Page } from '@playwright/test';
import { ItemList } from './ItemList';

export class InventoryPage {
  readonly list: ItemList;

  constructor(private readonly page: Page) {
    this.list = new ItemList(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async addToCart(productName: string): Promise<void> {
    await this.list.item(productName).getByRole('button', { name: 'Add to cart' }).click();
  }
}
