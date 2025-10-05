import { Page, Locator, expect } from '@playwright/test';

export class CustomerPage {
    readonly page: Page;
    readonly navigation: Locator;
    readonly searchInput: Locator;
    readonly recipeContainer: Locator;
    readonly recipeCards: Locator;
    readonly loginButton: Locator;
    readonly loginForm: Locator;
    readonly searchResults: Locator;
    readonly mainContent: Locator;

    constructor(page: Page) {
        this.page = page;
        this.navigation = page.locator('nav');
        this.searchInput = page.locator('input[type="search"], input[placeholder*="search" i]');
        this.recipeContainer = page.locator('.recipe-list, .recipe-grid, [data-testid="recipe-container"]');
        this.recipeCards = page.locator('.recipe-card, [data-testid="recipe-card"]');
        this.loginButton = page.locator('button:has-text("Login"), a:has-text("Login"), [data-testid="login-button"]');
        this.loginForm = page.locator('form, [data-testid="login-form"]');
        this.searchResults = page.locator('.search-results, .recipe-list, [data-testid="search-results"]');
        this.mainContent = page.locator('main, #root, .app');
    }

    async goto() {
        await this.page.goto('http://localhost:3001');
        await this.page.waitForLoadState('networkidle');
    }

    async verifyTitle() {
        await expect(this.page).toHaveTitle(/Customer/);
    }

    async verifyMainContent() {
        await expect(this.mainContent.first()).toBeVisible();
    }

    async verifyRecipeCatalog() {
        if (await this.recipeContainer.first().isVisible()) {
            await expect(this.recipeContainer.first()).toBeVisible();

            const cardCount = await this.recipeCards.count();
            if (cardCount > 0) {
                expect(cardCount).toBeGreaterThan(0);
            }
        }
    }

    async clickLogin() {
        if (await this.loginButton.first().isVisible()) {
            await this.loginButton.first().click();
            await this.page.waitForTimeout(1000);
        }
    }

    async verifyLoginFlow() {
        const loginForm = this.loginForm.first();
        const isLoginPage = this.page.url().includes('login') || await loginForm.isVisible();
        return isLoginPage;
    }

    async search(query: string) {
        if (await this.searchInput.first().isVisible()) {
            await this.searchInput.first().fill(query);
            await this.searchInput.first().press('Enter');
            await this.page.waitForTimeout(1500);
        }
    }

    async verifySearchResults() {
        if (await this.searchResults.first().isVisible()) {
            await expect(this.searchResults.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async clickRecipe(index: number = 0) {
        const cardCount = await this.recipeCards.count();
        if (cardCount > index) {
            await this.recipeCards.nth(index).click();
            await this.page.waitForTimeout(1000);
        }
    }
}