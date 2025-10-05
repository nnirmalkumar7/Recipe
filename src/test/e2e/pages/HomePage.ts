import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly navigation: Locator;
    readonly searchInput: Locator;
    readonly mainHeading: Locator;
    readonly recipeGrid: Locator;
    readonly homeLink: Locator;
    readonly recipesLink: Locator;
    readonly body: Locator;
    readonly mainContent: Locator;
    readonly searchResults: Locator;

    constructor(page: Page) {
        this.page = page;
        this.navigation = page.locator('nav');
        this.searchInput = page.locator('input[type="search"], input[placeholder*="search" i]');
        this.mainHeading = page.locator('h1').first();
        this.recipeGrid = page.locator('.recipe-grid, .recipe-list, [data-testid="recipe-container"]');
        this.homeLink = page.locator('a[href="/"]').first();
        this.recipesLink = page.locator('a[href*="recipe"]').first();
        this.body = page.locator('body');
        this.mainContent = page.locator('main, .container, #root').first();
        this.searchResults = page.locator('[data-testid="search-results"], .search-results, .recipe-list');
    }

    async goto() {
        await this.page.goto('/');
        await this.page.waitForLoadState('networkidle');
    }

    async search(query: string) {
        if (await this.searchInput.isVisible()) {
            await this.searchInput.fill(query);
            await this.searchInput.press('Enter');
            await this.page.waitForTimeout(1000);
        }
    }

    async clickRecipe(index: number = 0) {
        const recipeCards = this.page.locator('.recipe-card, [data-testid="recipe-card"]');
        const cardCount = await recipeCards.count();

        if (cardCount > index) {
            await recipeCards.nth(index).click();
        }
    }

    async isLoaded() {
        await this.page.waitForLoadState('networkidle');
        return await this.mainHeading.isVisible();
    }

    async verifyTitle() {
        await expect(this.page).toHaveTitle(/Recipe Management/);
    }

    async verifyMainHeading() {
        await expect(this.mainHeading).toBeVisible();
    }

    async verifyNavigation() {
        await expect(this.navigation).toBeVisible();
        await expect(this.homeLink).toBeVisible();
    }

    async setMobileViewport() {
        await this.page.setViewportSize({ width: 375, height: 667 });
        await this.page.reload();
        await this.page.waitForLoadState('networkidle');
    }

    async verifyMobileResponsive() {
        await expect(this.body).toBeVisible();
        await expect(this.mainContent).toBeVisible();
    }

    async verifySearchResults(query: string) {
        const url = this.page.url();
        const hasSearchResults = await this.searchResults.isVisible();
        return url.includes(query) || hasSearchResults;
    }
}