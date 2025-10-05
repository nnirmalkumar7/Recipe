import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Recipe Management System - Home Page', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.goto();
    });

    test('should load home page successfully', async () => {
        // Verify the page loads and title is correct
        await homePage.verifyTitle();

        // Verify the main heading exists
        await homePage.verifyMainHeading();

        // Verify the page is fully loaded
        expect(await homePage.isLoaded()).toBeTruthy();
    });

    test('should display navigation menu', async () => {
        // Verify navigation elements are visible
        await homePage.verifyNavigation();
    });

    test('should be responsive on mobile', async () => {
        // Set mobile viewport and reload
        await homePage.setMobileViewport();

        // Verify mobile-friendly elements are still visible
        await homePage.verifyMobileResponsive();
    });

    test('should handle search functionality', async () => {
        // Perform search using page object method
        await homePage.search('pasta');

        // Verify search results
        const hasResults = await homePage.verifySearchResults('pasta');
        expect(hasResults).toBeTruthy();
    });

    test('should navigate to recipe details', async () => {
        // Click on first recipe if available
        await homePage.clickRecipe(0);

        // Wait for navigation
        await homePage.page.waitForTimeout(1000);

        // Verify navigation occurred (URL change or new content)
        const currentUrl = homePage.page.url();
        expect(currentUrl).not.toBe('http://localhost:3000/');
    });
});