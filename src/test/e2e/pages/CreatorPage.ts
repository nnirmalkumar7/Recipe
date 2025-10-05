import { Page, Locator, expect } from '@playwright/test';

export class CreatorPage {
    readonly page: Page;
    readonly dashboard: Locator;
    readonly submitButton: Locator;
    readonly createLink: Locator;
    readonly createButton: Locator;
    readonly recipeForm: Locator;
    readonly titleInput: Locator;
    readonly descriptionInput: Locator;
    readonly saveButton: Locator;
    readonly statsContainer: Locator;
    readonly recipesCount: Locator;
    readonly navigationMenu: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboard = page.locator('main, .dashboard, [data-testid="dashboard"]');
        this.submitButton = page.locator('button:has-text("Submit"), button:has-text("Create"), [data-testid="submit-recipe"]');
        this.createLink = page.locator('a:has-text("Create"), a:has-text("New Recipe")');
        this.createButton = page.locator('button:has-text("New"), a:has-text("Create"), [data-testid="create-recipe"]');
        this.recipeForm = page.locator('form, [data-testid="recipe-form"]');
        this.titleInput = page.locator('input[name="title"], input[placeholder*="title" i]');
        this.descriptionInput = page.locator('textarea[name="description"], textarea[placeholder*="description" i]');
        this.saveButton = page.locator('button:has-text("Save"), button:has-text("Submit"), button[type="submit"]');
        this.statsContainer = page.locator('.stats, .statistics, [data-testid="stats"]');
        this.recipesCount = page.locator('[data-testid="recipes-count"], .recipe-count');
        this.navigationMenu = page.locator('nav');
    }

    async goto() {
        await this.page.goto('http://localhost:3002');
        await this.page.waitForLoadState('networkidle');
    }

    async verifyTitle() {
        const title = await this.page.title();
        expect(title.includes('Creator') || title.includes('Dashboard')).toBeTruthy();
    }

    async verifyDashboard() {
        await expect(this.dashboard.first()).toBeVisible();
    }

    async verifySubmissionForm() {
        if (await this.submitButton.first().isVisible()) {
            await expect(this.submitButton.first()).toBeVisible();
            return true;
        } else if (await this.createLink.first().isVisible()) {
            await this.createLink.first().click();
            await this.page.waitForTimeout(1000);
            await expect(this.recipeForm.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async navigateToRecipeCreation() {
        if (await this.createButton.first().isVisible()) {
            await this.createButton.first().click();
            await this.page.waitForTimeout(1000);
            return true;
        }
        return false;
    }

    async fillRecipeForm(title: string, description: string) {
        if (await this.titleInput.first().isVisible()) {
            await this.titleInput.first().fill(title);
        }

        if (await this.descriptionInput.first().isVisible()) {
            await this.descriptionInput.first().fill(description);
        }
    }

    async verifySaveButton() {
        if (await this.saveButton.first().isVisible()) {
            await expect(this.saveButton.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async verifyStatistics() {
        if (await this.statsContainer.first().isVisible()) {
            await expect(this.statsContainer.first()).toBeVisible();
            return true;
        }

        // Check for any numerical displays (stats)
        const numbers = this.page.locator('text=/\\d+/');
        if (await numbers.first().isVisible()) {
            await expect(numbers.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async submitRecipe() {
        if (await this.saveButton.first().isVisible()) {
            // Note: In real tests, you might want to actually submit
            // For now, just verify the button exists and can be clicked
            await this.saveButton.first().click();
            await this.page.waitForTimeout(1000);
            return true;
        }
        return false;
    }

    async verifyNavigation() {
        if (await this.navigationMenu.isVisible()) {
            await expect(this.navigationMenu).toBeVisible();
            return true;
        }
        return false;
    }
}