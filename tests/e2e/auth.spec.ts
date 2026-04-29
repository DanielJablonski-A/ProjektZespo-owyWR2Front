import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should allow an employee to log in and redirect to the dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('jan.kowalski@example.com');
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('should allow an admin to log in and access admin panel', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('anna.nowak@example.com');
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');

    // Admin should see the Admin Panel link
    await expect(page.getByRole('link', { name: 'Admin Panel' })).toBeVisible();

    // Navigate to admin dashboard by clicking the link
    await page.getByRole('link', { name: 'Admin Panel' }).click();
    await page.waitForURL('**/admin/dashboard');
    await expect(page).toHaveURL(/.*admin\/dashboard/);
    await expect(page.getByRole('heading', { name: 'Admin Dashboard' })).toBeVisible();
  });

  test('should show an error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('invalid@example.com');
    await page.locator('button[type="submit"]').click();
    await expect(
      page.locator('form').getByText('Invalid credentials or user is not active.'),
    ).toBeVisible();
    await expect(page).toHaveURL(/.*login/);
  });

  test('should protect admin routes from non-admin users', async ({ page }) => {
    // Log in as a regular employee
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('jan.kowalski@example.com');
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');

    // Employee should not see Admin Panel link
    await expect(page.getByRole('link', { name: 'Admin Panel' })).not.toBeVisible();

    // Try to access an admin page directly
    await page.goto('/admin/dashboard');

    // Expect to be redirected to the forbidden page
    await page.waitForURL('**/forbidden');
    await expect(page).toHaveURL(/.*forbidden/);
    await expect(page.getByRole('heading', { name: '403 - Access Denied' })).toBeVisible();
  });
});
