import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
    console.log('🚀 Starting Playwright Global Setup...');

    // Start browser for setup tasks
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        // Wait for the application to be available
        console.log('⏳ Waiting for application to be ready...');
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

        // Setup test data or authentication if needed
        console.log('✅ Application is ready for testing');

        // You can add any global setup tasks here:
        // - Create test users
        // - Setup test data
        // - Configure authentication tokens
        // - Database seeding

    } catch (error) {
        console.error('❌ Global setup failed:', error);
        throw error;
    } finally {
        await browser.close();
    }

    console.log('✅ Playwright Global Setup Complete');
}

export default globalSetup;