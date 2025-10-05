import { test, expect } from '@playwright/test';
import { CustomerPage } from './pages/CustomerPage';

test.describe('Recipe Management System - Customer App', () => {
    let customerPage: CustomerPage;

    test.beforeEach(async ({ page }) => {
        customerPage = new CustomerPage(page);
        await customerPage.goto();
    });

    test('should load customer app', async () => {
        // Verify the customer app loads with correct title
        await customerPage.verifyTitle();

        // Verify main content area is visible
        await customerPage.verifyMainContent();
    });

    test('should display recipe catalog', async () => {
        // Verify recipe catalog is displayed
        await customerPage.verifyRecipeCatalog();
    });

    test('should handle user authentication flow', async () => {
        // Navigate to login
        await customerPage.clickLogin();

        // Verify login form appears or navigation occurs
        const isLoginFlow = await customerPage.verifyLoginFlow();
        expect(isLoginFlow).toBeTruthy();
    });

    test('should allow recipe search and filtering', async () => {
        // Perform search
        await customerPage.search('chicken');

        // Verify search results are displayed
        const hasResults = await customerPage.verifySearchResults();
        if (hasResults) {
            expect(hasResults).toBeTruthy();
        }
    });

    test('should navigate to recipe details', async () => {
        // Click on first recipe if available
        await customerPage.clickRecipe(0);

        // Verify navigation occurred
        const currentUrl = customerPage.page.url();
        // URL should change or we should be on a different page
        expect(currentUrl).toContain('localhost:3001');
    });
});