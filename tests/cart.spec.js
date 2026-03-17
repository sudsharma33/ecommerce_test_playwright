import { test, expect } from '@playwright/test';
import { ProductPage, CartPage, LoginPage } from '../pages/index.js';
test.describe('Cart', () => {

  test('should add a product to cart', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await productPage.goto();
    await productPage.addFirstProductToCart();
    await cartPage.goto();

    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should remove a product from cart', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await productPage.goto();
    await productPage.addFirstProductToCart();
    await cartPage.goto();
    await cartPage.removeFirstItem();

    await expect(cartPage.emptyCartMessage).toBeVisible();
  });

  test('should search for a product and see results', async ({ page }) => {
    const productPage = new ProductPage(page);

    await productPage.goto();
    await productPage.searchProduct('dress');

    const resultCount = await productPage.searchResults.count();
    expect(resultCount).toBeGreaterThan(0);
  });

});