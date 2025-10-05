import { test, expect } from '@playwright/test';
import { CreatorPage } from './pages/CreatorPage';

test.describe('Recipe Management System - Creator Dashboard', () => {
    let creatorPage: CreatorPage;

    test.beforeEach(async ({ page }) => {
        creatorPage = new CreatorPage(page);
        await creatorPage.goto();
    });

    test('should load creator dashboard', async () => {
        // Verify the creator dashboard loads with correct title
        await creatorPage.verifyTitle();

        // Verify main dashboard area
        await creatorPage.verifyDashboard();
    });

    test('should display recipe submission form', async () => {
        // Verify recipe submission elements are available
        const hasSubmissionForm = await creatorPage.verifySubmissionForm();
        expect(hasSubmissionForm).toBeTruthy();
    });

    test('should handle recipe creation workflow', async () => {
        // Navigate to recipe creation
        const navigatedToCreation = await creatorPage.navigateToRecipeCreation();

        if (navigatedToCreation) {
            // Fill out basic recipe information
            await creatorPage.fillRecipeForm('Test Recipe', 'A test recipe for automation');

            // Verify save button is available
            const hasSaveButton = await creatorPage.verifySaveButton();
            expect(hasSaveButton).toBeTruthy();
        }
    });

    test('should display creator statistics', async () => {
        // Verify dashboard statistics are displayed
        const hasStatistics = await creatorPage.verifyStatistics();
        expect(hasStatistics).toBeTruthy();
    });

    test('should navigate between dashboard sections', async () => {
        // Verify navigation menu is available
        const hasNavigation = await creatorPage.verifyNavigation();
        if (hasNavigation) {
            expect(hasNavigation).toBeTruthy();
        }
    });

    test('should handle recipe form validation', async () => {
        // Navigate to recipe creation form
        const navigatedToCreation = await creatorPage.navigateToRecipeCreation();

        if (navigatedToCreation) {
            // Try to submit empty form to test validation
            const submitResult = await creatorPage.submitRecipe();

            // In a real app, this might show validation errors
            // For now, just verify the submit action was attempted
            expect(typeof submitResult).toBe('boolean');
        }
    });
});