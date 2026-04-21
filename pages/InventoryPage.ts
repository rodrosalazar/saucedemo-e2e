// pages/InventoryPage.ts
// Page Object Model for the Products / Inventory page

import { type Page, type Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  // Locators
  readonly pageTitle: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly inventoryList: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page          = page;
    this.pageTitle     = page.locator('[data-test="title"]');
    this.menuButton    = page.locator('#react-burger-menu-btn');
    this.logoutLink    = page.locator('#logout_sidebar_link');
    this.cartIcon      = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge     = page.locator('[data-test="shopping-cart-badge"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.sortDropdown  = page.locator('[data-test="product-sort-container"]');
  }

  /** Assert we are on the inventory page */
  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryList).toBeVisible();
  }

  /** Add a product to cart by its data-test attribute */
  async addProductToCart(addButtonTestId: string): Promise<void> {
    const addButton = this.page.locator(`[data-test="${addButtonTestId}"]`);
    await expect(addButton).toBeVisible();
    await addButton.click();
  }

  /** Remove a product from cart by its data-test attribute (remove-<product>) */
  async removeProductFromCart(removeButtonTestId: string): Promise<void> {
    const removeButton = this.page.locator(`[data-test="${removeButtonTestId}"]`);
    await expect(removeButton).toBeVisible();
    await removeButton.click();
  }

  /** Assert the cart badge shows the expected item count */
  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).not.toBeVisible();
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }

  /** Navigate to the shopping cart */
  async goToCart(): Promise<void> {
    await this.cartIcon.click();
    await expect(this.page).toHaveURL(/cart/);
  }

  /** Open the side menu and logout */
  async logout(): Promise<void> {
    await this.menuButton.click();
    await expect(this.logoutLink).toBeVisible();
    await this.logoutLink.click();
    await expect(this.page).toHaveURL('/');
  }

  /** Sort products using the dropdown */
  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }
}
