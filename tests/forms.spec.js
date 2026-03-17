import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/index.js';

test.describe('Form Validation', () => {

  test('should not login with empty fields', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');

    // Should stay on login page
    await expect(page).toHaveURL(/login/);
  });

  test('should not login with invalid email format', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('notanemail@gmail.com', 'password123');

    await expect(loginPage.errorMessage).toBeVisible();
  });

});