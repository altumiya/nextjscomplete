
// NEXT.JS PRODUCTION - COMPLETE NOTES TESTING, BUILDS, DEBUGGING AND DEPLOYMENT

// 1. WHAT IS PRODUCTION?

// Development means building and testing an application locally.
// Production means making the application available to real users over the internet.

// Development:
// npm run dev

// Production:
// npm run build
// npm run start

// Production applications should be:
// 1. Tested.
// 2. Optimized.
// 3. Secure.
// 4. Monitored.
// 5. Scalable.
// 6. Reliable.

// Main production workflow:

// Write Code
//     |
//     v
// Unit Testing
//     |
//     v
// Component Testing
//     |
//     v
// Integration Testing
//     |
//     v
// End-to-End Testing
//     |
//     v
// Production Build
//     |
//     v
// Deployment
//     |
//     v
// Monitoring
//     |
//     v
// Maintenance

// 2. TYPES OF TESTING

// Testing means checking whether application code behaves as expected.

// Important testing types:

// 1. Unit Testing.
// 2. Component Testing.
// 3. Integration Testing.
// 4. End-to-End Testing.
// 5. Regression Testing.
// 6. Smoke Testing.
// 7. Performance Testing.
// 8. Accessibility Testing.
// 9. Visual Regression Testing.

// A. UNIT TESTING

// Unit testing checks individual functions or small pieces of code.

// Example:

// function add(a, b) {
//     return a + b;
// }

// Test:

// add(2, 3);

// Expected result:
// 5

// It checks whether a function produces
// the expected output.

// Common tools:
// Vitest.
// Jest.

// B. COMPONENT TESTING

// Component testing checks individual UI components.

// Example:

// A button should:
// 1. Render correctly.
// 2. Display the correct text.
// 3. Respond to clicks.
// 4. Trigger the correct action.

// Common tools:
// React Testing Library.
// Vitest.
// Jest.
// Cypress Component Testing.

// C. INTEGRATION TESTING

// Integration testing checks whether multiple parts of the application work together.

// Examples:

// API + Database.

// Server Action + Database.

// Authentication + Session.

// Product Service + Database.

// It checks whether different modules
// communicate correctly.

// D. END-TO-END TESTING

// E2E means End-to-End.

// It tests complete user workflows.

// Example:

// 1. Open website.
// 2. Register an account.
// 3. Login.
// 4. Open dashboard.
// 5. Create a product.
// 6. Verify product appears.

// It tests the application from the user's perspective.

// Tools:
// Playwright.
// Cypress.

// E. REGRESSION TESTING

// Regression testing checks whether new code changes have broken existing features.

// Example:

// Before updating the application:
// Login works.

// After updating:
// Login unexpectedly fails.

// Regression testing helps detect such problems.

// F. SMOKE TESTING

// Smoke testing performs basic checks after a new deployment.

// Example:

// Homepage opens.
// Login page opens.
// API responds.
// Database connection works.
// Main dashboard loads.

// It checks whether the application is basically operational.

// G. PERFORMANCE TESTING

// Checks application speed and responsiveness.

// Common tools:
// Lighthouse.
// k6.
// Artillery.
// WebPageTest.

// Useful for:
// Load testing.
// Stress testing.
// Response-time testing.
// Performance benchmarking.

// H. ACCESSIBILITY TESTING

// Checks whether the application is usable by people with different abilities.

// Common checks:

// Keyboard navigation.
// Screen reader compatibility.
// Image alt text.
// Form labels.
// Colour contrast.
// Accessible buttons.

// Tools:
// axe-core.
// Playwright.
// Lighthouse.

// I. VISUAL REGRESSION TESTING

// Checks whether the UI has unexpectedly changed.

// Example:

// Previous screenshot:
// Correct dashboard design.

// New screenshot:
// Button moved unexpectedly.

// Tools:
// Playwright screenshots.
// Cypress screenshots.
// Visual testing services.

// IMPORTANT:

// Unit tests check functions.
// Component tests check UI components.
// Integration tests check connected modules.
// E2E tests check complete user workflows.

// 3. UNIT AND COMPONENT TESTING - VITEST

// Vitest is a JavaScript testing framework.

// It is commonly used with React Testing Library.

// Benefits:

// 1. Fast execution.
// 2. Supports modern JavaScript.
// 3. Works with Vite configuration.
// 4. Supports mocking.
// 5. Supports coverage reports.
// 6. Supports watch mode.

// INSTALLATION:

// npm install -D vitest @vitejs/plugin-react jsdom
// npm install -D @testing-library/react
// npm install -D @testing-library/dom
// npm install -D @testing-library/jest-dom

// IMPORTANT:

// Check the Node.js version required by your selected Vitest, jsdom and related package versions.

// A. VITEST CONFIGURATION

// Create:

// vitest.config.js

// import { defineConfig } from "vitest/config";

// import react from "@vitejs/plugin-react";

// export default defineConfig({
//
//     plugins: [react()],
//
//     test: {
//
//         environment: "jsdom",
//
//         setupFiles: ["./vitest.setup.js"],
//
//         clearMocks: true
//
//     }
//
// });

// jsdom simulates a browser-like environment for testing React components.

// B. TEST SETUP

// Create:

// vitest.setup.js

// import "@testing-library/jest-dom";

// This adds helpful DOM matchers.

// Examples:

// toBeInTheDocument()
// toBeVisible()
// toBeDisabled()
// toHaveTextContent()

// C. ADD TEST SCRIPT

// package.json

// "scripts": {
//
//     "dev": "next dev",
//
//     "build": "next build",
//
//     "start": "next start",
//
//     "test": "vitest",
//
//     "test:run": "vitest run",
//
//     "test:coverage": "vitest run --coverage"
//
// }

// npm run test
// Starts testing in watch mode.

// npm run test:run
// Runs tests once.

// npm run test:coverage
// Runs tests with coverage when the coverage provider is installed.

// D. FIRST UNIT TEST

// Create:

// lib/math.js

// export function add(a, b) {
//     return a + b;
// }

// Create:

// lib/math.test.js

// import { describe, it, expect } from "vitest";

// import { add } from "./math";

// describe("Add Function", () => {
//
//     it("should add two numbers", () => {
//
//         expect(add(2, 3)).toBe(5);
//
//     });
//
// });

// Explanation:

// describe():
// Groups related tests.

// it():
// Defines an individual test.

// expect():
// Checks the expected result.

// toBe():
// Checks strict equality.

// E. COMPONENT TESTING

// Example component:

// components/Counter.js

// "use client";

// import { useState } from "react";

// export default function Counter() {
//
//     const [count, setCount] = useState(0);
//
//     return (
//
//         <div>
//
//             <h1>Count: {count}</h1>
//
//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//
//         </div>
//
//     );
//
// }

// COMPONENT TEST:

// components/Counter.test.js

// import { render, screen, fireEvent } from "@testing-library/react";

// import { describe, it, expect } from "vitest";

// import Counter from "./Counter";

// describe("Counter Component", () => {
//
//     it("should display initial count", () => {
//
//         render(<Counter />);
//
//
//         expect(
//             screen.getByText("Count: 0")
//         ).toBeInTheDocument();
//
//     });
//
//
//     it("should increase count after clicking", () => {
//
//         render(<Counter />);
//
//
//         fireEvent.click(
//             screen.getByRole("button", {
//                 name: "Increase"
//             })
//         );
//
//
//         expect(
//             screen.getByText("Count: 1")
//         ).toBeInTheDocument();
//
//     });
//
// });

// Explanation:

// render():
// Renders the component for testing.

// screen:
// Finds elements in the rendered UI.

// fireEvent:
// Simulates an event.

// getByRole():
// Finds an element using its accessible role.

// expect():
// Verifies the result.

// IMPORTANT:

// React Testing Library encourages testing the UI as users interact with it.

// For more realistic interactions, learn the user-event library.


// 4. JEST TESTING

// Jest is another popular JavaScript testing framework.

// Commonly used with:
// React.
// Next.js.
// React Testing Library.

// Install:

// npm install -D jest
// npm install -D jest-environment-jsdom
// npm install -D @testing-library/react
// npm install -D @testing-library/jest-dom

// A. JEST CONFIGURATION

// Create:

// jest.config.js

// const nextJest = require("next/jest");

// const createJestConfig = nextJest({
//
//     dir: "./"
//
// });

// const customJestConfig = {
//
//     setupFilesAfterEnv: [
//         "<rootDir>/jest.setup.js"
//     ],
//
//     testEnvironment: "jsdom",
//
//     moduleNameMapper: {
//
//         "^@/(.*)$": "<rootDir>/$1"
//
//     }
//
// };

// module.exports = createJestConfig(customJestConfig);

// B. JEST SETUP

// jest.setup.js

// import "@testing-library/jest-dom";

// C. BASIC JEST TEST

// function multiply(a, b) {
//
//     return a * b;
//
// }

// test("multiply two numbers", () => {
//
//     expect(multiply(2, 4)).toBe(8);
//
// });

// JEST VS VITEST

// Jest:
// Established testing framework.
// Large ecosystem.
// Common in existing React projects.

// Vitest:
// Modern testing framework.
// Vite-based.
// Fast development workflow.
// Similar Jest-style APIs.

// Both support:
// Unit testing.
// Mocking.
// Assertions.
// Component testing with React Testing Library.

// IMPORTANT NEXT.JS LIMITATION:

// Current Next.js testing guidance notes that async Server Components are not directly supported
// by Vitest or Jest.

// Synchronous components can still be unit tested.

// For async Server Components, prefer End-to-End testing.

// You can also test their underlying data and business functions separately.

// For a new project:
// Vitest is a good choice.

// For an existing Jest project:
// You do not necessarily need to migrate.

// 5. END-TO-END TESTING - PLAYWRIGHT

// Playwright is an E2E testing framework.

// It automates browser interactions.

// It supports:
// Chromium.
// Firefox.
// WebKit.

// Benefits:

// 1. Tests real user workflows.
// 2. Supports multiple browsers.
// 3. Supports screenshots.
// 4. Supports network interception.
// 5. Supports mobile device emulation.
// 6. Supports parallel execution.
// 7. Supports CI/CD.

// INSTALLATION:

// npm init playwright@latest

// Or:

// npm install -D @playwright/test

// Install browsers:

// npx playwright install

// A. PLAYWRIGHT CONFIGURATION

// Create:

// playwright.config.js

// import { defineConfig } from "@playwright/test";

// export default defineConfig({
//
//     testDir: "./tests",
//
//     use: {
//
//         baseURL: "http://localhost:3000",
//
//         trace: "on-first-retry"
//
//     },
//
//     webServer: {
//
//         command: "npm run start",
//
//         url: "http://localhost:3000",
//
//         reuseExistingServer: !process.env.CI
//
//     }
//
// });

// IMPORTANT:

// npm run start expects a successful production build.

// Run npm run build before executing these tests.

// B. FIRST PLAYWRIGHT TEST

// Create:

// tests/home.spec.js

// import { test, expect } from "@playwright/test";

// test("homepage should open", async ({ page }) => {
//
//     await page.goto("/");
//
//     await expect(
//         page.getByRole("heading", {
//             name: "Welcome"
//         })
//     ).toBeVisible();
//
// });

// Explanation:

// test():
// Defines a test.

// page:
// Represents the browser page.

// page.goto():
// Opens a URL.

// getByRole():
// Finds an accessible element.

// toBeVisible():
// Checks whether the element is visible.

// C. LOGIN TEST

// test("user should login", async ({ page }) => {
//
//     await page.goto("/login");
//
//     await page.getByLabel("Email").fill(
//         "test@example.com"
//     );
//
//     await page.getByLabel("Password").fill(
//         "test-password"
//     );
//
//     await page.getByRole("button", {
//         name: "Login"
//     }).click();
//
//     await expect(page).toHaveURL(/dashboard/);
//
// });

// This tests a complete login workflow.

// Use a dedicated test account and test database.

// Never use production user credentials.

// D. IMPORTANT PLAYWRIGHT COMMANDS

// npx playwright test
// Runs all E2E tests.

// npx playwright test --ui
// Opens interactive test UI.

// npx playwright test --headed
// Shows browser while testing.

// npx playwright show-report
// Opens test report.

// npx playwright test --debug
// Runs tests in debugging mode.

// npx playwright install
// Installs supported browsers.

// E. PLAYWRIGHT TRACE

// Trace records detailed test execution information.

// It can contain:
// Screenshots.
// Network requests.
// DOM snapshots.
// Console logs.
// Actions.

// Useful for debugging failed tests.

// Use trace:
// on-first-retry.

// This collects a trace when a test fails and is retried.

// BEST PRACTICE:

// Run E2E tests against a production build whenever possible.

// This provides a more realistic environment.


// 6. END-TO-END TESTING - CYPRESS

// Cypress is another browser testing framework.

// Supports:
// End-to-End testing.
// Component testing.

// Benefits:

// 1. Interactive test runner.
// 2. Automatic waiting.
// 3. Screenshots.
// 4. Video recording in supported configurations.
// 5. Network request interception.
// 6. Browser-based debugging.

// INSTALL:

// npm install -D cypress

// OPEN CYPRESS:

// npx cypress open

// RUN TESTS:

// npx cypress run

// FIRST CYPRESS TEST

// Example:

// describe("Homepage", () => {
//
//     it("should display welcome heading", () => {
//
//         cy.visit("http://localhost:3000");
//
//         cy.contains("Welcome").should("be.visible");
//
//     });
//
// });

// Explanation:

// describe():
// Groups tests.

// it():
// Defines a test.

// cy.visit():
// Opens a page.

// cy.contains():
// Finds text.

// should():
// Checks expected behaviour.

// PLAYWRIGHT VS CYPRESS

// PLAYWRIGHT:

// Supports Chromium, Firefox and WebKit.
// Strong cross-browser automation.
// Supports parallel execution.
// Provides powerful network and browser controls.

// CYPRESS:

// Strong interactive debugging experience.
// Supports E2E and component testing.
// Uses a different browser automation architecture.

// Both are good tools.

// Recommendation:

// Choose Playwright for a new Next.js project when you want broad cross-browser E2E testing.

// Choose Cypress when your team already uses it or prefers its testing workflow.


// 7. TESTING BEST PRACTICES

// 1. Test important business logic.

// 2. Test authentication.

// 3. Test authorization.

// 4. Test form validation.

// 5. Test API responses.

// 6. Test database operations.

// 7. Test loading states.

// 8. Test error states.

// 9. Test navigation.

// 10. Test mobile layouts.

// 11. Test accessibility.

// 12. Test payment and booking workflows.

// MOCKING

// Mocking means replacing a real dependency with a controlled fake version during testing.

// Example:

// Instead of calling a real payment gateway, use a mocked payment response.

// Benefits:

// Faster tests.
// Predictable results.
// No real payments.
// Less dependency on external services.

// Commonly mock:

// External APIs.
// Email services.
// Payment providers.
// Time-dependent functions.
// Random values.

// IMPORTANT:

// Do not mock everything.

// At least some integration and E2E tests should verify real connections between application parts.

// TEST DATABASE

// Use a separate test database.

// Example:

// Development:
// myapp_dev

// Testing:
// myapp_test

// Production:
// myapp_production

// Never allow test suites to accidentally delete or modify production records.

// Test data should be isolated and predictable.

// TEST COVERAGE

// Coverage tells us how much code is executed during tests.

// Common coverage metrics:

// Statement Coverage.
// Branch Coverage.
// Function Coverage.
// Line Coverage.

// IMPORTANT:

// High coverage does not automatically mean that the application is properly tested.

// Test important behaviour, not just percentages.


// 8. PRODUCTION BUILD - NEXT BUILD

// Production build prepares the Next.js application for deployment.

// Command:

// npm run build

// Or:

// npx next build

// It performs tasks such as:

// 1. Compiling application code.
// 2. Optimizing JavaScript.
// 3. Generating production output.
// 4. Prerendering eligible routes.
// 5. Processing CSS.
// 6. Preparing route handlers.
// 7. Preparing server and client bundles.
// 8. Detecting build-time problems.

// Build output is primarily stored in:

// .next/

// IMPORTANT:

// Do not manually edit files inside .next.

// Next.js generates this directory.

// DEVELOPMENT VS PRODUCTION

// DEVELOPMENT:

// npm run dev

// Features:
// Faster development workflow.
// Detailed error messages.
// Development debugging.
// Hot reloading.

// PRODUCTION BUILD:

// npm run build

// Creates optimized production artifacts.

// PRODUCTION SERVER:

// npm run start

// Serves the production build.

// IMPORTANT:

// Do not use npm run dev as your production server.