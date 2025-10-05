# Test Coverage Configuration

This document outlines the test coverage configuration for the Recipe Management System.

## Coverage Reporters

The project is configured with multiple coverage reporters:

- **text**: Console output showing coverage summary
- **html**: Interactive HTML report in `./src/test/coverage/index.html`
- **json**: Machine-readable JSON format
- **lcov**: LCOV format for CI/CD integration
- **json-summary**: Summary statistics in JSON format

## Coverage Thresholds

### Target Coverage (80%)

- Lines: 80%
- Functions: 80%
- Branches: 80%
- Statements: 80%

### Minimum Coverage (60%)

- Lines: 60%
- Functions: 60%
- Branches: 60%
- Statements: 60%

## Coverage Commands

### Basic Coverage

```bash
npm run test:coverage
```

### Coverage with UI

```bash
npm run test:coverage:ui
```

### Watch Mode with Coverage

```bash
npm run test:coverage:watch
```

### Detailed Coverage Report

```bash
npm run test:coverage:detailed
```

### HTML Coverage Report Only

```bash
npm run test:coverage:html
```

### Verbose Coverage Report

```bash
npm run test:coverage:report
```

## Coverage Include/Exclude

### Included Files

- `apps/*/src/**/*.{js,ts,jsx,tsx}` - Application source files
- `shared/**/*.{js,ts,jsx,tsx}` - Shared components and utilities
- `backend/**/*.{js,ts}` - Backend service files

### Excluded Files

- Test files (`**/*.test.*`, `**/*.spec.*`)
- Configuration files (`**/*.config.*`)
- Type definitions (`**/*.d.ts`)
- Build outputs (`dist/`, `build/`)
- Node modules
- Documentation files

## Coverage Reports Location

All coverage reports are generated in the `./src/test/coverage/` directory:

- `./src/test/coverage/index.html` - Interactive HTML report
- `./src/test/coverage/lcov.info` - LCOV format
- `./src/test/coverage/coverage-final.json` - Detailed JSON report
- `./src/test/coverage/coverage-summary.json` - Summary JSON report

## Viewing Coverage Reports

### HTML Report

Open `./src/test/coverage/index.html` in your browser for an interactive view of coverage with:

- File-by-file coverage breakdown
- Line-by-line coverage highlighting
- Branch coverage visualization
- Function coverage details

### Console Report

The text reporter provides a quick summary in the terminal showing:

- Overall coverage percentages
- Per-file coverage breakdown
- Coverage status (pass/fail based on thresholds)

## CI/CD Integration

The LCOV format (`src/test/coverage/lcov.info`) can be used with:

- SonarQube
- Codecov
- Coveralls
- GitHub Actions coverage reporting

## Coverage Best Practices

1. **Aim for 80% coverage** across all metrics
2. **Focus on critical paths** - ensure business logic is well covered
3. **Don't chase 100%** - some code (like error handling) may be hard to test
4. **Review coverage reports** regularly to identify untested code
5. **Use coverage to find dead code** - uncovered code might be unused

## Troubleshooting

### Low Coverage

- Check if files are properly included in coverage configuration
- Ensure tests are actually calling the code being tested
- Verify that test files are excluded from coverage calculation

### Missing Files in Report

- Check the `include` patterns in `vitest.config.ts`
- Ensure files have proper extensions (`.js`, `.ts`, `.jsx`, `.tsx`)
- Verify files are not in excluded directories

### Performance Issues

- Use `--reporter=text` for faster CI builds
- Consider excluding large vendor files
- Use coverage thresholds to fail fast on insufficient coverage
