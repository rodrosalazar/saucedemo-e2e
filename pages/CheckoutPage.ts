// pages/CheckoutPage.ts
// Page Object Model covering both checkout steps + order confirmation

import { type Page, type Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Step 1 — personal info
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // Step 2 — order overview
  readonly summaryItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  // Confirmation
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Step 1
    this.firstNameInput  = page.locator('[data-test="firstName"]');
    this.lastNameInput   = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton  = page.locator('[data-test="continue"]');
    this.cancelButton    = page.locator('[data-test="cancel"]');
    this.errorMessage    = page.locator('[data-test="error"]');

    // Step 2
    this.summaryItems  = page.locator('[data-test="inventory-item"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel      = page.locator('[data-test="tax-label"]');
    this.totalLabel    = page.locator('[data-test="total-label"]');
    this.finishButton  = page.locator('[data-test="finish"]');

    // Confirmation
    this.completeHeader  = page.locator('[data-test="complete-header"]');
    this.completeText    = page.locator('[data-test="complete-text"]');
    this.backHomeButton  = page.locator('[data-test="back-to-products"]');
  }

  // ── Step 1 ──────────────────────────────────────────────────────────────────

  async expectStep1Loaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one/);
    await expect(this.firstNameInput).toBeVisible();
  }

  async fillPersonalInfo(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToStep2(): Promise<void> {
    await this.continueButton.click();
    await expect(this.page).toHaveURL(/checkout-step-two/);
  }

  async expectStep1Error(message: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }

  // ── Step 2 ──────────────────────────────────────────────────────────────────

  async expectStep2Loaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two/);
    await expect(this.finishButton).toBeVisible();
  }

  async expectOrderSummaryContains(productName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item-name"]', {
      hasText: productName,
    });
    await expect(item).toBeVisible();
  }

  async finishPurchase(): Promise<void> {
    await this.finishButton.click();
    await expect(this.page).toHaveURL(/checkout-complete/);
  }

  // ── Confirmation ─────────────────────────────────────────────────────────────

  async expectOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await expect(this.completeText).toBeVisible();
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
    await expect(this.page).toHaveURL(/inventory/);
  }
}
