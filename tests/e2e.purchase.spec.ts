// tests/e2e.purchase.spec.ts
// End-to-End test: login → add to cart → checkout → logout
// Covers the complete happy-path for a standard user purchase.

import { test, expect } from '@playwright/test';
import { LoginPage }     from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage }      from '../pages/CartPage';
import { CheckoutPage }  from '../pages/CheckoutPage';
import {
  credentials,
  products,
  checkoutInfo,
} from '../fixtures/testData';

test.describe('SauceDemo — Complete Purchase Flow', () => {

  // Page Object instances shared across steps via beforeEach
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage     = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage      = new CartPage(page);
    checkoutPage  = new CheckoutPage(page);
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // MAIN HAPPY PATH
  // ─────────────────────────────────────────────────────────────────────────────
  test(
    'should complete a full purchase and logout successfully',
    async ({ page }) => {

      // ── STEP 0: Navigate & Login ──────────────────────────────────────────
      await test.step('Navigate to login page', async () => {
        await loginPage.goto();
      });

      await test.step('Login with valid credentials', async () => {
        await loginPage.login(
          credentials.validUser.username,
          credentials.validUser.password
        );
        await inventoryPage.expectLoaded();
      });

      // ── STEP 1: Add product to cart ───────────────────────────────────────
      await test.step('Add "Sauce Labs Backpack" to cart', async () => {
        await inventoryPage.addProductToCart(products.backpack.dataTestId);
        await inventoryPage.expectCartCount(1);
      });

      // ── STEP 2: Add another product to cart ───────────────────────────────────────
      await test.step('Add "Sauce Labs Bike Light" to cart', async () => {
        await inventoryPage.addProductToCart(products.bikeLight.dataTestId);
        await inventoryPage.expectCartCount(2);
      });

      // ── STEP 3: Review cart ───────────────────────────────────────────────
      await test.step('Navigate to cart and verify item', async () => {
        await inventoryPage.goToCart();
        await cartPage.expectLoaded();
        await cartPage.expectItemCount(2);
        await cartPage.expectProductInCart(products.backpack.name);
        await cartPage.expectProductInCart(products.bikeLight.name);
      });

      // ── STEP 4: Checkout — Step 1 (Personal Info) ─────────────────────────
      await test.step('Proceed to checkout and fill personal info', async () => {
        await cartPage.proceedToCheckout();
        await checkoutPage.expectStep1Loaded();
        await checkoutPage.fillPersonalInfo(
          checkoutInfo.firstName,
          checkoutInfo.lastName,
          checkoutInfo.postalCode
        );
        await checkoutPage.continueToStep2();
      });

      // ── STEP 5: Checkout — Step 2 (Order Overview) ────────────────────────
      await test.step('Verify order summary and finish purchase', async () => {
        await checkoutPage.expectStep2Loaded();
        await checkoutPage.expectOrderSummaryContains(products.backpack.name);
        await checkoutPage.finishPurchase();
      });

      // ── STEP 6: Order Confirmation ────────────────────────────────────────
      await test.step('Verify order confirmation screen', async () => {
        await checkoutPage.expectOrderComplete();
        await checkoutPage.backToProducts();
        await inventoryPage.expectLoaded();
      });

      // ── STEP 7: Logout ────────────────────────────────────────────────────
      await test.step('Logout via side menu', async () => {
        await inventoryPage.logout();
        await expect(page).toHaveURL('/');
      });
    }
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // EDGE CASES
  // ─────────────────────────────────────────────────────────────────────────────

  test('should show error when logging in with empty credentials', async () => {
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.expectError('Username is required');
  });

  test('should show error when logging in with wrong password', async () => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  test('should show error when checkout info is incomplete', async () => {
    await loginPage.goto();
    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );
    await inventoryPage.expectLoaded();
    await inventoryPage.addProductToCart(products.backpack.dataTestId);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectStep1Loaded();

    // Submit without filling any field
    await checkoutPage.continueButton.click();
    await checkoutPage.expectStep1Error('First Name is required');
  });
});
