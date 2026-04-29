import { test, expect } from '@playwright/test';

test.describe('Admin Map Editing Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Log in as an admin before each test
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('anna.nowak@example.com');
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');
    await page.goto('/map');
    await expect(page.getByText('F1-A-01')).toBeVisible();
  });

  test('should allow an admin to drag a desk and edit its rotation', async ({ page }) => {
    // Enable Edit Mode
    await page.getByLabel('Edit Mode').check();
    await expect(page.getByLabel('Edit Mode')).toBeChecked();

    const deskNode = page.locator('.react-flow__node-desk').filter({ hasText: 'F1-A-02' });
    await expect(deskNode).toBeVisible();

    const initialPosition = await deskNode.boundingBox();
    expect(initialPosition).toBeDefined();

    // Drag and drop the desk
    // We use the pane as a stable drop target
    await deskNode.dragTo(page.locator('.react-flow__pane'), {
      // Use force: true to avoid Playwright's actionability checks, as the
      // drag-and-drop can be finicky depending on the exact target.
      force: true,
      // Target a position relative to the initial one to ensure the move is significant
      targetPosition: { x: (initialPosition?.x ?? 0) + 50, y: (initialPosition?.y ?? 0) + 20 },
    });

    // Check for success toast for position update
    await expect(page.getByText('Desk F1-A-02 position updated.')).toBeVisible();

    // Click the desk to open rotation dialog
    await deskNode.click();

    // Dialog should appear
    await expect(page.getByRole('heading', { name: 'Edit Rotation for Desk F1-A-02' })).toBeVisible();

    // Change rotation
    await page.locator('button[role="combobox"]').click();
    await page.locator('div[role="option"]:has-text("90°")').click();
    await page.getByRole('button', { name: 'Save' }).click();

    // Check for success toast for property update
    await expect(page.getByText('Desk updated successfully.')).toBeVisible();
  });
});
