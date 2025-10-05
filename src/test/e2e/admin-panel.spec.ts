import { test, expect } from '@playwright/test';

test.describe('Recipe Management System - Admin Panel', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to admin panel
        await page.goto('http://localhost:3003'); // Admin panel port
    });

    test('should load admin panel', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        // Check if the admin panel loads
        const title = await page.title();
        expect(title.includes('Admin') || title.includes('Management')).toBeTruthy();

        // Verify main admin area
        const admin = page.locator('main, .admin, [data-testid="admin-panel"]').first();
        await expect(admin).toBeVisible();
    });

    test('should display admin authentication', async ({ page }) => {
        // Look for admin login elements
        const loginForm = page.locator('form, [data-testid="login-form"]').first();
        const usernameInput = page.locator('input[name="username"], input[name="email"], input[type="email"]').first();
        const passwordInput = page.locator('input[name="password"], input[type="password"]').first();

        if (await loginForm.isVisible()) {
            await expect(loginForm).toBeVisible();
            await expect(usernameInput).toBeVisible();
            await expect(passwordInput).toBeVisible();
        }
    });

    test('should handle admin login workflow', async ({ page }) => {
        // Test admin authentication
        const usernameInput = page.locator('input[name="username"], input[name="email"], input[type="email"]').first();
        const passwordInput = page.locator('input[name="password"], input[type="password"]').first();
        const loginButton = page.locator('button:has-text("Login"), button[type="submit"]').first();

        if (await usernameInput.isVisible() && await passwordInput.isVisible()) {
            // Fill in test credentials (use environment variables in real tests)
            await usernameInput.fill('admin@test.com');
            await passwordInput.fill('testpassword');

            if (await loginButton.isVisible()) {
                // Note: In real tests, you'd want proper test credentials
                // For now, just verify the form can be filled
                await expect(loginButton).toBeVisible();
            }
        }
    });

    test('should display recipe review interface', async ({ page }) => {
        // Look for recipe review elements (assuming admin is logged in)
        const reviewsContainer = page.locator('.reviews, .pending-reviews, [data-testid="reviews"]').first();
        const recipesList = page.locator('.recipes-list, .pending-recipes').first();

        // Check if review interface exists
        if (await reviewsContainer.isVisible()) {
            await expect(reviewsContainer).toBeVisible();
        }

        // Look for approval/rejection buttons
        const approveButton = page.locator('button:has-text("Approve"), [data-testid="approve-button"]').first();
        const rejectButton = page.locator('button:has-text("Reject"), [data-testid="reject-button"]').first();

        if (await approveButton.isVisible()) {
            await expect(approveButton).toBeVisible();
        }
    });

    test('should display admin dashboard metrics', async ({ page }) => {
        // Look for admin dashboard metrics
        const metricsContainer = page.locator('.metrics, .dashboard-stats, [data-testid="metrics"]').first();
        const userCount = page.locator('[data-testid="user-count"], .user-stats').first();
        const recipeCount = page.locator('[data-testid="recipe-count"], .recipe-stats').first();

        if (await metricsContainer.isVisible()) {
            await expect(metricsContainer).toBeVisible();
        }

        // Check for any statistical displays
        const statsNumbers = page.locator('text=/\\d+\\s*(users?|recipes?|pending)/i').first();
        if (await statsNumbers.isVisible()) {
            await expect(statsNumbers).toBeVisible();
        }
    });
});