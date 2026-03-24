# 🎭 Playwright Commands Guide

This is a demo project for Playwright end-to-end testing, showcasing various UI interactions and test scenarios.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:vinod8833/Playwright-Commands-Guide.git
   cd Playwrite_Demo1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/Dropdown.spec.ts
```

### Run tests in headed mode (visible browser)
```bash
npx playwright test --headed
```

### Run tests with specific browser
```bash
npx playwright test --browser=chromium
```

### Generate and view HTML report
```bash
npx playwright show-report
```

## Project Structure

```
├── tests/
│   ├── Assertions.spec.ts      # Assertion examples
│   ├── AutoSuggest.spec.ts     # Auto-suggest dropdown testing
│   ├── Built_in.spec.ts        # Built-in locator examples
│   ├── DatePickers.spec.ts     # Date picker interactions
│   ├── Dropdown.spec.ts        # Dropdown selection
│   ├── First_Demo.spec.ts      # Basic test examples
│   ├── Hard_Soft.spec.ts       # Hard vs soft assertions
│   ├── Hover.spec.ts           # Hover interactions
│   ├── Inputbox.spec.ts        # Input field testing
│   ├── Locators.spec.ts        # Locator strategies
│   ├── Recode_code.spec.ts     # Code generation examples
│   ├── RedioAndCheck.spec.ts   # Radio buttons and checkboxes
│   └── WebTable.spec.ts        # Table interactions and pagination
├── playwright.config.ts        # Playwright configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Test Scenarios Covered

- **Dropdowns**: Selecting options from dropdown menus
- **Auto-suggest**: Handling dynamic suggestions
- **Date Pickers**: Calendar date selection
- **Web Tables**: Table data extraction and pagination
- **Form Elements**: Inputs, checkboxes, radio buttons
- **Assertions**: Various assertion types
- **Locators**: Different locator strategies
- **Hover Actions**: Mouse hover interactions

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Playwright Test Runner](https://playwright.dev/docs/test-runner)