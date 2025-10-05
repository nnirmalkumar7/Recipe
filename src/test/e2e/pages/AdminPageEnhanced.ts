import { Page, Locator, expect } from '@playwright/test';

export class AdminPageEnhanced {
    readonly page: Page;
    readonly loginForm: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly dashboard: Locator;
    readonly pendingReviews: Locator;
    readonly approveButton: Locator;
    readonly rejectButton: Locator;
    readonly metricsContainer: Locator;
    readonly userCount: Locator;
    readonly recipeCount: Locator;
    readonly statsNumbers: Locator;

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
        this.metricsContainer = page.locator('.metrics, .dashboard-stats, [data-testid="metrics"]');
        this.userCount = page.locator('[data-testid="user-count"], .user-stats');
        this.recipeCount = page.locator('[data-testid="recipe-count"], .recipe-stats');
        this.statsNumbers = page.locator('text=/\\d+\\s*(users?|recipes?|pending)/i');
    }

    async goto() {
        await this.page.goto('http://localhost:3003');
        await this.page.waitForLoadState('networkidle');
    }

    async verifyTitle() {
        const title = await this.page.title();
        expect(title.includes('Admin') || title.includes('Management')).toBeTruthy();
    }

    async verifyDashboard() {
        await expect(this.dashboard.first()).toBeVisible();
    }

    async verifyLoginForm() {
        if (await this.loginForm.first().isVisible()) {
            await expect(this.loginForm.first()).toBeVisible();
            await expect(this.usernameInput.first()).toBeVisible();
            await expect(this.passwordInput.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async fillLoginForm(username: string, password: string) {
        if (await this.usernameInput.first().isVisible() && await this.passwordInput.first().isVisible()) {
            await this.usernameInput.first().fill(username);
            await this.passwordInput.first().fill(password);
            return true;
        }
        return false;
    }

    async verifyLoginButton() {
        if (await this.loginButton.first().isVisible()) {
            await expect(this.loginButton.first()).toBeVisible();
            return true;
        }
        return false;
    }

    async verifyReviewInterface() {
        if (await this.pendingReviews.first().isVisible()) {
            await expect(this.pendingReviews.first()).toBeVisible();
            return true;
        }

        // Look for approval/rejection buttons
        if (await this.approveButton.first().isVisible()) {
            await expect(this.approveButton.first()).toBeVisible();
            return true;
        }

        return false;
    }

    async verifyMetrics() {
        if (await this.metricsContainer.first().isVisible()) {
            await expect(this.metricsContainer.first()).toBeVisible();
            return true;
        }

        // Check for any statistical displays
        if (await this.statsNumbers.first().isVisible()) {
            await expect(this.statsNumbers.first()).toBeVisible();
            return true;
        }

        return false;
    }

    async approveFirstRecipe() {
        if (await this.approveButton.first().isVisible()) {
            await this.approveButton.first().click();
            await this.page.waitForTimeout(1000);
            return true;
        }
        return false;
    }

    async rejectFirstRecipe() {
        if (await this.rejectButton.first().isVisible()) {
            await this.rejectButton.first().click();
            await this.page.waitForTimeout(1000);
            return true;
        }
        return false;
    }
}