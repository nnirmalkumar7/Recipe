import { Page, Locator } from '@playwright/test';

export class AdminPage {
    readonly page: Page;
    readonly loginForm: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly dashboard: Locator;
    readonly pendingReviews: Locator;
    readonly approveButton: Locator;
    readonly rejectButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginForm = page.locator('form, [data-testid="login-form"]');
        this.usernameInput = page.locator('input[name="username"], input[name="email"], input[type="email"]');
        this.passwordInput = page.locator('input[name="password"], input[type="password"]');
        this.loginButton = page.locator('button:has-text("Login"), button[type="submit"]');
        this.dashboard = page.locator('main, .admin, [data-testid="admin-panel"]');
        this.pendingReviews = page.locator('.reviews, .pending-reviews, [data-testid="reviews"]');
        this.approveButton = page.locator('button:has-text("Approve"), [data-testid="approve-button"]');
        this.rejectButton = page.locator('button:has-text("Reject"), [data-testid="reject-button"]');
    }

    async goto() {
        await this.page.goto('http://localhost:3003');
        await this.page.waitForLoadState('networkidle');
    }

    async login(username: string, password: string) {
        if (await this.loginForm.isVisible()) {
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
            await this.page.waitForTimeout(2000);
        }
    }

    async approveFirstRecipe() {
        if (await this.approveButton.first().isVisible()) {
            await this.approveButton.first().click();
            await this.page.waitForTimeout(1000);
        }
    }

    async rejectFirstRecipe() {
        if (await this.rejectButton.first().isVisible()) {
            await this.rejectButton.first().click();
            await this.page.waitForTimeout(1000);
        }
    }

    async isDashboardVisible() {
        return await this.dashboard.isVisible();
    }
}