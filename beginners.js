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

// 9. DYNAMIC ROUTES - [ID]
// Sometimes we do not know the route value in advance.

// Example:
// /products/101
// /products/102
// /products/103

// Instead of creating a separate page for every product, we use dynamic routing.

// Folder:

// app/products/[id]/page.js

// [id] represents a dynamic route parameter.

// Example:

// app/products/[id]/page.js

// export default async function ProductPage({ params }) {
//
//     const { id } = await params;
//
//     return <h1>Product ID: {id}</h1>;
// }

// Visiting:
// /products/101

// Displays:
// Product ID: 101

// Visiting:
// /products/102

// Displays:
// Product ID: 102

// We can use the ID to fetch a particular product from MongoDB or an external API.

// IMPORTANT - NEXT.JS 16:

// params is asynchronous.

// Therefore, use await params.

// Older tutorials may show:
// const { id } = params;

// Use the asynchronous approach in modern Next.js.

// 10. CATCH-ALL ROUTES - [...SLUG]

// Catch-all routes capture multiple URL segments.

// Example folder:

// app/shop/[...slug]/page.js

// This route can match:

// /shop/electronics

// /shop/electronics/mobile

// /shop/electronics/mobile/samsung

// Example:

// export default async function ShopPage({ params }) {
//
//     const { slug } = await params;
//
//     return (
//         <div>
//             <h1>Shop Page</h1>
//             <p>{slug.join(" / ")}</p>
//         </div>
//     );
// }

// For URL:
// /shop/electronics/mobile/samsung

// slug becomes:

// ["electronics", "mobile", "samsung"]

// Important:
// [...slug] requires at least one additional segment.

// Therefore, /shop alone does not match this route.

// 11. OPTIONAL CATCH-ALL ROUTES - [[...SLUG]]

// Optional catch-all routes also match the parent route.

// Example:

// app/docs/[[...slug]]/page.js

// This route can match:

// /docs
// /docs/getting-started
// /docs/getting-started/routing

// Example:

// export default async function DocsPage({ params }) {
//
//     const { slug } = await params;
//
//     return (
//         <div>
//             <h1>Documentation</h1>
//             <p>
//                 {slug ? slug.join(" / ") : "Documentation Home"}
//             </p>
//         </div>
//     );
// }

// For /docs:

// slug = undefined

// For /docs/getting-started:

// slug = ["getting-started"]

// For /docs/getting-started/routing:

// slug = ["getting-started", "routing"]

// Difference:

// [id]
// Matches one dynamic segment.

// [...slug]
// Matches one or more segments.

// [[...slug]]
// Matches zero or more segments.

// Common uses:

// [id]          = Product details.
// [...slug]     = Nested categories.
// [[...slug]]   = Documentation or flexible navigation.

// 12. ROOT AND NESTED LAYOUTS - layout.js

// A layout is shared UI that wraps multiple pages.

// Common examples:
// Navbar.
// Footer.
// Sidebar.
// Header.
// Dashboard navigation.

// ROOT LAYOUT:

// app/layout.js

// Root layout is required in the App Router.

// It wraps the entire application.

// export default function RootLayout({ children }) {
//
//     return (
//         <html lang="en">
//             <body>
//                 <header>
//                     Website Header
//                 </header>
//
//                 <main>
//                     {children}
//                 </main>
//
//                 <footer>
//                     Website Footer
//                 </footer>
//             </body>
//         </html>
//     );
// }

// IMPORTANT:

// The root layout must contain:
// <html>
// <body>

// children represents the current page or nested layout.

// Example:
// Visiting /about means the About page appears inside {children}.

// NESTED LAYOUT:

// app/dashboard/layout.js

// export default function DashboardLayout({ children }) {
//
//     return (
//         <div>
//             <aside>
//                 Dashboard Sidebar
//             </aside>
//
//             <main>
//                 {children}
//             </main>
//         </div>
//     );
// }

// This layout applies to:

// /dashboard
// /dashboard/profile
// /dashboard/settings

// It does not apply to unrelated routes such as /about.

// IMPORTANT DIFFERENCE:

// Root layout:
// Wraps the entire application.

// Nested layout:
// Wraps only its route segment and descendants.

// Layouts preserve their state across normal navigation within the layout.

// Example:
// A sidebar does not need to be recreated every time the user moves between dashboard pages.

// 13. TEMPLATES - template.js

// A template looks similar to a layout.

// Both receive children.

// Main difference:

// layout.js:
// Preserves its component state during navigation within the same layout.

// template.js:
// Creates a fresh component instance when its segment is navigated to.

// This means:
// State can reset.
// Effects can run again.
// The component remounts.

// Example:

// app/dashboard/template.js

// export default function DashboardTemplate({ children }) {
//
//     return (
//         <div className="dashboard-template">
//             {children}
//         </div>
//     );
// }

// When should we use templates?

// 1. When a page needs fresh state on navigation.
// 2. When animations should run again.
// 3. When effects should restart.
// 4. When a form should reset between visits.

// Layout = Persistent shared UI.

// Template = Similar shared UI, but remounts.

// Use layout.js for most common layouts.
// Use template.js only when remounting is needed.

// 14. LOADING UI - loading.js

// loading.js provides a loading interface while a route's content is loading.

// It works using React Suspense internally.

// Example structure:

// app/products/
// |
// |-- page.js
// |-- loading.js

// app/products/loading.js

// export default function Loading() {
//
//     return (
//         <div>
//             <h2>Loading products...</h2>
//             <p>Please wait.</p>
//         </div>
//     );
// }

// When the products page is loading, this UI can be displayed.

// Common uses:

// 1. Loading spinner.
// 2. Skeleton screen.
// 3. Placeholder cards.
// 4. Loading message.

// Example skeleton:

// export default function Loading() {
//
//     return (
//         <div className="animate-pulse">
//             <div className="h-8 w-48 bg-gray-300"></div>
//             <div className="mt-4 h-32 bg-gray-200"></div>
//         </div>
//     );
// }

// IMPORTANT:

// loading.js automatically creates a Suspense boundary around the segment's page content.

// This allows the loading UI to appear while the actual content is being prepared.

// You can also use React Suspense for individual components inside a page.

// 15. ERROR BOUNDARIES - error.js

// error.js handles unexpected runtime errors in a particular route segment.

// Example structure:

// app/dashboard/
// |
// |-- page.js
// |-- error.js

// error.js must be a Client Component.

// app/dashboard/error.js

// "use client";

// export default function Error({ error, retry }) {
//
//     return (
//         <div>
//             <h2>Something went wrong!</h2>
//
//             <p>{error.message}</p>
//
//             <button onClick={() => retry()}>
//                 Try Again
//             </button>
//         </div>
//     );
// }

// Explanation:

// error:
// Contains information about the error.

// retry:
// Attempts to render the failed segment again.

// Common uses:

// 1. API failure.
// 2. Unexpected rendering error.
// 3. Database-related runtime failure.
// 4. Other unexpected application errors.

// Important:

// error.js creates an error boundary.

// It catches errors from its child components.

// It does not catch every possible error.
// For example, errors in event handlers need their own error handling.

// It also does not catch errors in the layout that is above its own boundary.

// In Next.js 16, retry is the current documented recovery function.

// 16. GLOBAL ERROR BOUNDARY - global-error.js

// global-error.js handles errors that occur in the root layout or root template.

// File location:

// app/global-error.js

// It must be a Client Component.

// "use client";

// export default function GlobalError({ error, retry }) {
//
//     return (
//         <html lang="en">
//             <body>
//                 <h1>Application Error</h1>
//
//                 <p>Something went wrong.</p>
//
//                 <button onClick={() => retry()}>
//                     Try Again
//                 </button>
//             </body>
//         </html>
//     );
// }

// IMPORTANT:

// global-error.js replaces the root layout when active.

// Therefore, it must provide its own:
// <html>
// <body>

// It is used for application-level errors.

// Difference:

// error.js:
// Handles errors within a particular route segment.

// global-error.js:
// Handles errors in the root layout or template.

// Both improve the application's error experience.

// 17. NOT-FOUND PAGES - not-found.js
// not-found.js handles missing pages or resources.

// Example:

// app/not-found.js

// export default function NotFound() {
//
//     return (
//         <div>
//             <h1>404 - Page Not Found</h1>
//             <p>The requested page does not exist.</p>
//         </div>
//     );
// }

// When should it appear?

// 1. When a user visits an unknown route.
// 2. When a requested resource does not exist.
// 3. When notFound() is called manually.

// notFound() is imported from next/navigation.

// Example:

// app/products/[id]/page.js

// import { notFound } from "next/navigation";

// export default async function ProductPage({ params }) {
//
//     const { id } = await params;
//
//     const product = null; // Example: Product not found.
//
//     if (!product) {
//         notFound();
//     }
//
//     return <h1>Product: {id}</h1>;
// }

// When notFound() executes:
// Next.js displays the nearest not-found.js UI.

// It also produces a 404 response.

// Difference:

// error.js:
// Handles unexpected errors.

// not-found.js:
// Handles missing pages or resources.

// 18. CLIENT-SIDE NAVIGATION - LINK COMPONENT

// Next.js provides the Link component for internal navigation.

// It works similarly to React Router's Link.

// Import:

// import Link from "next/link";

// Example:

// import Link from "next/link";

// export default function Navbar() {
//
//     return (
//         <nav>
//             <Link href="/">Home</Link>
//
//             <Link href="/about">About</Link>
//
//             <Link href="/contact">Contact</Link>
//         </nav>
//     );
// }

// Clicking About opens /about.

// Advantages:

// 1. Client-side navigation.
// 2. Avoids a full browser page reload.
// 3. Supports automatic prefetching.
// 4. Provides faster navigation.
// 5. Keeps shared layouts and UI.

// IMPORTANT:

// Use Link for internal navigation.

// Use a normal <a> tag for external websites.

// Example:

// <a href="https://www.google.com">
//     Google
// </a>

// 19. PROGRAMMATIC NAVIGATION - useRouter()

// Sometimes we need to navigate after an action.

// Example:
// After login, redirect to dashboard.
// After successful registration, open profile.
// After submitting a form, redirect to another page.

// For this, Next.js provides useRouter().

// Import:

// import { useRouter } from "next/navigation";

// IMPORTANT:

// useRouter() is a Client Component hook.

// Therefore, use "use client".

// Example:

// "use client";

// import { useRouter } from "next/navigation";

// export default function LoginButton() {
//
//     const router = useRouter();
//
//     function handleLogin() {
//
//         // Example: Login was successful.
//         router.push("/dashboard");
//     }
//
//     return (
//         <button onClick={handleLogin}>
//             Login
//         </button>
//     );
// }

// Important useRouter methods:

// router.push("/dashboard");

// Navigates to another route.
// Adds a new history entry.

// router.replace("/dashboard");

// Navigates without adding a new history entry.

// router.back();

// Goes to the previous browser history entry.

// router.forward();

// Goes to the next browser history entry.

// router.refresh();

// Refreshes the current route's server-rendered data.

// router.prefetch("/dashboard");

// Manually prefetches a route.

// Difference:

// Link:
// Best for normal links and navigation.

// useRouter:
// Best for navigation triggered by functions or events.

// IMPORTANT:
// App Router uses:
// import { useRouter } from "next/navigation";

// Pages Router traditionally uses:
// import { useRouter } from "next/router";

// They are not interchangeable.

// Also:
// App Router's useRouter does not provide router.query.
// Use the appropriate hooks or page props for URL values.

// Security:
// Do not pass untrusted or unsanitized URLs to router.push() or router.replace().

// 20. PREFETCHING

// Prefetching means loading a route in the background before the user actually visits it.

// Example:

// <Link href="/products">Products</Link>

// Next.js can start fetching this route when the Link enters the viewport.

// So, when the user clicks it, some of the required route data may already be available.

// Benefits:

// 1. Faster navigation.
// 2. Better user experience.
// 3. Reduced waiting after clicking a link.

// Static routes:
// Usually prefetch the complete route.

// Dynamic routes:
// May be skipped or partially prefetched, depending on their configuration and loading boundaries.

// You can disable prefetching:

// <Link href="/products" prefetch={false}>
//     Products
// </Link>

// This is useful for large lists containing many links that do not necessarily need prefetching.

// IMPORTANT:
// Prefetching is mainly a production navigation optimization.
// Do not assume that development mode will behave identically.

// 21. LAYOUT DEDUPLICATION

// Next.js 16 includes improved routing and prefetching.

// Layout deduplication means:
// When multiple links share the same layout,
// Next.js can download that shared layout only once during prefetching.

// Example:

// /products/101
// /products/102
// /products/103

// All three routes may share:
// Root Layout
// Products Layout

// Without deduplication, shared layout data could be unnecessarily transferred multiple times.

// With layout deduplication:
// Shared layout data is reused.

// Next.js 16 also supports incremental prefetching.

// Incremental prefetching means:
// Next.js fetches only the route segments that are not already available in the navigation cache.

// Benefits:

// 1. Less repeated data transfer.
// 2. Better prefetching efficiency.
// 3. Faster navigation.
// 4. Better performance across many related links.

// Important:
// You do not need to implement layout deduplication manually.
// Next.js handles it internally.

// 22. ASYNC REQUEST APIS

// Modern Next.js uses asynchronous request APIs.

// Important APIs:

// 1. params
// 2. searchParams
// 3. cookies()
// 4. headers()

// In Next.js 16, access these asynchronously.

// A. PARAMS

// params contains dynamic route parameters.

// Example route:

// app/products/[id]/page.js

// export default async function ProductPage({ params }) {
//
//     const { id } = await params;
//
//     return <h1>Product ID: {id}</h1>;
// }

// URL:
// /products/101

// id = "101"

// Used for:
// Product IDs.
// User IDs.
// Blog slugs.
// Category names.

// B. SEARCHPARAMS

// searchParams contains query-string values from the URL.

// Example URL:

// /products?category=mobile&sort=price

// Example:

// app/products/page.js

// export default async function ProductsPage({ searchParams }) {
//
//     const query = await searchParams;
//
//     const category = query.category;
//     const sort = query.sort;
//
//     return (
//         <div>
//             <h1>Products</h1>
//             <p>Category: {category}</p>
//             <p>Sort: {sort}</p>
//         </div>
//     );
// }

// Explanation:

// params:
// Used for dynamic path values.

// searchParams:
// Used for query-string values.

// Example:

// /products/101?color=black

// params:
// { id: "101" }

// searchParams:
// { color: "black" }

// Common uses:

// Search filters.
// Pagination.
// Sorting.
// Search keywords.
// Category filters.

// Important:
// searchParams is a plain JavaScript object, not a URLSearchParams instance.

// A query parameter appearing multiple times may contain an array of values.

// Example:
// ?tag=react&tag=nextjs

// tag can contain:
// ["react", "nextjs"]

// C. COOKIES()

// cookies() is used to access browser cookies from the incoming request.

// Import:

// import { cookies } from "next/headers";

// Example:

// import { cookies } from "next/headers";

// export default async function ProfilePage() {
//
//     const cookieStore = await cookies();
//
//     const token = cookieStore.get("token");
//
//     return (
//         <div>
//             <h1>Profile</h1>
//             <p>
//                 {token ? "Cookie exists" : "No cookie found"}
//             </p>
//         </div>
//     );
// }

// Common methods:

// cookieStore.get("token");
// Reads a cookie.

// cookieStore.getAll();
// Reads all cookies.

// cookieStore.has("token");
// Checks whether a cookie exists.

// cookieStore.set("token", "value");
// Sets a cookie.

// cookieStore.delete("token");
// Deletes a cookie.

// IMPORTANT:

// Reading cookies:
// Can be done in Server Components.

// Setting and deleting cookies:
// Must happen in a Server Function or Route Handler.

// Example of setting a cookie in a Server Function:

// "use server";

// import { cookies } from "next/headers";

// export async function setThemeCookie() {
//
//     const cookieStore = await cookies();
//
//     cookieStore.set("theme", "dark", {
//         httpOnly: true,
//         secure: true,
//         sameSite: "lax",
//         path: "/"
//     });
// }

// Important cookie options:

// httpOnly:
// JavaScript running in the browser cannot read the cookie.

// secure:
// Cookie is sent over HTTPS connections.

// sameSite:
// Controls cross-site cookie behaviour.

// maxAge:
// Controls how long the cookie remains valid.

// path:
// Controls which URL paths receive the cookie.

// For authentication:
// Secure cookie configuration is important.

// D. HEADERS()

// headers() allows us to read HTTP request headers.

// Import:

// import { headers } from "next/headers";

// Example:

// import { headers } from "next/headers";

// export default async function HomePage() {
//
//     const headersList = await headers();
//
//     const userAgent = headersList.get("user-agent");
//
//     return (
//         <div>
//             <h1>Website</h1>
//             <p>Browser information: {userAgent}</p>
//         </div>
//     );
// }

// Common uses:

// 1. Read user-agent information.
// 2. Read request metadata.
// 3. Access forwarded request information.
// 4. Inspect request headers.

// Common methods:

// headersList.get("user-agent");
// Reads a particular header.

// headersList.has("authorization");
// Checks whether a header exists.

// headersList.entries();
// Reads header entries.

// IMPORTANT:

// headers() is asynchronous.

// The Headers object returned by headers() is read-only in Server Components.

// You cannot use it to directly modify the incoming request headers.

// For modifying request/response headers,
// use the appropriate Next.js request handling features.

// 23. GLOBAL CSS

// Global CSS applies styles across the application.

// Example structure:

// app/
// |
// |-- layout.js
// |-- globals.css

// app/globals.css

// body {
//     margin: 0;
//     font-family: Arial, sans-serif;
// }

// h1 {
//     color: black;
// }

// Import it inside the root layout.

// app/layout.js

// import "./globals.css";

// export default function RootLayout({ children }) {
//
//     return (
//         <html lang="en">
//             <body>{children}</body>
//         </html>
//     );
// }

// Now these styles can apply throughout the application.

// Common uses:

// Body styling.
// Global font settings.
// CSS resets.
// Common theme styles.

// IMPORTANT:
// Use global CSS for genuinely global styles.

// Avoid putting every component's styles into one massive global stylesheet.

// 24. CSS MODULES

// CSS Modules allow component-specific styling.

// They generate locally scoped class names.

// This helps prevent CSS class name conflicts.

// Example structure:

// app/
// |
// |-- about/
//     |-- page.js
//     |-- about.module.css

// about.module.css

// .heading {
//     color: blue;
//     font-size: 30px;
// }

// .container {
//     padding: 20px;
// }

// about/page.js

// import styles from "./about.module.css";

// export default function AboutPage() {
//
//     return (
//         <div className={styles.container}>
//             <h1 className={styles.heading}>
//                 About Us
//             </h1>
//         </div>
//     );
// }

// Explanation:

// Import the CSS module.

// Access its classes using styles.className.

// Example:
// styles.heading
// styles.container

// Benefits:

// 1. Locally scoped CSS.
// 2. Avoids class name conflicts.
// 3. Better component organization.
// 4. Easier maintenance.

// Difference:

// Global CSS:
// Styles can affect the entire application.

// CSS Modules:
// Styles are scoped to the component or module.

// Tailwind:
// Styles are applied using utility classes.

// 25. TAILWIND CSS INTEGRATION

// Tailwind CSS is a utility-first CSS framework.

// Instead of writing separate CSS classes for everything, we use predefined utility classes.

// Example without Tailwind:

// .button {
//     background-color: blue;
//     color: white;
//     padding: 10px 20px;
//     border-radius: 8px;
// }

// Example with Tailwind:

// <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
//     Submit
// </button>

// Benefits:

// 1. Faster styling.
// 2. Responsive design.
// 3. Consistent spacing.
// 4. Easy customization.
// 5. Less need for separate CSS files.

// EASIEST INSTALLATION:

// Select Tailwind CSS during create-next-app setup.

// Next.js configures the required integration.

// For a current Next.js 16 + Turbopack setup, a manual installation uses:

// npm install -D tailwindcss @tailwindcss/turbopack

// Add the loader in next.config.ts:

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     turbopack: {
//         rules: {
//             "*.css": {
//                 loaders: ["@tailwindcss/turbopack"]
//             }
//         }
//     }
// };

// export default nextConfig;

// Add this to app/globals.css:

// @import "tailwindcss";

// Import globals.css inside app/layout.js.

// Now Tailwind utilities are available.

// Common utility examples:

// text-center
// Centers text.

// text-xl
// Sets text size.

// font-bold
// Makes text bold.

// bg-blue-500
// Sets background colour.

// text-white
// Sets text colour.

// p-4
// Adds padding.

// m-4
// Adds margin.

// rounded-lg
// Adds rounded corners.

// flex
// Enables flexbox.

// items-center
// Aligns items vertically.

// justify-center
// Aligns items horizontally.

// grid
// Enables CSS grid.

// gap-4
// Adds spacing between grid items.

// Responsive example:

// <div className="text-sm md:text-lg lg:text-2xl">
//     Responsive Text
// </div>

// Explanation:

// sm = small breakpoint and above.
// md = medium breakpoint and above.
// lg = large breakpoint and above.

// Tailwind can also be combined with CSS Modules and normal CSS.

// 26. STATIC ASSETS - PUBLIC DIRECTORY

// The public/ directory stores publicly accessible files.

// Example:

// public/
// |
// |-- logo.png
// |-- banner.jpg
// |-- favicon.ico
// |-- images/
//     |-- product.jpg

// Files inside public/ can be accessed using /.

// Example:

// public/logo.png

// Use:

// <img src="/logo.png" alt="Website Logo" />

// Example:

// public/images/product.jpg

// Use:

// <img
//     src="/images/product.jpg"
//     alt="Product"
// />

// The /public prefix is not included in the URL.

// public/logo.png
// URL: /logo.png

// public/images/product.jpg
// URL: /images/product.jpg

// IMPORTANT:

// Public files are accessible to visitors.

// Do not store passwords, private documents, secret keys or confidential files inside public/.

// NEXT.JS IMAGE COMPONENT:

// Next.js also provides an Image component for image optimization.

// Import:

// import Image from "next/image";

// Example:

// <Image
//     src="/logo.png"
//     alt="Website Logo"
//     width={200}
//     height={100}
// />

// Benefits of next/image:

// 1. Image optimization.
// 2. Responsive image delivery.
// 3. Lazy loading by default in common cases.
// 4. Better image performance.

// For remote images, configure the permitted image
// sources in next.config.ts.

// Difference:

// public/:
// Stores static assets.

// next/image:
// Displays images with Next.js image optimization.

// 27. QUICK REVISION - IMPORTANT DIFFERENCES

// page.js:
// Defines the UI for a route.

// layout.js:
// Shared UI that persists across navigation.

// template.js:
// Shared UI that remounts on navigation.

// loading.js:
// Displays loading UI.

// error.js:
// Handles unexpected errors within a route segment.

// global-error.js:
// Handles errors in the root layout or template.

// not-found.js:
// Handles missing routes or resources.

// [id]:
// One dynamic route segment.

// [...slug]:
// One or more dynamic route segments.

// [[...slug]]:
 // Zero or more dynamic route segments.

// Link:
// Declarative internal navigation.

// useRouter:
// Programmatic navigation.

// params:
// Dynamic values from the route path.

// searchParams:
// Query-string values.

// cookies():
// Reads request cookies and can set/delete cookies in Server Functions or Route Handlers.

// headers():
// Reads incoming HTTP request headers.

// Global CSS:
// Application-wide styling.

// CSS Modules:
// Locally scoped styling.

// Tailwind:
// Utility-based styling.

// public/:
// Public static assets.

// Turbopack:
// Next.js bundler used by default in Next.js 16.
