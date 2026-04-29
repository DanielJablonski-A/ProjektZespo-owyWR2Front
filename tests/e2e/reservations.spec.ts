import { test, expect } from '@playwright/test';
import { format } from 'date-fns';

test.describe('Reservation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Log in as an employee before each test
    await page.goto('/login');
    await page.locator('input[id="email"]').fill('jan.kowalski@example.com');
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');
  });

  test('should allow a user to create and then cancel a reservation', async ({ page }) => {
    await page.goto('/map');

    // Wait for the map to load
    await expect(page.getByText('F1-A-01')).toBeVisible();

    // Select an available desk. desk-1a02 is available on 2026-04-24.
    await page.getByText('F1-A-02').click();

    // Dialog should appear
    await expect(page.getByRole('heading', { name: 'Reserve Desk F1-A-02' })).toBeVisible();

    // Fill reservation details
    await page.locator('input[id="startTime"]').fill('10:00');
    await page.locator('input[id="endTime"]').fill('11:00');
    await page.getByRole('button', { name: 'Confirm Reservation' }).click();

    // Check for success toast
    await expect(page.getByText('Desk has been reserved successfully.')).toBeVisible();

    // Navigate to My Reservations page
    await page.getByRole('link', { name: 'My Reservations' }).click();
    await page.waitForURL('**/reservations');

    // Find the new reservation in the list.
    const reservationDate = format(new Date('2026-04-24'), 'PPP'); // Using fixed date for consistency
    const reservationCard = page
      .locator('div[data-slot="card"]')
      .filter({ hasText: 'Desk F1-A-02' })
      .filter({ hasText: reservationDate });

    await expect(reservationCard).toBeVisible();
    await expect(reservationCard.getByText('Time: 10:00 - 11:00')).toBeVisible();
    await expect(reservationCard.locator('text="confirmed"')).toBeVisible();

    // Now, cancel the reservation
    await reservationCard.getByRole('button', { name: 'Cancel Reservation' }).click();

    // Confirm dialog should appear
    await expect(page.getByRole('heading', { name: 'Cancel Reservation' })).toBeVisible();
    await page.getByRole('button', { name: 'Confirm' }).click();

    // Check for cancellation success toast
    await expect(page.getByText('Reservation has been cancelled.')).toBeVisible();

    // Verify the status on the card has changed
    await expect(reservationCard.locator('text="cancelled"')).toBeVisible();

    // The cancel button should be disabled now
    await expect(reservationCard.getByRole('button', { name: 'Cancel Reservation' })).toBeDisabled();
  });
});
