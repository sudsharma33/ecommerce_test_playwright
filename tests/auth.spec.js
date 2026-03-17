import { test, expect } from '@playwright/test';
import { HomePage, LoginPage } from '../pages/index.js';
import { validUser, invalidUser } from '../utils/testData.js';

test.describe('Authentication', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);

    await expect(homePage.loggedInText).toBeVisible();  // fix: move to HomePage
  });

  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(invalidUser.email, invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);
    await homePage.logout();

    await expect(page).toHaveURL(/login/);
  });

});