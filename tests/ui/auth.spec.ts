import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test('should login successfully', async ({ page }) => {
    await page.goto('https://example.com/login');
    
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('https://example.com/dashboard');
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.goto('https://example.com/login');
    
    await page.fill('input[name="email"]', 'wrong@example.com');
    await page.fill('input[name="password"]', 'wrongpass');
    await page.click('button[type="submit"]');
    
    const error = await page.locator('.error-message');
    await expect(error).toContainText('Invalid credentials');
  });
});

test.describe('Navigation', () => {
  test('should navigate to products page', async ({ page }) => {
    await page.goto('https://example.com');
    
    await page.click('a[href="/products"]');
    await expect(page).toHaveURL('https://example.com/products');
  });
});
