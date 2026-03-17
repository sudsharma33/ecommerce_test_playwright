export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.deleteButtons = page.locator('.cart_quantity_delete');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async removeFirstItem() {
    await this.deleteButtons.first().click();
  }
}