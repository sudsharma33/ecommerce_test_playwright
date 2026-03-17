export class HomePage {
  constructor(page) {
    this.page = page;
    this.navbar = page.locator('#header');
    this.deleteAccountLink = page.locator('a:has-text("Delete Account")');
    this.logoutLink = page.locator('a:has-text("Logout")');
    this.cartLink = page.locator('a:has-text("Cart")');
    this.productsLink = page.locator('a:has-text("Products")');
  }

  async goto() {
    await this.page.goto('/');
  }

  async logout() {
    await this.logoutLink.click();
  }
}