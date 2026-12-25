import type { Locator, Page } from '@playwright/test';
import type { Credentials } from '../config/env';

export class LoginPage {
  readonly error: Locator;
  readonly loginButton: Locator;
  private readonly username: Locator;
  private readonly password: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async signIn({ username, password }: Credentials): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
