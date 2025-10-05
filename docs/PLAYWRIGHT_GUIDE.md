# Playwright E2E Testing Framework

## 🎯 Overview

Playwright provides end-to-end testing automation for your Recipe Management System across all modern browsers.

## 🚀 Quick Start

### Installation

```bash
npm install --save-dev @playwright/test
npx playwright install
```

### Run Tests

```bash
npm run test:e2e              # Run all E2E tests
npm run test:e2e:ui           # Run with Playwright UI
npm run test:e2e:headed       # Run in headed mode (visible browser)
npm run test:e2e:debug        # Debug mode with breakpoints
```

## 📁 Test Structure

```
src/test/e2e/
├── pages/                    # Page Object Models
│   ├── HomePage.ts          # Home page interactions
│   └── AdminPage.ts         # Admin panel interactions
├── global-setup.ts          # Global test setup
├── global-teardown.ts       # Global test cleanup
├── home.spec.ts             # Home page tests
├── customer-app.spec.ts     # Customer app tests
├── creator-dashboard.spec.ts # Creator dashboard tests
└── admin-panel.spec.ts      # Admin panel tests
```

## 🧪 Test Coverage

### Applications Tested:

1. **Home App** (localhost:3000)

   - Page loading and navigation
   - Search functionality
   - Responsive design
   - Basic user interactions

2. **Customer App** (localhost:3001)

   - Recipe catalog browsing
   - User authentication flow
   - Search and filtering
   - Recipe details

3. **Creator Dashboard** (localhost:3002)

   - Recipe submission workflow
   - Dashboard statistics
   - Form validations
   - Creator authentication

4. **Admin Panel** (localhost:3003)
   - Admin authentication
   - Recipe review workflow
   - Approval/rejection processes
   - Admin metrics

## 🌐 Browser Support

### Desktop Browsers:

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari (WebKit)

### Mobile Browsers:

- ✅ Mobile Chrome (Pixel 5)
- ✅ Mobile Safari (iPhone 12)

## 📊 Reports and Artifacts

### Generated Reports:

- **HTML Report**: `./src/test/coverage/playwright-report/index.html`
- **JSON Results**: `./src/test/coverage/playwright-results.json`
- **Test Artifacts**: `./src/test/coverage/playwright-artifacts/`

### Artifacts Include:

- Screenshots on failure
- Videos of failed tests
- Trace files for debugging
- Network logs

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`):

```typescript
{
  testDir: './src/test/e2e',
  fullyParallel: true,
  retries: 2, // On CI
  timeout: 30 * 1000,
  expect: { timeout: 10 * 1000 },

  webServer: {
    command: 'npm run dev:home',
    url: 'http://localhost:3000',
    reuseExistingServer: true
  }
}
```

### Key Features:

- **Parallel Execution**: Tests run in parallel for speed
- **Auto Retry**: Failed tests retry automatically on CI
- **Web Server**: Starts dev server before tests
- **Global Setup**: Database seeding, authentication
- **Multiple Reporters**: HTML, JSON, and console output

## 📝 Writing Tests

### Basic Test Structure:

```typescript
import { test, expect } from "@playwright/test";

test.describe("Feature Name", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should do something", async ({ page }) => {
    await expect(page.locator("h1")).toBeVisible();
  });
});
```

### Using Page Objects:

```typescript
import { HomePage } from "./pages/HomePage";

test("search functionality", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.search("pasta");

  expect(await homePage.isLoaded()).toBeTruthy();
});
```

## 🔍 Debugging Tests

### Debug Mode:

```bash
npm run test:e2e:debug        # Opens debug inspector
```

### Headed Mode:

```bash
npm run test:e2e:headed       # Shows browser during test
```

### Trace Viewer:

```bash
npx playwright show-trace trace.zip
```

### Screenshots:

- Automatically captured on test failure
- Saved to `./src/test/coverage/playwright-artifacts/`

## 📈 Best Practices

### 1. **Page Object Model**

- Encapsulate page interactions in classes
- Reuse common functionality
- Maintain cleaner test code

### 2. **Selectors**

- Use `data-testid` attributes for reliable selection
- Prefer semantic selectors over CSS classes
- Use role-based selectors when possible

### 3. **Waiting Strategies**

```typescript
// Wait for network to be idle
await page.waitForLoadState("networkidle");

// Wait for specific element
await page.waitForSelector('[data-testid="results"]');

// Wait for function to return true
await page.waitForFunction(() => window.dataLoaded);
```

### 4. **Test Data Management**

- Use global setup for test data creation
- Clean up test data in teardown
- Use environment variables for test credentials

## 🚀 CI/CD Integration

### GitHub Actions Example:

```yaml
- name: Install Playwright
  run: npm run test:e2e:install

- name: Run E2E Tests
  run: npm run test:e2e

- name: Upload Test Report
  uses: actions/upload-artifact@v3
  if: always()
  with:
    name: playwright-report
    path: src/test/coverage/playwright-report/
```

## 📋 Commands Reference

### Development:

```bash
npm run test:e2e              # Run all tests
npm run test:e2e:ui           # Interactive UI mode
npm run test:e2e:headed       # Show browser
npm run test:e2e:debug        # Debug mode
```

### Reports:

```bash
npm run test:e2e:report       # View test report
npx playwright show-report    # Alternative report viewer
```

### Browser Management:

```bash
npx playwright install        # Install browsers
npx playwright install chromium  # Install specific browser
```

### Codegen (Generate Tests):

```bash
npx playwright codegen http://localhost:3000
```

## 🔧 Troubleshooting

### Common Issues:

1. **Port Conflicts**

   - Ensure dev servers are running on correct ports
   - Check `webServer` config in playwright.config.ts

2. **Flaky Tests**

   - Add proper waits (`waitForLoadState`, `waitForSelector`)
   - Increase timeouts if needed
   - Use `test.retry()` for unreliable tests

3. **Browser Installation**
   - Run `npx playwright install` if browsers missing
   - Check system dependencies with `npx playwright install-deps`

## 🎉 Benefits

✅ **Cross-Browser Testing** - Test on Chrome, Firefox, Safari
✅ **Mobile Testing** - Responsive design validation
✅ **Visual Testing** - Screenshot comparison
✅ **API Testing** - Network request/response validation
✅ **Performance Testing** - Page load metrics
✅ **Accessibility Testing** - A11y compliance checks

Playwright provides comprehensive automation testing for your entire Recipe Management System microservices architecture!
