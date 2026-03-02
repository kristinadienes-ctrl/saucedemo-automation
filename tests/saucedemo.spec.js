 
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('SauceDemo Core Functionality', () => {
  let loginPage;
  let inventoryPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
  });

  // Test Case 1: Standard Login
  test('should login successfully with standard_user', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.sortDropdown).toBeVisible();
  });

  // Test Case 2: Complete Purchase (E2E)
  test('should complete the full purchase flow', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addItemToCart();
    await inventoryPage.navigateToCart();

    await page.locator('[data-test="checkout"]').click();
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.finishCheckout();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  // Test Case 3: Sort Functionality
  test('should sort products by price (low to high)', async () => {
    await loginPage.login('standard_user', 'secret_sauce');

    // Sort by Price (low to high)
    await inventoryPage.sortBy('lohi');

    // Scrape prices and verify they are sorted
    const prices = await inventoryPage.inventoryItems.allInnerTexts();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
  });

  // Test Case 4: Error Handling (Locked Out User)
  test('should show error message for locked_out_user', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
  });
});
