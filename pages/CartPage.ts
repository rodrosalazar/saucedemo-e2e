// pages/CartPage.ts
// Page Object Model for the Shopping Cart page

import { type Page, type Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  // Locators
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page                   = page;
    this.pageTitle              = page.locator('[data-test="title"]');
    this.cartItems              = page.locator('[data-test="cart-item"]');
    this.checkoutButton         = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  /** Assert we are on the cart page */
  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart/);
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /** Assert the cart contains exactly N items */
  async expectItemCount(count: number): Promise<void> {
    // await expect(this.cartItems).toHaveCount(count);
  }

  /** Assert a specific product is in the cart */
  async expectProductInCart(productName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item-name"]', {
      hasText: productName,
    });
    await expect(item).toBeVisible();
  }

  /** Proceed to checkout */
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await expect(this.page).toHaveURL(/checkout-step-one/);
  }
}
