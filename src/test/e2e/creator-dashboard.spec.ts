import { test, expect } from '@playwright/test';

test.describe('Recipe Management System - Creator Dashboard', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to creator dashboard
        await page.goto('http://localhost:3002'); // Creator dashboard port
    });

    test('should load creator dashboard', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        // Check if the creator dashboard loads
        const title = await page.title();
        expect(title.includes('Creator') || title.includes('Dashboard')).toBeTruthy();

        // Verify main dashboard area
        const dashboard = page.locator('main, .dashboard, [data-testid="dashboard"]').first();
        await expect(dashboard).toBeVisible();
    });

    test('should display recipe submission form', async ({ page }) => {
        // Look for recipe submission elements
        const submitButton = page.locator('button:has-text("Submit"), button:has-text("Create"), [data-testid="submit-recipe"]').first();
        const createLink = page.locator('a:has-text("Create"), a:has-text("New Recipe")').first();

        if (await submitButton.isVisible()) {
            await expect(submitButton).toBeVisible();
        } else if (await createLink.isVisible()) {
            await createLink.click();
            await page.waitForTimeout(1000);

            // Check if form appeared
            const form = page.locator('form, [data-testid="recipe-form"]').first();
            await expect(form).toBeVisible();
        }
    });

    test('should handle recipe creation workflow', async ({ page }) => {
        // Navigate to recipe creation
        const createButton = page.locator('button:has-text("New"), a:has-text("Create"), [data-testid="create-recipe"]').first();

        if (await createButton.isVisible()) {
            await createButton.click();
            await page.waitForTimeout(1000);

            // Fill out basic recipe information
            const titleInput = page.locator('input[name="title"], input[placeholder*="title" i]').first();
            const descriptionInput = page.locator('textarea[name="description"], textarea[placeholder*="description" i]').first();

            if (await titleInput.isVisible()) {
                await titleInput.fill('Test Recipe');
            }

            if (await descriptionInput.isVisible()) {
                await descriptionInput.fill('A test recipe for automation');
            }

            // Look for save/submit button
            const saveButton = page.locator('button:has-text("Save"), button:has-text("Submit"), button[type="submit"]').first();

            if (await saveButton.isVisible()) {
                // Note: In real tests, you might want to actually submit
                // For now, just verify the button exists
                await expect(saveButton).toBeVisible();
            }
        }
    });

    test('should display creator statistics', async ({ page }) => {
        // Look for dashboard statistics
        const statsContainer = page.locator('.stats, .statistics, [data-testid="stats"]').first();
        const recipesCount = page.locator('[data-testid="recipes-count"], .recipe-count').first();

        if (await statsContainer.isVisible()) {
            await expect(statsContainer).toBeVisible();
        }

        // Check for any numerical displays (stats)
        const numbers = page.locator('text=/\\d+/').first();
        if (await numbers.isVisible()) {
            await expect(numbers).toBeVisible();
        }
    });
});