# React Testing Coverage Providers Guide

## Available Coverage Providers for React + Vitest

### 1. Istanbul Coverage Provider (Recommended for React)

**Installation:**

```bash
npm install --save-dev @vitest/coverage-istanbul
```

**Configuration:**

```typescript
// vitest.config.ts
coverage: {
    provider: 'istanbul',
    reporter: ['text', 'json', 'html', 'lcov', 'clover'],
    // ... other options
}
```

**Advantages:**

- ✅ Better React component coverage
- ✅ More accurate branch coverage for JSX
- ✅ Industry standard (used by Jest)
- ✅ Better support for complex JavaScript features
- ✅ More detailed reports for React hooks

### 2. V8 Coverage Provider

**Installation:**

```bash
npm install --save-dev @vitest/coverage-v8
```

**Configuration:**

```typescript
// vitest.config.ts
coverage: {
    provider: 'v8',
    reporter: ['text', 'json', 'html', 'lcov'],
    // ... other options
}
```

**Advantages:**

- ✅ Faster execution
- ✅ Native V8 engine support
- ✅ Lower memory usage

### 3. C8 Coverage Provider (Alternative to Istanbul)

**Installation:**

```bash
npm install --save-dev @vitest/coverage-c8
```

**Configuration:**

```typescript
// vitest.config.ts
coverage: {
    provider: 'c8',
    reporter: ['text', 'json', 'html', 'lcov'],
    // ... other options
}
```

## React-Specific Coverage Considerations

### For React Components:

```typescript
coverage: {
    provider: 'istanbul', // Best for React
    include: [
        'src/**/*.{js,jsx,ts,tsx}',
        '!src/**/*.test.{js,jsx,ts,tsx}',
        '!src/**/*.stories.{js,jsx,ts,tsx}'
    ],
    exclude: [
        'src/test-utils/**',
        'src/mocks/**',
        'src/**/*.d.ts'
    ],
    thresholds: {
        lines: 80,
        functions: 80,
        branches: 65, // Lower for JSX branches
        statements: 80
    }
}
```

### React Hook Coverage:

```typescript
coverage: {
    provider: 'istanbul',
    // Istanbul handles React hooks better
    reporter: ['text', 'html', 'lcov'],
    reportOnFailure: true,
    skipFull: false // Include all branches in hooks
}
```

## Complete Coverage Configuration Options

### Reporter Types:

- `'text'` - Console output
- `'html'` - Interactive HTML report
- `'json'` - Machine-readable JSON
- `'lcov'` - LCOV format (for CI/CD)
- `'json-summary'` - Summary statistics
- `'clover'` - Clover XML format
- `'cobertura'` - Cobertura XML format
- `'text-summary'` - Brief console summary
- `'teamcity'` - TeamCity format

### Advanced Options:

```typescript
coverage: {
    provider: 'istanbul',
    reporter: ['text', 'html', 'lcov', 'json-summary'],
    reportsDirectory: './coverage',

    // Thresholds
    thresholds: {
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80,
        // Per-file thresholds
        perFile: true
    },

    // Include/Exclude patterns
    include: ['src/**/*.{js,jsx,ts,tsx}'],
    exclude: [
        'src/**/*.test.{js,jsx,ts,tsx}',
        'src/**/*.stories.{js,jsx,ts,tsx}',
        'src/test-utils/**',
        'src/mocks/**'
    ],

    // Advanced options
    all: true, // Include all files
    skipFull: false, // Don't skip files with 100% coverage
    clean: true, // Clean coverage directory
    cleanOnRerun: true, // Clean on watch mode rerun
    reportOnFailure: true, // Generate report even if tests fail

    // Watermarks for color coding
    watermarks: {
        lines: [65, 80],
        functions: [65, 80],
        branches: [65, 80],
        statements: [65, 80]
    }
}
```

## React Testing Library Integration

For React components tested with React Testing Library:

```typescript
// test-setup.ts
import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
```

## Coverage Commands

```json
{
  "scripts": {
    "test:coverage": "vitest run --coverage",
    "test:coverage:ui": "vitest --ui --coverage",
    "test:coverage:watch": "vitest --coverage --watch",
    "test:coverage:threshold": "vitest run --coverage --reporter=text",
    "test:coverage:ci": "vitest run --coverage --reporter=lcov"
  }
}
```

## Best Practices for React Coverage

1. **Use Istanbul** for React projects - better JSX/hook coverage
2. **Set realistic thresholds** - branches often lower due to conditional rendering
3. **Exclude test utilities** and mock files
4. **Include component stories** in coverage if using Storybook
5. **Focus on business logic** over presentational components
6. **Use per-file thresholds** for critical components

## Troubleshooting React Coverage

### Common Issues:

- **Low branch coverage**: JSX conditional rendering creates many branches
- **Hook coverage**: Use Istanbul for better React hook analysis
- **Component mounting**: Ensure proper cleanup in tests
- **Async components**: Use proper async testing patterns

### Solutions:

```typescript
// For async components
test("async component", async () => {
  render(<AsyncComponent />);
  await waitFor(() => {
    expect(screen.getByText("loaded")).toBeInTheDocument();
  });
});

// For hooks
test("custom hook", () => {
  const { result } = renderHook(() => useCustomHook());
  expect(result.current.value).toBe(expected);
});
```

This configuration provides comprehensive coverage reporting optimized for React applications.
