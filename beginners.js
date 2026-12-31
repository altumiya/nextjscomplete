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