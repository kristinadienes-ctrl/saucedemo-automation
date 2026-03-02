 
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.activeSortLabel = page.locator('.active_option');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item_price');
    this.cartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async addItemToCart() {
    await this.cartButton.click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }
}
module.exports = { InventoryPage };
