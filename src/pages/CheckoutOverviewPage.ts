import type { Locator, Page } from '@playwright/test';
import { parseCents, type OrderTotals } from '../support/money';
import { ItemList } from './ItemList';

export class CheckoutOverviewPage {
  readonly list: ItemList;
  readonly itemTotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;

  constructor(private readonly page: Page) {
    this.list = new ItemList(page);
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkout-step-two.html');
  }

  async displayedTotals(): Promise<OrderTotals> {
    return {
      itemTotal: parseCents(await this.itemTotal.innerText()),
      tax: parseCents(await this.tax.innerText()),
      total: parseCents(await this.total.innerText()),
    };
  }
}
