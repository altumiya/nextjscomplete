// NEXT.JS - BEGINNER NOTES CORE SETUP AND ROUTING

// 1. WHAT IS NEXT.JS?
// Next.js is a React framework used to build modern web applications.

// React mainly helps us build user interfaces.

// Next.js provides additional features such as:
// 1. File-based routing.
// 2. Server-side rendering.
// 3. Static site generation.
// 4. Server Components.
// 5. API endpoints.
// 6. Image and font optimization.
// 7. SEO support.
// 8. Loading and error pages.
// 9. Backend functionality.

// React = UI library.
// Next.js = React + routing + rendering + optimization + backend features.

// Next.js uses React internally. Therefore, knowledge of React makes learning Next.js easier.

// We will primarily use the App Router.

// 2. PROJECT SETUP WITH CREATE-NEXT-APP

// create-next-app is the official tool for creating a Next.js project.

// Step 1: Open your terminal.

// Step 2: Create a project.

// npx create-next-app@latest my-next-app

// During setup, choose:
// JavaScript or TypeScript.
// ESLint.
// Tailwind CSS (recommended).
// App Router (recommended).
// Customize import alias (@/*).
// Other options according to your requirements.

// For your JavaScript learning:
// Choose JavaScript if you want to practise without TypeScript.

// Step 3: Enter the project.

// cd my-next-app

// Step 4: Start the development server.

// npm run dev

// Step 5: Open the browser.

// http://localhost:3000

// Common commands:

// npm run dev
// Starts the development server.

// npm run build
// Creates an optimized production build.

// npm start
// Starts the production server after building.

// Important:
// Next.js 16 requires Node.js 20.9 or newer.
// Check your Node.js version using:

// node -v

// 3. APP ROUTER FOLDER STRUCTURE

// Next.js supports two routing systems:
// 1. App Router.
// 2. Pages Router.

// The App Router uses the app/ folder.

// Example project structure:

// my-next-app/
// |
// |-- app/
// |   |-- layout.js
// |   |-- page.js
// |   |-- globals.css
// |   |
// |   |-- about/
// |   |   |-- page.js
// |   |
// |   |-- contact/
// |   |   |-- page.js
// |   |
// |   |-- products/
// |   |   |-- page.js
// |   |   |-- [id]/
// |   |       |-- page.js
// |   |
// |   |-- blog/
// |       |-- page.js
// |       |-- [slug]/
// |           |-- page.js
// |
// |-- components/
// |   |-- Navbar.js
// |   |-- Footer.js
// |
// |-- lib/
// |   |-- database.js
// |
// |-- public/
// |   |-- logo.png
// |
// |-- next.config.ts
// |-- package.json

// Important folders:

// app/
// Contains routes, layouts and route-related files.

// components/
// Contains reusable UI components.

// lib/
// Usually contains reusable functions, database connections and other utility logic.

// public/
// Contains publicly accessible static files.

// next.config.ts
// Contains Next.js configuration.

// package.json
// Contains dependencies and project scripts.

// You can also use src/app instead of app. Both structures are supported.

// If you use src/app, your project may look like:
// src/app/page.js
// src/app/layout.js

// 4. NEXT.JS APP ROUTER VS PAGES ROUTER

// APP ROUTER:

// Uses the app/ directory.

// Introduced in Next.js 13.

// Uses file-based routing.

// Supports nested layouts through layout.js.

// Uses React Server Components by default.

// Supports loading.js, error.js and not-found.js.

// Uses modern asynchronous request APIs.

// Supports modern React and Next.js features.

// PAGES ROUTER:

// Uses the pages/ directory.

// Older Next.js routing system.

// Uses files to define routes.

// Uses _app.js for the common application wrapper.

// Uses _document.js for custom HTML document structure.

// Uses getServerSideProps() and getStaticProps() for traditional data fetching.

// Example Pages Router:

// pages/
// |
// |-- index.js
// |-- about.js
// |-- contact.js
// |-- _app.js
// |-- _document.js

// Example App Router:

// app/
// |
// |-- page.js
// |-- about/
// |   |-- page.js
// |-- contact/
//     |-- page.js

// Main difference:

// Pages Router = older routing system.
// App Router = modern routing system with nested layouts,
// Server Components and more advanced rendering features.

// Both are still supported.

// For a new project, prefer App Router.

// You do not need to learn Pages Router in depth initially,but understand its structure because you may encounter it
// in older company projects.

// 5. NEXT.CONFIG.TS CONFIGURATION

// next.config.ts is the main Next.js configuration file.

// It allows us to configure framework-level behaviour.

// Example:

// next.config.ts

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     reactStrictMode: true,
//
//     // Add other configuration options here.
// };
//
// export default nextConfig;

// Common configuration areas include:

// 1. Images:
//    Configure allowed external image domains using remotePatterns.

// 2. Redirects:
//    Redirect users from one URL to another.

// 3. Rewrites:
//    Forward requests to another destination without changing the URL visible in the browser.

// 4. Headers:
//    Configure HTTP response headers.

// 5. Environment and build-related settings.

// 6. Turbopack:
//    Configure the development and production bundler.

// Important:
// next.config.ts is not a React component. It runs as part of Next.js configuration.

// Restart the development server after changing framework configuration.

// 6. TURBOPACK

// Turbopack is a bundler used by Next.js.

// A bundler processes application files and dependencies so that the application can run efficiently.

// Traditionally, Webpack was commonly used.

// Turbopack is designed to provide faster compilation and development experiences.

// In Next.js 16:
// Turbopack is stable and used by default.

// It works with:
// 1. Development server.
// 2. Production builds.

// Normal commands:

// npm run dev
// Uses Turbopack by default.

// npm run build
// Uses Turbopack by default.

// You do not need to manually enable it.

// If you specifically need Webpack:

// next dev --webpack
// next build --webpack

// Optional Turbopack configuration:

// next.config.ts

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     turbopack: {
//         // Custom Turbopack configuration goes here.
//     },
// };

// export default nextConfig;

// Important:
// In Next.js 16, turbopack is a top-level configuration option.
// Older tutorials may show experimental.turbo or experimental.turbopack syntax.

// 7. FILE-BASED ROUTING

// Next.js automatically creates routes based on folder structure.

// You do not need to install React Router.

// A page.js file makes a route publicly accessible.

// Example:

// app/page.js
// URL: /

// export default function HomePage() {
//     return <h1>Home Page</h1>;
// }

// app/about/page.js
// URL: /about

// export default function AboutPage() {
//     return <h1>About Page</h1>;
// }

// app/contact/page.js
// URL: /contact

// export default function ContactPage() {
//     return <h1>Contact Page</h1>;
// }

// Important:

// Folder name = URL segment.

// page.js = UI displayed for that route.

// A folder without page.js or route.js does not
// automatically become a public route.

// File extensions can be:
// .js
// .jsx
// .ts
// .tsx

// Use .jsx for JavaScript files containing JSX, or .tsx for TypeScript files containing JSX.

// 8. NESTED ROUTES

// Nested routes are routes inside other route folders.

// Example structure:

// app/
// |
// |-- dashboard/
// |   |-- page.js
// |   |
// |   |-- settings/
// |   |   |-- page.js
// |   |
// |   |-- profile/
// |       |-- page.js

// Generated URLs:

// app/dashboard/page.js
// URL: /dashboard

// app/dashboard/settings/page.js
// URL: /dashboard/settings

// app/dashboard/profile/page.js
// URL: /dashboard/profile

// Nested folders create nested URL paths.

// This makes large applications easier to organize.

// Example:
// Dashboard
//     |
//     |-- Settings
//     |-- Profile
//     |-- Orders
//     |-- Reports