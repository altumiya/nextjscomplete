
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

// 9. PACKAGE.JSON PRODUCTION SCRIPTS

// Example:

// package.json

// "scripts": {
//
//     "dev": "next dev",
//
//     "build": "next build",
//
//     "start": "next start",
//
//     "lint": "eslint .",
//
//     "test": "vitest",
//
//     "test:run": "vitest run",
//
//     "test:e2e": "playwright test"
//
// }

// Common commands:

// npm run dev
// Development server.

// npm run lint
// Checks code quality.

// npm run test:run
// Runs unit tests.

// npm run build
// Creates production build.

// npm run start
// Starts production server.

// npm run test:e2e
// Runs browser tests.

// IMPORTANT:

// In Next.js 16, next lint has been removed.

// Use ESLint directly through your package scripts or the configured linting tool.


// 10. STATIC GENERATION - GENERATESTATICPARAMS

// generateStaticParams() provides dynamic route values that Next.js can prerender.

// Example:

// app/blog/[slug]/page.js

// export async function generateStaticParams() {
//
//     const posts = await getPosts();
//
//     return posts.map(post => ({
//
//         slug: post.slug
//
//     }));
//
// }

// export default async function BlogPage({ params }) {
//
//     const { slug } = await params;
//
//     const post = await getPost(slug);
//
//     return <h1>{post.title}</h1>;
//
// }

// Suppose posts contain:

// [
//     { slug: "react" },
//     { slug: "nextjs" },
//     { slug: "nodejs" }
// ]

// Next.js can prerender:

// /blog/react
// /blog/nextjs
// /blog/nodejs

// During the production build.

// WHAT IS STATIC GENERATION?

// Static generation means generating page output before a user requests the page.

// The generated output can be reused.

// Useful for:

// Blog pages.
// Documentation.
// Product pages.
// Marketing pages.
// Public content.

// Benefits:

// Faster page delivery.
// Reduced repeated server rendering.
// Better scalability.

// DYNAMIC PARAMETER BEHAVIOUR

// By default, additional dynamic parameters may be rendered on demand.

// Example:

// export const dynamicParams = true;

// Unknown dynamic parameters can be handled
// through on-demand rendering, subject to the
// route's rendering and caching configuration.

// If:

// export const dynamicParams = false;

// Only paths returned by generateStaticParams() are allowed.

// Other paths return 404.

// STATIC GENERATION VS REVALIDATION

// Static generation:
// Produces output during build.

// Revalidation:
// Allows generated or cached information to be updated later.

// Example:

// export const revalidate = 3600;

// This belongs to the traditional route segment revalidation configuration.

// IMPORTANT:

// In Cache Components projects,
// use the current Cache Components approach,
// including "use cache", cacheLife() and cacheTag(),
// where appropriate.

// With Cache Components enabled,
// generateStaticParams() must return at least one parameter value for dynamic routes.

// See the current generateStaticParams documentation for the exact behaviour of your configuration.


// 11. BUILD-TIME VS RUNTIME

// Understanding this difference is essential for debugging production problems.

// A. BUILD-TIME

// Build-time operations happen during:

// npm run build

// Examples:

// 1. Compilation.
// 2. Static page generation.
// 3. generateStaticParams().
// 4. Static metadata generation.
// 5. Eligible data fetching.
// 6. Code validation and optimization.

// BUILD-TIME ERROR EXAMPLES:

// Missing required environment variable.
// Invalid component import.
// Incorrect export.
// Syntax error.
// Failed prerendering.
// Invalid static route configuration.
// Data unavailable during prerendering.

// B. RUNTIME

// Runtime means when the deployed application is actively serving requests.

// Examples:

// User login.
// Form submission.
// Database query.
// API request.
// Dynamic page rendering.
// Server Action.
// Route Handler.

// RUNTIME ERROR EXAMPLES:

// Database connection failure.
// Expired session.
// Failed external API.
// Invalid user request.
// Missing runtime configuration.
// Unexpected application exception.

// IMPORTANT DIFFERENCE

// BUILD-TIME:

// npm run build

// Checks whether the project can be compiled and its eligible static output can be generated.

// RUNTIME:

// npm run start

// Checks whether the built application can actually operate.

// A successful build does NOT guarantee that every runtime operation will work.

// ALWAYS test both.


// 12. DEBUGGING BUILD-TIME ERRORS

// Common build-time problems:

// 1. Module not found.
// 2. Incorrect import path.
// 3. Invalid server/client component usage.
// 4. Missing environment variables.
// 5. Static generation failure.
// 6. Invalid metadata.
// 7. Invalid configuration.
// 8. Unsupported browser APIs in server code.
// 9. Incorrect route exports.
// 10. Dependency compatibility problems.

// DEBUGGING STEPS

// STEP 1:

// npm run build

// STEP 2:

// Read the complete terminal error.

// STEP 3:

// Identify the failing file.

// STEP 4:

// Check imports and exports.

// STEP 5:

// Check Server and Client Component boundaries.

// STEP 6:

// Verify environment variables.

// STEP 7:

// Verify static data fetching.

// STEP 8:

// Run the build again.

// IMPORTANT:

// Avoid immediately deleting node_modules or changing random packages.

// First identify the actual problem.


// 13. DEBUGGING RUNTIME ERRORS

// Runtime errors occur while the application is running.

// Example:

// Database connection fails.

// API returns 500.

// Login fails.

// Server Action throws an exception.

// Common debugging tools:

// Browser DevTools.
// Terminal logs.
// Network tab.
// Server logs.
// Error monitoring.
// Database logs.

// BROWSER DEVTOOLS

// Console:
// JavaScript errors.

// Network:
// API requests and responses.

// Application:
// Cookies and browser storage.

// Performance:
// Loading and execution performance.

// Sources:
// Debugging JavaScript.

// SERVER LOGGING

// Example:

// try {
//
//     const products = await getProducts();
//
//     console.info("Products loaded");
//
// } catch (error) {
//
//     console.error("Product fetching failed", error);
//
//     throw error;
//
// }

// IMPORTANT:

// Avoid exposing internal errors to normal users.

// Log useful diagnostic information without logging secrets or personal data.

// CUSTOM ERROR PAGES

// app/error.js

// "use client";

// export default function Error({ error, reset }) {
//
//     return (
//
//         <div>
//
//             <h1>Something went wrong</h1>
//
//             <button onClick={() => reset()}>
//                 Try Again
//             </button>
//
//         </div>
//
//     );
//
// }

// This handles runtime errors within the relevant route segment.

// IMPORTANT:

// Error boundaries do not fix the underlying problem.

// They provide a controlled user experience while the error is handled.


// 14. DEPLOYMENT TO VERCEL

// Vercel provides managed hosting for Next.js applications.

// Benefits:

// 1. Next.js framework integration.
// 2. Git-based deployments.
// 3. Preview deployments.
// 4. Production deployments.
// 5. Environment variable management.
// 6. CDN and caching infrastructure.
// 7. Deployment logs.
// 8. Analytics and monitoring integrations.

// A. PREPARE YOUR PROJECT

// npm run build

// Fix all build errors before deployment.

// Push the project to GitHub.

// B. DEPLOY THROUGH VERCEL DASHBOARD

// 1. Open Vercel.
// 2. Sign in.
// 3. Import your GitHub repository.
// 4. Select your Next.js project.
// 5. Configure environment variables.
// 6. Deploy.

// Vercel detects Next.js automatically in a normal Next.js project.

// C. DEPLOY USING VERCEL CLI

// Install:

// npm install -g vercel

// Login:

// vercel login

// Link or deploy the existing project:

// vercel

// Production deployment:

// vercel --prod

// Pull development environment variables:

// vercel env pull

// IMPORTANT:

// Review the CLI prompts and the target environment before deploying.

// D. VERCEL ENVIRONMENTS

// Vercel provides three main environments:

// 1. Development.
// 2. Preview.
// 3. Production.

// DEVELOPMENT:

// Local development.

// PREVIEW:

// Used for testing changes before production.

// Each deployment can have its own preview URL.

// PRODUCTION:

// Live application used by real users.

// E. ENVIRONMENT VARIABLES

// Configure production variables in Vercel.

// Example:

// DATABASE_URL
// JWT_SECRET
// SMTP_PASSWORD
// PAYMENT_SECRET_KEY

// Use separate credentials for:
// Development.
// Preview.
// Production.

// Never expose private secrets through
// NEXT_PUBLIC_ variables.

// F. PREVIEW DEPLOYMENT

// Example Git workflow:

// main branch:
// Production.

// feature-login branch:
// Preview.

// feature-dashboard branch:
// Preview.

// Developer pushes a branch.

// Vercel creates a preview deployment.

// Team tests the preview.

// After approval:
// Merge changes into production branch.

// Production deployment is created.

// IMPORTANT:

// Preview environments are useful for QA, stakeholder feedback and testing before release.


// 15. SELF-HOSTING WITH NODE.JS

// Next.js can be hosted on your own Node.js server.

// Examples:

// VPS.
// Cloud server.
// Dedicated server.
// Supported managed Node.js hosting.

// A. PACKAGE SCRIPTS

// package.json

// "scripts": {
//
//     "dev": "next dev",
//
//     "build": "next build",
//
//     "start": "next start"
//
// }

// B. BUILD

// npm install

// npm run build

// C. START PRODUCTION SERVER

// npm run start

// Default address:

// http://localhost:3000

// Or configure:

// PORT=4000 npm run start

// IMPORTANT:

// A production Next.js application needs the required runtime files and dependencies.

// Do not upload only the app/ folder.

// D. NODE.JS HOSTING REQUIREMENTS

// Node.js runtime.
// Correct environment variables.
// Required application files.
// Database connectivity.
// Network configuration.
// Persistent or remote asset storage.
// Monitoring.
// Process management.

// Common process managers:

// PM2.
// systemd.
// Container orchestration.

// E. REVERSE PROXY

// A reverse proxy sits in front of the application.

// Example:

// User
//   |
//   v
// Nginx
//   |
//   v
// Next.js Server
//   |
//   v
// Database

// Nginx can handle:

// HTTPS termination.
// Request forwarding.
// Static asset delivery.
// Compression.
// Routing.
// Connection management.

// IMPORTANT:

// Configure proxy headers correctly.

// Trust forwarded headers only from trusted reverse proxies.

// F. MULTI-INSTANCE DEPLOYMENT

// Example:

// Load Balancer
//      |
//      |---------- Next.js Server 1
//      |
//      |---------- Next.js Server 2
//      |
//      |---------- Next.js Server 3

// Multiple instances improve scalability.

// But shared state must be considered.

// Important concerns:

// Shared cache.
// Session storage.
// Consistent environment variables.
// Consistent encryption configuration.
// Shared uploaded files.
// Deployment consistency.

// IMPORTANT:

// Do not assume in-memory sessions or caches are automatically shared across instances.

// Use appropriate shared storage and cache solutions.

// Check Next.js self-hosting documentation for cache handlers and deployment coordination.


// 16. SELF-HOSTING WITH DOCKER

// Docker packages an application with its required dependencies.

// A Docker image contains:
// Application code.
// Runtime dependencies.
// Required files.
// Startup configuration.

// A container runs the image.

// Benefits:

// 1. Consistent environments.
// 2. Easier deployment.
// 3. Application isolation.
// 4. Portability.
// 5. Easier scaling.

// A. ENABLE STANDALONE OUTPUT

// next.config.ts

// const nextConfig = {
//
//     output: "standalone"
//
// };

// export default nextConfig;

// Standalone output creates a smaller production server package.

// Build:

// npm run build

// Generated directory:

// .next/standalone/

// IMPORTANT:

// The standalone directory does not automatically include every public and static asset.

// Those files must be copied into the deployment image.

// B. DOCKERFILE EXAMPLE

// Create:

// Dockerfile

// Example production Dockerfile:

// FROM node:22-alpine AS base
//
// WORKDIR /app
//
// FROM base AS deps
//
// COPY package.json package-lock.json ./
//
// RUN npm ci
//
// FROM base AS builder
//
// COPY --from=deps /app/node_modules ./node_modules
//
// COPY . .
//
// ENV NEXT_TELEMETRY_DISABLED=1
//
// RUN npm run build
//
// FROM base AS runner
//
// ENV NODE_ENV=production
//
// ENV NEXT_TELEMETRY_DISABLED=1
//
// RUN addgroup --system --gid 1001 nodejs
//
// RUN adduser --system --uid 1001 nextjs
//
// COPY --from=builder /app/public ./public
//
// COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
//
// COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
//
// USER nextjs
//
// EXPOSE 3000
//
// ENV PORT=3000
//
// ENV HOSTNAME="0.0.0.0"
//
// CMD ["node", "server.js"]

// IMPORTANT:

// This assumes:
// - package-lock.json exists.
// - A public directory exists.
// - Next.js standalone output is enabled.
// - Node image version is compatible with your dependencies.

// Review the Dockerfile when your project requires additional runtime files or native packages.

// C. BUILD DOCKER IMAGE

// docker build -t my-next-app .

// This creates a Docker image.

// D. RUN CONTAINER

// docker run -p 3000:3000 my-next-app

// Application becomes available at:

// http://localhost:3000

// E. DOCKER COMMANDS

// docker images
// Lists images.

// docker ps
// Lists running containers.

// docker ps -a
// Lists all containers.

// docker logs CONTAINER_ID
// Displays logs.

// docker stop CONTAINER_ID
// Stops a container.

// docker start CONTAINER_ID
// Starts a container.

// docker rm CONTAINER_ID
// Removes a container.

// docker rmi IMAGE_ID
// Removes an image.

// F. DOCKER COMPOSE

// Docker Compose manages multiple containers.

// Example:

// Next.js application.
// MongoDB database.
// Redis cache.

// All can be configured through compose.yaml.

// Useful for local development and self-hosted environments.

// IMPORTANT:

// Do not automatically expose databases to the public internet.

// Keep credentials in environment configuration.

// 17. STATIC EXPORT

// Static export generates static website files.

// It can be hosted on:

// Nginx.
// Apache.
// S3-compatible storage.
// Static hosting services.

// Configuration:

// next.config.ts

// const nextConfig = {
//
//     output: "export"
//
// };

// export default nextConfig;

// Build:

// npm run build

// Generated output:

// out/

// The out directory contains static files.

// IMPORTANT:

// Static export has limited Next.js feature support.

// Features requiring a Next.js server are not available in the same way.

// Examples of server-dependent functionality:

// Server Actions.
// Dynamic request-time rendering.
// Server-dependent Route Handlers.
// Request-specific cookies and headers.
// Default server image optimization.

// Use static export only when the application can operate without a Next.js runtime server.


// 18. BUILD ADAPTERS API

// Build Adapters allow hosting platforms and deployment systems to integrate with the Next.js build process.

// An adapter can help a platform:

// 1. Process build output.
// 2. Modify deployment configuration.
// 3. Integrate server entry points.
// 4. Handle platform-specific routing.
// 5. Prepare application output for deployment.

// IMPORTANT:

// This is mainly useful for hosting platforms, infrastructure developers and advanced integrations.

// Most application developers do not need to create a custom adapter.

// A. ADAPTER CONFIGURATION

// next.config.js

// const nextConfig = {
//
//     adapterPath: require.resolve("./my-adapter.js")
//
// };

// module.exports = nextConfig;

// The adapterPath points to the adapter module.

// A deployment platform can also provide NEXT_ADAPTER_PATH for its integration.

// B. ADAPTER CONCEPT

// Normal build:

// Next.js Source Code
//       |
//       v
// Next.js Build
//       |
//       v
// Build Output
//       |
//       v
// Deployment

// With an adapter:

// Next.js Source Code
//       |
//       v
// Next.js Build
//       |
//       v
// Custom Adapter
//       |
//       v
// Platform-Specific Output
//       |
//       v
// Deployment

// IMPORTANT VERSION NOTE:

// The initial Build Adapters API arrived as an alpha in Next.js 16.

// The adapterPath configuration became stable in Next.js 16.2.

// Some detailed adapter interfaces may have their own stability status.

// Check the documentation for the exact Next.js version before implementing a custom adapter.

// 19. UPGRADING NEXT.JS WITH @NEXT/CODEMOD

// Codemods automatically transform source code when framework APIs change.

// They help with:
// 1. Deprecated APIs.
// 2. Renamed APIs.
// 3. Breaking changes.
// 4. Migration work.
// 5. Framework upgrades.

// A. UPGRADE NEXT.JS

// Newer Next.js versions provide an upgrade command.

// For example:

// npx next upgrade

// Check the exact version and CLI support before using this command.

// B. USE @NEXT/CODEMOD

// General syntax:

// npx @next/codemod <transform> <path>

// Example:

// npx @next/codemod <transform-name> ./app

// The transform name must be an available codemod from the official registry.

// C. UPGRADE USING CODEMOD

// Examples:

// npx @next/codemod upgrade patch

// npx @next/codemod upgrade minor

// npx @next/codemod upgrade major

// npx @next/codemod upgrade latest

// Exact upgrade commands depend on the installed Next.js and codemod versions.

// D. DRY RUN

// --dry

// Previews a transformation without editing files.

// Example:

// npx @next/codemod <transform-name> ./app --dry

// E. PRINT

// --print

// Prints transformed output for comparison.

// F. SAFE UPGRADE PROCESS

// 1. Commit current changes to Git.

// 2. Create a separate upgrade branch.

// 3. Check the official upgrade guide.

// 4. Update dependencies.

// 5. Run relevant codemods.

// 6. Review every automatic change.

// 7. Fix remaining manual changes.

// 8. Run linting.

// 9. Run unit tests.

// 10. Run E2E tests.

// 11. Run production build.

// 12. Test the upgraded application.

// IMPORTANT:

// Codemods do not guarantee a completely successful migration.

// Always review transformed code.

// Keep a rollback point using Git.


// 20. CONTINUOUS INTEGRATION - CI

// CI = Continuous Integration.

// CI automatically checks code when developers push changes to a repository.

// Example workflow:

// Developer writes code.
//      |
//      v
// Push to GitHub.
//      |
//      v
// Install dependencies.
//      |
//      v
// Run lint.
//      |
//      v
// Run unit tests.
//      |
//      v
// Run production build.
//      |
//      v
// Report success or failure.

// Common CI tools:

// GitHub Actions.
// GitLab CI.
// Jenkins.
// CircleCI.

// Benefits:

// 1. Detect errors early.
// 2. Maintain code quality.
// 3. Prevent broken changes from merging.
// 4. Automate testing.
// 5. Improve collaboration.


// 21. CONTINUOUS DELIVERY / DEPLOYMENT - CD

// CD has two common meanings:

// Continuous Delivery:
// Code is automatically prepared for release, but production release may require approval.

// Continuous Deployment:
// Successful changes can automatically deploy to production.

// EXAMPLE:

// GitHub Push
//     |
//     v
// CI Testing
//     |
//     v
// Production Build
//     |
//     v
// Preview Deployment
//     |
//     v
// Approval
//     |
//     v
// Production Deployment.

// CI checks code.

// CD automates releasing code.


// 22. GITHUB ACTIONS

// GitHub Actions automates repository workflows.

// It can:
// Run tests.
// Run builds.
// Check code.
// Deploy applications.
// Execute scheduled tasks.

// BASIC WORKFLOW

// Create:

// .github/workflows/ci.yml

// Example workflow:

// name: Next.js CI
//
// on:
//   push:
//     branches: [main]
//
//   pull_request:
//
// jobs:
//   build:
//
//     runs-on: ubuntu-latest
//
//     steps:
//
//       - name: Checkout code
//         uses: actions/checkout@v4
//
//       - name: Setup Node
//         uses: actions/setup-node@v4
//         with:
//           node-version: 22
//
//       - name: Install dependencies
//         run: npm ci
//
//       - name: Run lint
//         run: npm run lint
//
//       - name: Run tests
//         run: npm run test:run
//
//       - name: Build application
//         run: npm run build

// IMPORTANT:
// The Node version should match the supported versions of your project and all dependencies.

// Use GitHub repository secrets for private production credentials.

// Never write passwords or API keys directly into workflow files.

// For production deployment:
// Add the deployment platform's official workflow and configure the required permissions and secrets.


// 23. ENVIRONMENT MANAGEMENT

// Different environments are used during the application lifecycle.

// COMMON ENVIRONMENTS:

// 1. Local.
// 2. Testing.
// 3. Development.
// 4. Staging.
// 5. Preview.
// 6. Production.

// Example:

// LOCAL:

// Developer machine.

// TESTING:

// Automated test environment.

// STAGING:

// Production-like environment used before release.

// PREVIEW:

// Separate deployment used for reviewing changes.

// PRODUCTION:

// Live application.

// ENVIRONMENT VARIABLES

// Development:

// .env.local

// Testing:

// .env.test

// Production:

// Set through the hosting platform.

// Example:

// DATABASE_URL
// SMTP_PASSWORD
// JWT_SECRET
// PAYMENT_SECRET_KEY

// Use different credentials in different environments.

// IMPORTANT:

// Do not connect automated tests to the production database.

// Do not commit secrets to Git.


// 24. DATABASE MIGRATIONS

// Database migrations manage changes to database structure and stored data.

// Example:

// Old database:
// Users collection.

// New requirement:
// Add a verified field.

// A migration updates existing records according to the new application structure.

// Common uses:

// Add fields.
// Rename fields.
// Remove obsolete fields.
// Create indexes.
// Change data formats.

// IMPORTANT:

// MongoDB does not require traditional SQL-style schema migrations for every model change.

// However, production MongoDB applications may still require data migrations.

// For SQL databases, use a migration tool appropriate to your ORM or database.

// SAFE MIGRATION PROCESS

// 1. Back up production data.

// 2. Test migration locally.

// 3. Test migration in staging.

// 4. Verify old and new data compatibility.

// 5. Run migration in production.

// 6. Verify application behaviour.

// IMPORTANT:

// Avoid deploying application code that expects new database fields before the migration has completed.

// Use backward-compatible changes where possible.

// 25. BACKUPS AND DISASTER RECOVERY

// Backup means keeping a recoverable copy of important application data.

// Common backup targets:

// Database.
// Uploaded files.
// Important application configuration.
// Critical business records.

// WHY BACKUPS?

// Database corruption.
// Accidental deletion.
// Security incidents.
// Hosting failure.
// Human error.

// IMPORTANT BACKUP CONCEPTS:

// RPO:
// Recovery Point Objective.

// How much data loss is acceptable,
// measured in time.

// RTO:
// Recovery Time Objective.

// How long the application can remain unavailable.

// Example:

// RPO = 1 hour.

// RTO = 2 hours.

// This means the recovery plan aims to:
// Lose no more than one hour of data.
// Restore service within two hours.

// Regularly test backup restoration.

// A backup that has never been tested may not be recoverable.


// 26. DEPLOYMENT ROLLBACK

// Rollback means returning to a previously working application version.

// Example:

// Version 1:
// Working application.

// Version 2:
// New deployment.

// Version 2 introduces a login problem.

// Rollback:
// Return to Version 1.

// WHY IMPORTANT?

// 1. Reduces downtime.
// 2. Restores application stability.
// 3. Reduces impact of failed releases.

// Rollback may involve:

// Previous deployment.
// Previous container image.
// Previous build artifact.
// Compatible configuration.
// Database migration strategy.

// IMPORTANT:

// Database changes can make rollback difficult.

// Use backward-compatible migrations and test rollback procedures.

// Never blindly roll back database changes without checking their effects.


// 27. HEALTH CHECKS

// A health check verifies whether an application or service is operational.

// Two common health checks:

// 1. Liveness.
// 2. Readiness.

// LIVENESS:

// Checks whether the application process is alive and functioning.

// READINESS:

// Checks whether the application can accept traffic.

// Example:

// app/api/health/route.js

// export async function GET() {
//
//     return Response.json({
//
//         status: "ok",
//
//         timestamp: new Date().toISOString()
//
//     });
//
// }

// URL:

// /api/health

// IMPORTANT:

// A basic health endpoint only confirms that the route can respond.

// A deeper readiness check may verify:
// Database connectivity.
// Required services.
// Critical dependencies.

// Avoid exposing sensitive internal information.

// 28. CORE WEB VITALS

// Core Web Vitals measure real-world website user experience.

// Three main metrics:

// A. LCP - LARGEST CONTENTFUL PAINT

// Measures how quickly the main page content becomes visible.

// Good target:
// 2.5 seconds or less.

// Improve using:

// Image optimization.
// Faster server responses.
// Preloading important images.
// CDN delivery.
// Efficient data fetching.

// B. INP - INTERACTION TO NEXT PAINT

// Measures how responsive a page is to user interactions.

// Good target:
// 200 milliseconds or less.

// Improve using:

// Less JavaScript.
// Faster event handlers.
// Avoiding long main-thread tasks.
// Smaller bundles.
// Efficient rendering.

// C. CLS - CUMULATIVE LAYOUT SHIFT

// Measures unexpected movement of page content.

// Good target:
// 0.1 or less.

// Improve using:

// Image dimensions.
// Reserved image space.
// Correct font loading.
// Properly sized components.
// Avoiding unexpected content insertion.

// IMPORTANT:

// Measure Core Web Vitals at the 75th percentile, separately for mobile and desktop.

// OTHER USEFUL METRICS

// TTFB:
// Time to First Byte.

// Measures how long it takes for the browser to receive the first response byte.

// FCP:
// First Contentful Paint.

// Measures when the first content appears.

// These help diagnose performance problems.


// 29. MEASURE CORE WEB VITALS IN NEXT.JS

// Next.js provides:

// useReportWebVitals()

// Import:

// import { useReportWebVitals } from "next/web-vitals";

// It collects performance metrics.

// CREATE CLIENT COMPONENT

// app/components/WebVitals.js

// "use client";

// import { useReportWebVitals } from "next/web-vitals";

// const handleWebVitals = (metric) => {
//
//     console.log(metric.name, metric.value);
//
// };

// export default function WebVitals() {
//
//     useReportWebVitals(handleWebVitals);
//
//     return null;
//
// }

// ADD TO ROOT LAYOUT

// app/layout.js

// import WebVitals from "./components/WebVitals";

// export default function RootLayout({ children }) {
//
//     return (
//
//         <html lang="en">
//
//             <body>
//
//                 <WebVitals />
//
//                 {children}
//
//             </body>
//
//         </html>
//
//     );
//
// }

// IMPORTANT:

// The callback should remain stable.

// Avoid creating a new callback function on every render.

// In production:
// Send metrics to an analytics service instead of only using console.log.

// Useful metrics:

// LCP.
// INP.
// CLS.
// FCP.
// TTFB.


// 30. LIGHTHOUSE AND PERFORMANCE AUDITING

// Lighthouse audits webpage quality.

// It checks:

// Performance.
// Accessibility.
// Best Practices.
// SEO.

// Common usage:

// Chrome DevTools.
// Lighthouse CLI.
// PageSpeed Insights.

// LIGHTHOUSE CLI

// Install:

// npm install -g lighthouse

// Run:

// lighthouse https://example.com

// Generate HTML report:

// lighthouse https://example.com --output html

// IMPORTANT:

// Lab scores and actual user experience are not exactly the same.

// Combine Lighthouse testing with real-user metrics.

// FIELD DATA

// Field data means information gathered from real visitors.

// Useful sources:

// Chrome UX Report.
// PageSpeed Insights.
// Google Search Console.
// Real User Monitoring tools.

// Real-user data helps identify device-specific and network-specific problems.


// 31. ERROR MONITORING

// Error monitoring helps detect problems in production applications.

// Common issues:

// JavaScript exceptions.
// Server errors.
// Failed requests.
// Database problems.
// Authentication failures.
// Performance issues.

// Common tools:

// Sentry.
// OpenTelemetry.
// Datadog.
// Other monitoring services.

// CLIENT-SIDE ERROR MONITORING

// Catches browser-side errors.

// Examples:

// Uncaught JavaScript errors.
// Unhandled promise rejections.
// Failed UI operations.

// SERVER-SIDE ERROR MONITORING

// Monitors:

// Server Component failures.
// Server Action failures.
// Route Handler errors.
// Database failures.
// External service failures.

// IMPORTANT:

// Do not expose stack traces to normal users.

// Avoid logging:
// Passwords.
// Tokens.
// API keys.
// Sensitive personal data.


// 32. INSTRUMENTATION.JS

// Instrumentation helps initialize monitoring and logging systems.

// Create:

// instrumentation.js

// export async function register() {
//
//     // Initialize observability tools here.
//
// }

// This register() function runs when a Next.js server instance starts.

// It is useful for:

// OpenTelemetry.
// Error monitoring initialization.
// Server instrumentation.
// Logging configuration.

// Example with OpenTelemetry:

// import { registerOTel } from "@vercel/otel";

// export function register() {
//
//     registerOTel("next-app");
//
// }

// IMPORTANT:

// instrumentation.js belongs in the project root.

// If using src/:
// Place it alongside the app folder inside src.

// It does not belong inside app/.

// 33. INSTRUMENTATION-CLIENT.JS

// instrumentation-client.js allows initialization of client-side monitoring and analytics.

// It runs before application frontend code.

// Example:

// instrumentation-client.js

// console.log("Client monitoring initialized");

// It can be used to initialize:
// Browser analytics.
// Error reporting.
// Frontend observability.

// IMPORTANT:

// Do not put private secrets in this file.

// All browser-side code must be treated as public.

// Server monitoring:
// instrumentation.js.

// Client monitoring:
// instrumentation-client.js.

// They serve different purposes.


// 34. SOURCE MAPS AND PRODUCTION DEBUGGING

// Minification makes JavaScript smaller for production.

// But minified code is harder to debug.

// Source maps help map generated code back to original source files.

// Example:

// Original:
// app/dashboard/page.js

// Generated:
// Minified production JavaScript.

// Source maps help debugging tools identify the original source location.

// IMPORTANT:

// Source maps may reveal parts of your source code.

// Restrict access or upload them privately to an error monitoring service.

// Do not accidentally publish sensitive source maps.

// Use production error tracking tools to improve debugging.

// 35. LOGGING AND OBSERVABILITY

// Observability means understanding what is happening inside an application.

// Three important areas:

// 1. Logs.
// 2. Metrics.
// 3. Traces.

// LOGS:

// Records of application events.

// METRICS:

// Numerical measurements.

// Example:
// Request count.
// Error count.
// Response time.

// TRACES:

// Show how one request travels
// through different application services.

// Example:

// Browser Request
//      |
//      v
// Next.js Server
//      |
//      v
// Product Service
//      |
//      v
// MongoDB
//      |
//      v
// Response.

// Distributed tracing helps identify where a request is slow or failing.

// OpenTelemetry is a common observability standard.


// 36. PRODUCTION CHECKLIST

// Before releasing an application, verify the following.

// CODE QUALITY

// ESLint passes.
// No unnecessary console logs.
// No unused dependencies.
// No broken imports.
// No debugging code.
// No accidental secrets.

// TESTING

// Unit tests pass.
// Component tests pass.
// Integration tests pass.
// E2E tests pass.
// Authentication tests pass.
// Authorization tests pass.
// Form validation works.
// Error pages work.

// BUILD

// Production build succeeds.
// Runtime starts correctly.
// Environment variables are configured.
// Static files load.
// Database connects.
// API endpoints work.

// SECURITY

// Passwords are hashed.
// Sessions are secure.
// Permissions are checked.
// Inputs are validated.
// Rate limiting is configured.
// File uploads are protected.
// Secrets are private.
// HTTPS is configured.

// PERFORMANCE

// Images are optimized.
// Fonts are optimized.
// Unnecessary JavaScript is removed.
// Database queries are optimized.
// Caching is configured.
// Core Web Vitals are measured.

// SEO

// Metadata is configured.
// Canonical URLs are correct.
// Sitemap is available.
// Robots.txt is correct.
// Open Graph works.
// Structured data is validated.

// DEPLOYMENT

// Correct production branch.
// Correct environment variables.
// Database backups available.
// Deployment logs accessible.
// Rollback plan prepared.
// Monitoring enabled.

// AFTER DEPLOYMENT

// Homepage works.
// Login works.
// Dashboard works.
// Important API routes work.
// Forms submit correctly.
// Images load.
// Emails work.
// Payment integration works.
// No unexpected server errors.


// 37. REAL-WORLD PRODUCTION WORKFLOW

// Example workflow for a professional project.

// STEP 1:
// Developer creates a feature.

// STEP 2:
// Developer tests locally.

// STEP 3:
// Developer commits changes to Git.

// STEP 4:
// Pushes to GitHub.

// STEP 5:
// GitHub Actions runs:

// Lint.
// Unit tests.
// Component tests.
// Production build.

// STEP 6:
// Create preview deployment.

// STEP 7:
// Run E2E tests against preview.

// STEP 8:
// Review functionality.

// STEP 9:
// Merge approved changes.

// STEP 10:
// Deploy production.

// STEP 11:
// Verify health checks.

// STEP 12:
// Monitor errors and performance.

// STEP 13:
// Roll back if a critical deployment problem occurs.

// This is a simplified professional CI/CD workflow.


// 38. COMPLETE PRODUCTION COMMAND REVISION

// DEVELOPMENT:

// npm run dev

// INSTALL DEPENDENCIES:

// npm install

// CLEAN INSTALL:

// npm ci

// LINT:

// npm run lint

// UNIT TESTS:

// npm run test

// RUN TESTS ONCE:

// npm run test:run

// E2E TESTS:

// npx playwright test

// OPEN PLAYWRIGHT REPORT:

// npx playwright show-report

// BUILD:

// npm run build

// START PRODUCTION:

// npm run start

// UPGRADE NEXT.JS:

// npx @next/codemod upgrade latest

// AUDIT DEPENDENCIES:

// npm audit

// GIT STATUS:

// git status

// GIT COMMIT:

// git add .

// git commit -m "Production changes"

// GIT PUSH:

// git push origin main

// VERCEL DEPLOYMENT:

// vercel

// VERCEL PRODUCTION DEPLOYMENT:

// vercel --prod

// DOCKER BUILD:

// docker build -t my-next-app .

// DOCKER RUN:

// docker run -p 3000:3000 my-next-app


// 39. IMPORTANT INTERVIEW QUESTIONS

// Q1. What is the difference between development and production builds?
// Development builds are designed for development and debugging.
// Production builds are optimized for deployment.

// Q2. What is unit testing?
// Testing individual functions or small units of application code.

// Q3. What is E2E testing?
// Testing complete application workflows from the user's perspective.

// Q4. Vitest vs Jest?
// Both are JavaScript testing frameworks.
// Vitest is Vite-based and offers a modern development workflow.
// Jest is an established testing framework with a large ecosystem.

// Q5. Playwright vs Cypress?
// Both automate browser testing.
// Playwright supports Chromium, Firefox and WebKit.
// Cypress provides an interactive testing experience and supports E2E and component testing.

// Q6. What is generateStaticParams?
// It defines dynamic route parameters that Next.js can prerender.

// Q7. What is a production build?
// An optimized application build prepared for production deployment.

// Q8. Build-time vs runtime errors?
// Build-time errors happen during compilation or prerendering.
// Runtime errors happen while the application is serving requests.

// Q9. What is CI/CD?
// CI automatically tests code changes.
// CD automates application releases or deployment.

// Q10. What is Docker?
// Docker packages an application and its dependencies into a container image.

// Q11. What is standalone output?
// It creates a minimal Next.js server package useful for deployment and Docker.

// Q12. What is a Build Adapter?
// It integrates the Next.js build process with a deployment platform or custom build system.

// Q13. What are Core Web Vitals?
// Metrics that measure loading performance, interaction responsiveness and visual stability.

// Q14. What is rollback?
// Returning to a previously working deployment.

// Q15. What is monitoring?
// Tracking application health, errors, performance and behaviour after deployment.