// pages/LoginPage.ts
// Page Object Model for the Login page

import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  // Locators
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly loginLogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput  = page.locator('[data-test="username"]');
    this.passwordInput  = page.locator('[data-test="password"]');
    this.loginButton    = page.locator('[data-test="login-button"]');
    this.errorMessage   = page.locator('[data-test="error"]');
    this.loginLogo      = page.locator('.login_logo');
  }

  /** Navigate to the login page */
  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.loginLogo).toBeVisible();
  }

  /** Fill credentials and submit */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Assert that a login error is visible */
  async expectError(message: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }
}
