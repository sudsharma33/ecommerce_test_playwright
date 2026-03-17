export class ProductPage {
  constructor(page) {
    this.page = page;
    this.firstAddToCart = page.locator('.productinfo .add-to-cart').first();
    this.continueShoppingBtn = page.locator('button:has-text("Continue Shopping")');
    this.viewCartLink = page.locator('a:has-text("View Cart")');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchResults = page.locator('.productinfo');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async addFirstProductToCart() {
    await this.firstAddToCart.click();
    await this.continueShoppingBtn.click();
  }

  async searchProduct(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }
}