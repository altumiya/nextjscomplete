// NEXT.JS ADVANCED - COMPLETE NOTES
// Architecture, Routing, Authentication, Security, Optimization and SEO

// 1. ROUTE GROUPS - (FOLDER)

// Route Groups help organize routes without changing the URL.
// Normally, folder names become URL segments.
// But folders inside parentheses are ignored in the URL.

// Example structure:

// app/
// |
// |-- (website)/
// |   |-- layout.js
// |   |-- page.js
// |   |-- about/
// |       |-- page.js
// |
// |-- (dashboard)/
//     |-- layout.js
//     |-- dashboard/
//         |-- page.js

// Generated URLs:

// app/(website)/page.js
// URL: /

// app/(website)/about/page.js
// URL: /about

// app/(dashboard)/dashboard/page.js
// URL: /dashboard

// (website) and (dashboard) do not appear in URLs.

// WHY USE ROUTE GROUPS?

// 1. Organize large applications.
// 2. Separate website and admin sections.
// 3. Create different layouts.
// 4. Organize authentication pages.
// 5. Improve code maintainability.

// Example:

// (auth)/
//     login/
//     register/
//     forgot-password/

// (admin)/
//     dashboard/
//     users/
//     settings/

// (website)/
//     about/
//     contact/
//     products/

// IMPORTANT:

// Two route groups cannot create conflicting URLs.

// Example:
// (website)/about/page.js
// (company)/about/page.js

// Both create /about.

// This causes a route conflict.

// MULTIPLE ROOT LAYOUTS:

// Different route groups can have different root layouts.

// Every root layout must contain:
// <html>
// <body>

// Moving between different root layouts causes a full page load.

// 2. PRIVATE FOLDERS - _FOLDER

// Private folders start with an underscore.

// They are excluded from Next.js routing.

// Example:

// app/
// |
// |-- dashboard/
//     |-- page.js
//     |
//     |-- _components/
//     |   |-- Sidebar.js
//     |   |-- Header.js
//     |
//     |-- _lib/
//         |-- dashboardData.js

// _components and _lib do not create public URLs.

// Common uses:
// - Internal components.
// - Helper functions.
// - Database utilities.
// - Route-specific logic.
// - Internal files.

// DIFFERENCE:

// (folder):
// Organizes routes without changing URLs.

// _folder:
// Keeps internal files out of routing.

// 3. PARALLEL ROUTES - @SLOT

// Parallel Routes allow multiple route sections to render simultaneously inside the same layout.

// Common uses:

// 1. Dashboards.
// 2. Analytics.
// 3. Multiple feeds.
// 4. Independent loading sections.
// 5. Conditional sections.
// 6. Complex admin interfaces.

// Created using @folder.

// Example structure:

// app/
// |
// |-- dashboard/
//     |
//     |-- layout.js
//     |-- page.js
//     |
//     |-- @analytics/
//     |   |-- page.js
//     |
//     |-- @team/
//         |-- page.js

// app/dashboard/layout.js

// export default function DashboardLayout({
//     children,
//     analytics,
//     team
// }) {
//
//     return (
//         <div>
//
//             <h1>Dashboard</h1>
//
//             <main>{children}</main>
//
//             <section>{analytics}</section>
//
//             <section>{team}</section>
//
//         </div>
//     );
// }

// EXPLANATION:

// children:
// Main dashboard content.

// analytics:
// Content from @analytics.

// team:
// Content from @team.

// All sections can render together.

// IMPORTANT:
// @analytics and @team are slots.
// They do not become URL segments.

// DEFAULT.JS

// Sometimes a slot does not have a matching page.

// Use default.js to provide fallback content.

// Example:

// app/dashboard/@analytics/default.js

// export default function Default() {
//     return null;
// }

// default.js is especially important when a slot has no matching route during a full page load.

// You can return: null
// A fallback component notFound()

// ADVANTAGES

// Independent sections can have their own:
// - Loading UI.
// - Error boundaries.
// - Navigation state.
// - Route content.

// Useful for large dashboards and social applications.

// 4. INTERCEPTING ROUTES - (.) FOLDER

// Intercepting Routes allow one route to appear inside another route's current layout.

// Example:

// You are browsing an image gallery.

// You click an image.

// Instead of leaving the gallery, the image opens inside a modal.

// The URL changes.

// But the gallery remains visible behind the modal.

// If someone directly opens the same image URL, the complete image page appears.

// This is called route interception.

// INTERCEPTING SYMBOLS:

// (.)folder:
// Intercepts a route at the same URL segment level.

// (..)folder:
// Intercepts a route one URL segment above.

// (..)(..)folder:
// Intercepts a route two URL segments above.

// (...)folder:
// Intercepts a route from the application root.

// IMPORTANT:

// These symbols count URL segments, not simply physical folder depth.

// EXAMPLE - IMAGE MODAL

// Folder structure:

// app/
// |
// |-- layout.js
// |
// |-- feed/
// |   |-- page.js
// |
// |-- photo/
// |   |-- [id]/
// |       |-- page.js
// |
// |-- @modal/
//     |-- default.js
//     |
//     |-- (.)photo/
//         |-- [id]/
//             |-- page.js

// FULL IMAGE PAGE:

// app/photo/[id]/page.js

// export default async function PhotoPage({ params }) {
//
//     const { id } = await params;
//
//     return <h1>Full Image Page: {id}</h1>;
// }

// MODAL PAGE:

// app/@modal/(.)photo/[id]/page.js

// export default async function PhotoModal({ params }) {
//
//     const { id } = await params;
//
//     return (
//         <div className="modal">
//             <h2>Image Preview: {id}</h2>
//         </div>
//     );
// }

// DEFAULT MODAL:

// app/@modal/default.js

// export default function Default() {
//     return null;
// }

// ROOT LAYOUT:

// app/layout.js

// export default function RootLayout({ children, modal }) {
//
//     return (
//         <html lang="en">
//             <body>
//                 {children}
//                 {modal}
//             </body>
//         </html>
//     );
// }

// RESULT:

// Client-side navigation:
// Opens image inside the modal.

// Direct URL navigation:
// Opens the complete image page.

// IMPORTANT:

// Intercepting Routes are commonly combined with Parallel Routes.

// 5. REQUEST INTERCEPTION - PROXY.JS

// In Next.js 16:
// Middleware has been renamed to Proxy.

// Old file:
// middleware.js

// Current file:
// proxy.js

// Proxy executes before a request is completed.

// It can:
// 1. Redirect users.
// 2. Rewrite URLs.
// 3. Modify request headers.
// 4. Modify response headers.
// 5. Respond directly.
// 6. Perform lightweight authentication checks.
// 7. Handle locale-based routing.

// FILE LOCATION:

// proxy.js

// Or:

// src/proxy.js

// Example:

// import { NextResponse } from "next/server";

// export function proxy(request) {
//
//     const pathname = request.nextUrl.pathname;
//
//     if (pathname === "/old-page") {
//
//         return NextResponse.redirect(
//             new URL("/new-page", request.url)
//         );
//
//     }
//
//     return NextResponse.next();
// }

// A. REDIRECT

// Redirect sends the browser to another URL.

// Example:

// /old-page -> /new-page

// return NextResponse.redirect(
//     new URL("/new-page", request.url)
// );

// Browser URL changes.

// B. REWRITE

// Rewrite displays another route without changing the URL visible in the browser.

// Browser URL:
// /offers

// Actual destination:
// /campaign

// return NextResponse.rewrite(
//     new URL("/campaign", request.url)
// );

// Browser still displays:
// /offers

// C. MODIFY REQUEST HEADERS

// Example:

// const requestHeaders = new Headers(request.headers);

// requestHeaders.set(
//     "x-current-path",
//     request.nextUrl.pathname
// );

// return NextResponse.next({
//
//     request: {
//         headers: requestHeaders
//     }
//
// });

// This forwards modified request headers to downstream application code.

// D. MODIFY RESPONSE HEADERS

// Example:

// const response = NextResponse.next();

// response.headers.set(
//     "x-custom-header",
//     "Next.js Application"
// );

// return response;
// These headers are sent in the outgoing response.

// E. MATCHER

// matcher determines which routes Proxy handles.

// export const config = {
//
//     matcher: [
//         "/dashboard/:path*",
//         "/admin/:path*"
//     ]
//
// };

// Proxy handles:
// /dashboard
// /dashboard/settings
// /admin
// /admin/users

// IMPORTANT:

// Do not unnecessarily run Proxy for every static asset.

// IMPORTANT NEXT.JS 16 RULES:

// 1. Use proxy.js or proxy.ts.
// 2. Only one main Proxy file is supported.
// 3. Move reusable logic into separate imported modules.
// 4. Proxy uses the Node.js runtime.
// 5. Do not perform slow database operations inside Proxy.
// 6. Do not treat Proxy as your only authorization layer.
// 7. For simple redirects, next.config.ts can be sufficient.

// Proxy is useful for early routing decisions, not complete security enforcement.

// 6. AUTHENTICATION

// Authentication means verifying WHO the user is.

// Examples:

// Login.
// Registration.
// Password verification.
// OTP verification.
// Google login.
// GitHub login.

// Example:

// User enters:
// Email: john@example.com
// Password: ********

// Server verifies the credentials.

// If valid:
// User becomes authenticated.

// AUTHENTICATION vs AUTHORIZATION:

// Authentication:
// Who are you?

// Authorization:
// What are you allowed to do?

// AUTHENTICATION FLOW

// 1. User enters email and password.

// 2. Server receives credentials.

// 3. Server validates input.

// 4. Server finds the user in the database.

// 5. Server verifies the password hash.

// 6. Server creates a session.

// 7. Server sends a secure session cookie.

// 8. Browser stores the cookie.

// 9. Future requests automatically send the cookie when its domain, path and security rules match.

// 10. Server verifies the session.

// 11. User gets authenticated access.

// PASSWORD HASHING

// Never store passwords as plain text.

// Use a password hashing library.

// Common options:
// Argon2id.
// bcrypt.

// Registration:

// const hashedPassword = await bcrypt.hash(password, 12);

// Store hashedPassword in the database.

// Login:

// const isValid = await bcrypt.compare(
//     enteredPassword,
//     storedPasswordHash
// );

// if (!isValid) {
//     throw new Error("Invalid credentials");
// }

// HASHING vs ENCRYPTION:

// Hashing:
// One-way transformation.

// Encryption:
// Reversible transformation using a key.

// Never save the original password.

// Do not create your own password hashing algorithm.

// SESSION MANAGEMENT

// A session maintains authenticated state across multiple requests.

// TWO COMMON APPROACHES:

// 1. Database Sessions.
// 2. Stateless Signed or Encrypted Sessions.

// DATABASE SESSION:

// Browser stores a session identifier.

// Server checks the session in the database.

// Advantages:
// - Sessions can be revoked.
// - Logout can invalidate a session.
// - Multiple-device session management is easier.

// STATELESS SESSION:

// Stores signed or encrypted session information in a cookie.

// Advantages:
// - Can reduce database lookups.
// - Useful in distributed applications.

// IMPORTANT:

// Stateless does not mean the session can never be revoked.

// Revocation may require expiration, token rotation, a denylist or another server-side mechanism.

// SECURE SESSION COOKIE

// Common cookie options:

// httpOnly: true

// Prevents browser JavaScript from reading the cookie.

// secure: true

// Sends cookie over HTTPS connections.

// sameSite: "lax"

// Helps reduce certain cross-site request risks.

// path: "/"

// Makes cookie available across the application.

// maxAge:

// Controls cookie lifetime.

// Example:

// import { cookies } from "next/headers";

// export async function createSessionCookie(token) {
//
//     const cookieStore = await cookies();
//
//     cookieStore.set("session", token, {
//
//         httpOnly: true,
//
//         secure: process.env.NODE_ENV === "production",
//
//         sameSite: "lax",
//
//         path: "/",
//
//         maxAge: 60 * 60 * 24 * 7
//
//     });
// }

// IMPORTANT:

// Use an appropriately generated session token.

// For database sessions:
// Prefer a random opaque session token.

// Store a hash of the session token in the database when implementing your own session system.

// LOGOUT

// Logout means invalidating the user's session.

// Example:

// import { cookies } from "next/headers";

// export async function logout() {
//
//     const cookieStore = await cookies();
//
//     cookieStore.delete("session");
//
//     // Also invalidate the database session
//     // if using database-based sessions.
// }

// AUTHENTICATION LIBRARIES

// Common authentication solutions:

// Auth.js.
// Better Auth.
// Clerk.

// They can help with:

// Login.
// Registration.
// OAuth.
// Session management.
// Account management.
// Password recovery.

// For production:
// Prefer a maintained authentication solution unless you have a specific reason to build authentication yourself.

// 7. AUTHORIZATION AND RBAC

// Authorization checks WHAT a user can access.

// RBAC = Role-Based Access Control.

// Roles determine permissions.

// EXAMPLE:

// ADMIN:
// Can manage the entire application.

// MANAGER:
// Can manage products and orders.

// STAFF:
// Can manage assigned tasks.

// USER:
// Can browse and purchase products.

// ROLE EXAMPLE

// Example user object:

// const user = {
//
//     id: "101",
//
//     name: "John",
//
//     email: "john@example.com",
//
//     role: "admin"
//
// };

// ROLE CHECKING

// function hasRole(user, allowedRoles) {
//
//     return allowedRoles.includes(user.role);
//
// }

// const allowedRoles = ["admin", "manager"];

// const result = hasRole(user, allowedRoles);

// result = true;

// PERMISSION-BASED ACCESS

// Large applications should consider checking individual permissions instead of only roles.

// Example:

// admin:
// - create_product
// - update_product
// - delete_product
// - manage_users

// manager:
// - create_product
// - update_product
// - manage_orders

// user:
// - view_product
// - create_order

// This provides more flexibility.

// ROLE CHECK IN SERVER COMPONENT

// import { redirect } from "next/navigation";

// import { requireUser } from "@/lib/dal";

// export default async function AdminPage() {
//
//     const user = await requireUser();
//
//     if (user.role !== "admin") {
//
//         redirect("/unauthorized");
//
//     }
//
//     return <h1>Admin Dashboard</h1>;
// }

// IMPORTANT:
// Hiding the admin button in the frontend is not security.
// Always check authorization on the server.
// Every sensitive operation must verify permissions.

// 8. DATA ACCESS LAYER - DAL

// DAL = Data Access Layer.

// It centralizes access to application data.

// It can handle:

// 1. Database queries.
// 2. Authentication.
// 3. Authorization.
// 4. Data filtering.
// 5. Returning safe data.
// 6. Resource ownership checks.

// WHY USE DAL?

// Without DAL:
// Every page or action may repeat database logic and authorization checks.

// With DAL:
// Common security and data logic stays centralized.

// Example architecture:

// lib/
// |
// |-- database.js
// |-- session.js
// |-- auth.js
// |-- dal.js

// SERVER-ONLY MODULE

// import "server-only";

// server-only prevents accidental imports of sensitive modules into Client Components.

// Example:

// lib/session.js

// import "server-only";

// import { cookies } from "next/headers";

// export async function getSession() {
//
//     const cookieStore = await cookies();
//
//     const token = cookieStore.get("session")?.value;
//
//     if (!token) return null;
//
//     // Verify token or look up database session.
//     const session = await verifySessionToken(token);
//
//     return session;
// }

// PROTECT DATA ACCESS

// lib/dal.js

// import "server-only";

// export async function requireAdmin() {
//
//     const session = await getSession();
//
//     if (!session) {
//
//         throw new Error("Unauthenticated");
//
//     }
//
//     const user = await db.user.findUnique({
//
//         where: { id: session.userId },
//
//         select: {
//             id: true,
//             role: true
//         }
//
//     });
//
//     if (!user || user.role !== "admin") {
//
//         throw new Error("Forbidden");
//
//     }
//
//     return user;
// }

// This function checks:
// Authentication.
// User existence.
// Authorization.

// Use appropriate redirects or error responses at the presentation/API boundary.

// IMPORTANT:
// DAL functions must verify access based on trusted server-side session information.
// Do not trust user IDs or roles from the browser.

// 9. DATA TRANSFER OBJECT - DTO

// DTO = Data Transfer Object.

// It controls what data is returned from the server to the frontend.

// Example database user:

// const user = {
//
//     id: 101,
//
//     name: "John",
//
//     email: "john@example.com",
//
//     passwordHash: "SECRET_HASH",
//
//     resetToken: "SECRET",
//
//     role: "user"
//
// };

// We should not return sensitive fields.

// Create a DTO:

// function toUserDTO(user) {
//
//     return {
//
//         id: user.id,
//
//         name: user.name,
//
//         email: user.email,
//
//         role: user.role
//
//     };
//
// }

// Now:
// passwordHash is excluded.
// resetToken is excluded.

// WHY USE DTO?

// 1. Prevent accidental data exposure.
// 2. Control API responses.
// 3. Keep frontend data predictable.
// 4. Separate database structure from UI requirements.

// DAL + DTO = Better data security and organization.

// 10. SERVER ACTION SECURITY

// Server Actions run on the server.

// But they are not automatically secure.

// Treat each Server Action as a public-facing server operation that requires validation.

// Every sensitive Server Action should check:

// 1. Authentication.
// 2. Authorization.
// 3. Input validation.
// 4. Resource ownership.
// 5. Business rules.
// 6. Error handling.

// Example:

// "use server";

// export async function deleteProduct(formData) {
//
//     const admin = await requireAdmin();
//
//     const productId = formData.get("productId");
//
//     if (!productId) {
//
//         return {
//             error: "Product ID required"
//         };
//
//     }
//
//     // Verify the product exists.
//     // Verify admin permissions.
//     // Perform deletion.
//
//     await db.product.delete({
//
//         where: { id: productId }
//
//     });
//
//     return {
//         success: true
//     };
// }

// IMPORTANT:

// Do not trust:
// - Hidden form fields.
// - Client-side role values.
// - User-submitted IDs.
// - Client-side validation alone.

// Verify everything important on the server.

// 11. ROUTE HANDLER SECURITY

// Route Handlers are HTTP API endpoints.

// They need the same security checks as Express APIs.

// Example:

// app/api/products/route.js

// import { NextResponse } from "next/server";

// export async function POST(request) {
//
//     const user = await getCurrentUser();
//
//     if (!user) {
//
//         return NextResponse.json(
//             { message: "Unauthorized" },
//             { status: 401 }
//         );
//
//     }
//
//     if (user.role !== "admin") {
//
//         return NextResponse.json(
//             { message: "Forbidden" },
//             { status: 403 }
//         );
//
//     }
//
//     const body = await request.json();
//
//     // Validate input.
//     // Save product.
//     // Return safe response.
//
//     return NextResponse.json(
//         { message: "Product created" },
//         { status: 201 }
//     );
// }

// IMPORTANT STATUS CODES:

// 200 = Success.
// 201 = Created.
// 400 = Bad Request.
// 401 = Unauthorized.
// 403 = Forbidden.
// 404 = Not Found.
// 409 = Conflict.
// 422 = Unprocessable Content.
// 429 = Too Many Requests.
// 500 = Internal Server Error.

// 401:
// User is not authenticated.

// 403:
// User is authenticated but does not have permission.

// 12. SECURITY - IMPORTANT WEB SECURITY CONCEPTS

// A. INPUT VALIDATION

// Validate every user input on the server.

// Libraries:

// Zod.
// Joi.
// Yup.

// Example using Zod:

// import { z } from "zod";

// const productSchema = z.object({
//
//     name: z.string().min(2).max(100),
//
//     price: z.number().positive(),
//
//     stock: z.number().int().min(0)
//
// });

// const result = productSchema.safeParse(data);

// if (!result.success) {
//
//     return {
//         error: "Invalid product information"
//     };
//
// }

// B. XSS - CROSS-SITE SCRIPTING

// XSS means injecting malicious JavaScript into a webpage viewed by another user.

// Example dangerous code:

// <script>alert("Hacked")</script>

// React escapes ordinary text by default.

// However:
// Avoid unsafe use of dangerouslySetInnerHTML.

// Sanitize untrusted HTML before rendering.

// C. CSRF - CROSS-SITE REQUEST FORGERY

// CSRF tricks a user's browser into sending
// an unwanted authenticated request.

// Protection methods:

// SameSite cookies.
// Origin validation.
// CSRF tokens where required.
// Proper HTTP methods.
// Additional server-side checks.

// IMPORTANT:

// Server Actions have built-in Origin/Host checks.

// Custom Route Handlers still need appropriate protection for cookie-authenticated state-changing requests.

// D. SQL / NOSQL INJECTION

// Injection happens when untrusted user input changes the meaning of a database query.

// Avoid building queries using string concatenation.

// Use safe query APIs.

// Validate user input.

// Never assume NoSQL databases are automatically protected from injection.

// E. RATE LIMITING

// Rate limiting restricts how many requests a user can make in a specified period.

// Example:

// Maximum 5 login attempts in 1 minute.

// Useful for:

// Login.
// OTP verification.
// Password recovery.
// Contact forms.
// Public APIs.

// Common approaches:

// In-memory rate limiter.
// Redis-based rate limiter.
// Managed rate-limiting services.

// IMPORTANT:

// In-memory rate limits may not work correctly across multiple server instances.

// Use shared storage in distributed production systems.

// F. CONTENT SECURITY POLICY - CSP

// CSP restricts which resources the browser is allowed to load or execute.

// It helps reduce risks from:

// XSS.
// Malicious scripts.
// Unauthorized content loading.

// Common directives:

// default-src.
// script-src.
// style-src.
// img-src.
// font-src.
// connect-src.
// frame-ancestors.

// CSP can use:
// Nonces.
// Hashes.
// Explicit source allowlists.

// Start with report-only mode while testing a policy before enforcing it.

// G. SECURITY HEADERS

// Important headers:

// Content-Security-Policy.
// Strict-Transport-Security.
// X-Content-Type-Options.
// Referrer-Policy.
// Permissions-Policy.

// H. CORS

// CORS = Cross-Origin Resource Sharing.

// It controls whether a browser allows frontend JavaScript from one origin to access another origin.

// Example:

// Frontend:
// https://frontend.example.com

// Backend:
// https://api.example.com

// Configure permitted origins and methods.

// IMPORTANT:

// CORS is not authentication.

// CORS does not stop non-browser clients from calling your API.

// I. FILE UPLOAD SECURITY

// Validate:

// File size.
// MIME type.
// Actual file content.
// File extension.
// User permissions.

// Do not trust user-supplied filenames.

// Use generated filenames.

// Store files in controlled storage.

// Consider direct uploads using signed URLs for large files.

// J. WEBHOOK SECURITY

// Webhooks are HTTP requests sent by external services.

// Examples:

// Payment gateway.
// Email provider.
// Booking system.
// Shipping service.

// Verify webhook signatures.

// Check timestamps and replay protection.

// Handle duplicate events safely.

// Use idempotency where appropriate.

// K. DEPENDENCY SECURITY

// Keep packages updated.

// Review vulnerabilities.

// Remove unused dependencies.

// Avoid installing unknown packages.

// Commands:

// npm audit
// npm audit fix

// Review changes before applying fixes.

// IMPORTANT:

// Security is not one feature.
// It is a combination of authentication, authorization, validation, safe data handling,
// monitoring and secure deployment.

// 13. ENVIRONMENT VARIABLES

// Environment variables store configuration outside application source code.

// Common uses:

// Database URL.
// JWT secret.
// SMTP password.
// Payment gateway secret.
// External API keys.

// Example .env.local:

// DATABASE_URL=mongodb://localhost:27017/myapp

// JWT_SECRET=your-long-random-secret

// SMTP_PASSWORD=your-secret-password

// NEXT_PUBLIC_API_URL=https://example.com/api

// SERVER-ONLY VARIABLES

// Examples:

// DATABASE_URL
// JWT_SECRET
// SMTP_PASSWORD
// PAYMENT_SECRET_KEY

// Access:

// process.env.DATABASE_URL

// These should remain on the server.

// PUBLIC VARIABLES

// Prefix:

// NEXT_PUBLIC_

// Example:

// NEXT_PUBLIC_API_URL=https://example.com/api

// Access:

// process.env.NEXT_PUBLIC_API_URL

// These values can be exposed in browser JavaScript.

// Suitable for:

// Public API URLs.
// Public analytics IDs.
// Public map keys where designed to be public.

// NEVER USE:

// NEXT_PUBLIC_DATABASE_PASSWORD
// NEXT_PUBLIC_JWT_SECRET
// NEXT_PUBLIC_PAYMENT_SECRET

// Because these values become publicly accessible.

// IMPORTANT:

// NEXT_PUBLIC_ variables are generally inlined into client bundles at build time.

// Changing them after building does not automatically change the existing client bundle.

// ENVIRONMENT FILES

// .env
// .env.local
// .env.development
// .env.production
// .env.test

// Keep secret environment files out of Git.

// Use .env.example with variable names but without actual secret values.

// Validate required environment variables at startup using a validation library such as Zod.

// SERVER-ONLY MODULE

// lib/database.js

// import "server-only";

// import mongoose from "mongoose";

// This prevents accidental imports into Client Components.

// IMPORTANT:

// Never expose secrets through:
// - NEXT_PUBLIC_
// - Client Component props.
// - API responses.
// - Browser console logs.
// - Public GitHub repositories.

// 14. IMAGE OPTIMIZATION - NEXT/IMAGE

// Next.js provides the Image component.

// Import:

// import Image from "next/image";

// It helps optimize images.

// Benefits:

// 1. Responsive image delivery.
// 2. Automatic image optimization.
// 3. Lazy loading by default in common cases.
// 4. Reduced layout shifting.
// 5. Modern image formats when supported.

// BASIC IMAGE

// import Image from "next/image";

// export default function Product() {
//
//     return (
//
//         <Image
//             src="/product.jpg"
//             alt="Product Image"
//             width={500}
//             height={400}
//         />
//
//     );
//
// }

// width and height help Next.js determine the image's aspect ratio.

// FILL PROPERTY

// fill makes an image fill its parent container.

// Example:

// <div className="relative h-80 w-full">
//
//     <Image
//         src="/banner.jpg"
//         alt="Website Banner"
//         fill
//         className="object-cover"
//         sizes="100vw"
//     />
//
// </div>

// Parent container should have positioning, usually position: relative.

// REMOTE IMAGES

// Example:

// <Image
//     src="https://images.example.com/product.jpg"
//     alt="Product"
//     width={500}
//     height={400}
// />

// External image sources must be configured.

// next.config.ts:

// const nextConfig = {
//
//     images: {
//
//         remotePatterns: [
//
//             {
//                 protocol: "https",
//
//                 hostname: "images.example.com",
//
//                 pathname: "/products/**"
//
//             }
//
//         ]
//
//     }
//
// };

// export default nextConfig;

// Only allow trusted external image sources.

// SIZES PROPERTY

// sizes tells the browser how much space an image is expected to occupy.

// Example:

// <Image
//     src="/banner.jpg"
//     alt="Banner"
//     fill
//     sizes="(max-width: 768px) 100vw, 50vw"
// />

// It helps the browser select an appropriate image size.

// PRELOAD

// preload can preload a critical image.

// Example:

// <Image
//     src="/hero.jpg"
//     alt="Homepage Hero"
//     width={1200}
//     height={600}
//     preload
// />

// Use for a known important LCP image.

// Do not preload every image.

// In current Next.js versions:
// preload is the preferred replacement for the old priority prop.

// IMPORTANT:

// Always use meaningful alt text.

// Use sizes for responsive images.

// Use width/height or fill correctly.

// Avoid unnecessary unoptimized images.

// 15. FONT OPTIMIZATION - NEXT/FONT

// Next.js provides next/font.

// It optimizes and self-hosts fonts.

// Benefits:

// 1. Reduces external font requests.
// 2. Improves font loading.
// 3. Reduces layout shifting.
// 4. Supports Google Fonts.
// 5. Supports local fonts.

// GOOGLE FONTS

// app/layout.js

// import { Inter } from "next/font/google";

// const inter = Inter({
//
//     subsets: ["latin"],
//
//     display: "swap"
//
// });

// export default function RootLayout({ children }) {
//
//     return (
//
//         <html lang="en">
//
//             <body className={inter.className}>
//                 {children}
//             </body>
//
//         </html>
//
//     );
//
// }

// LOCAL FONTS

// import localFont from "next/font/local";

// const myFont = localFont({
//
//     src: "./fonts/myfont.woff2",
//
//     display: "swap"
//
// });

// export default function RootLayout({ children }) {
//
//     return (
//
//         <html lang="en">
//
//             <body className={myFont.className}>
//                 {children}
//             </body>
//
//         </html>
//
//     );
//
// }

// Google fonts are downloaded during build and hosted with the application.

// Local fonts are useful when you own or have permission to use font files.

// 16. SCRIPT OPTIMIZATION - NEXT/SCRIPT

// Next.js provides the Script component.

// Import:

// import Script from "next/script";

// It manages third-party script loading.

// Common uses:

// Google Analytics.
// Google Tag Manager.
// Chat widgets.
// Tracking scripts.
// External integrations.

// SCRIPT LOADING STRATEGIES

// A. beforeInteractive

// Loads critical scripts before normal hydration.

// Example:

// <Script
//     src="https://example.com/script.js"
//     strategy="beforeInteractive"
// />

// Place inside the root layout.

// Use only when a script is genuinely critical.

// B. afterInteractive

// Loads after some page hydration has occurred.

// Example:

// <Script
//     src="https://example.com/analytics.js"
//     strategy="afterInteractive"
// />

// Suitable for analytics and tag managers.

// This is the default strategy.

// C. lazyOnload

// Loads during browser idle time.

// Example:

// <Script
//     src="https://example.com/chat.js"
//     strategy="lazyOnload"
// />

// Suitable for non-critical chat widgets.

// D. worker

// A worker strategy exists as an experimental option in some Next.js configurations.

// Do not depend on it for normal App Router projects.

// IMPORTANT:

// Avoid loading unnecessary third-party scripts.

// They can affect performance and privacy.

// 17. DYNAMIC IMPORTS AND LAZY LOADING

// Lazy loading means loading components or libraries only when they are required.

// Benefits:

// 1. Smaller initial JavaScript bundle.
// 2. Faster page loading.
// 3. Less unnecessary JavaScript.
// 4. Better performance.

// Next.js provides:

// next/dynamic

// A. DYNAMIC COMPONENT IMPORT

// "use client";

// import dynamic from "next/dynamic";

// const Chart = dynamic(
//
//     () => import("./Chart"),
//
//     {
//         loading: () => <p>Loading chart...</p>
//     }
//
// );

// export default function Dashboard() {
//
//     return (
//         <div>
//             <h1>Dashboard</h1>
//             <Chart />
//         </div>
//     );
// }

// Chart can be loaded in a separate chunk.

// B. CONDITIONAL LAZY LOADING

// "use client";

// import { useState } from "react";

// import dynamic from "next/dynamic";

// const Editor = dynamic(
//     () => import("./Editor"),
//     {
//         loading: () => <p>Loading editor...</p>
//     }
// );

// export default function Page() {
//
//     const [showEditor, setShowEditor] = useState(false);
//
//     return (
//         <div>
//             <button onClick={() => setShowEditor(true)}>
//                 Open Editor
//             </button>
//
//             {showEditor && <Editor />}
//         </div>
//     );
// }

// C. BROWSER-ONLY COMPONENTS

// Some libraries require browser APIs.

// Examples:

// Maps.
// Canvas.
// Certain chart libraries.
// Browser-based editors.

// They may use:
// window.
// document.
// localStorage.

// Example:

// "use client";

// import dynamic from "next/dynamic";

// const Map = dynamic(
//
//     () => import("./Map"),
//
//     {
//         ssr: false,
//         loading: () => <p>Loading map...</p>
//     }
//
// );

// export default function MapPage() {
//
//     return <Map />;
//
// }

// IMPORTANT:

// ssr: false disables server rendering for that component.

// Use ssr: false from a Client Component, not directly from a Server Component.

// D. DYNAMIC LIBRARY IMPORT

// Example:

// async function loadLibrary() {
//
//     const Fuse = (await import("fuse.js")).default;
//
//     const fuse = new Fuse(products);
//
//     return fuse;
//
// }

// The library is loaded when needed.

// Useful for large libraries that are not required during initial page loading.

// 18. REACT COMPILER

// React Compiler automatically optimizes many React rendering patterns.

// Traditionally, developers used:

// useMemo()
// useCallback()
// React.memo()

// to reduce unnecessary calculations and component renders.

// React Compiler can perform many optimizations automatically.

// INSTALLATION
// npm install -D babel-plugin-react-compiler

// CONFIGURATION

// next.config.ts

// const nextConfig = {
//
//     reactCompiler: true
//
// };

// export default nextConfig;

// React Compiler support is stable in Next.js 16.

// EXAMPLE

// import { useState } from "react";

// export default function Counter() {
//
//     const [count, setCount] = useState(0);
//
//     const doubled = count * 2;
//
//     return (
//
//         <div>
//
//             <p>Count: {count}</p>
//
//             <p>Doubled: {doubled}</p>
//
//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//
//         </div>
//
//     );
// }

// Compiler can optimize many component calculations and rendering patterns.

// IMPORTANT:

// Still understand:
// - React rendering.
// - State management.
// - Props.
// - Effects.
// - Dependencies.
// - Reconciliation.

// React Compiler does not fix incorrect application logic.

// 19. BUNDLE ANALYZER

// Bundle Analyzer helps identify what makes the application large.

// A bundle contains:
// JavaScript.
// CSS.
// Dependencies.
// Libraries.
// Application code.

// Large bundles can cause:
// Slow loading.
// More JavaScript execution.
// Poor performance.

// It helps identify:

// 1. Large dependencies.
// 2. Duplicate packages.
// 3. Unnecessary imports.
// 4. Heavy client libraries.
// 5. Opportunities for lazy loading.

// NEXT.JS 16.1+ TURBOPACK ANALYZER

// Run:

// npx next analyze

// This opens an interactive bundle analysis interface.

// You can inspect:

// Route-specific bundles.
// Client modules.
// Server modules.
// JavaScript sizes.
// CSS sizes.
// Import chains.

// To save an analysis:

// npx next analyze --output

// Current Next.js releases use the next analyze command.

// Earlier 16.x releases may use:

// npx next experimental-analyze

// WEBPACK ANALYZER

// For Webpack-based builds,
// @next/bundle-analyzer is another option.

// Install:

// npm install -D @next/bundle-analyzer

// Configure according to your Next.js configuration format.

// IMPORTANT:

// Do not install an analyzer just to guess performance.

// First measure the application.

// Then optimize the largest problem areas.

// 20. STATIC METADATA

// Metadata describes a webpage to:

// Search engines.
// Social platforms.
// Browsers.

// Common metadata:

// Title.
// Description.
// Keywords.
// Open Graph.
// Icons.
// Canonical URL.
// Robots instructions.

// Next.js provides the Metadata API.

// STATIC METADATA

// app/about/page.js

// export const metadata = {
//
//     title: "About Us",
//
//     description: "Learn more about our company."
//
// };

// export default function AboutPage() {
//
//     return <h1>About Us</h1>;
//
// }

// Next.js generates the relevant HTML metadata.

// ROOT METADATA

// app/layout.js

// export const metadata = {
//
//     title: {
//
//         default: "My Website",
//
//         template: "%s | My Website"
//
//     },
//
//     description: "Welcome to my website.",
//
//     metadataBase: new URL("https://example.com"),
//
//     openGraph: {
//
//         title: "My Website",
//
//         description: "Welcome to my website.",
//
//         siteName: "My Website",
//
//         type: "website"
//
//     },
//
//     robots: {
//
//         index: true,
//
//         follow: true
//
//     }
//
// };

// default:
// Default page title.

// template:
// Automatically appends a title suffix.

// metadataBase:
// Base URL for resolving relative metadata URLs.

// openGraph:
// Controls social sharing information.

// robots:
// Gives search engine indexing instructions.

// IMPORTANT:

// metadata and generateMetadata are supported in Server Components.

// Do not export both from the same route segment.

// 21. DYNAMIC METADATA - generateMetadata()

// Sometimes pages need different metadata depending on the route or database information.

// Example URLs:

// /blog/react
// /blog/nextjs
// /blog/nodejs

// Each page should have its own title.

// Use generateMetadata().

// app/blog/[slug]/page.js

// export async function generateMetadata({ params }) {
//
//     const { slug } = await params;
//
//     const post = await getPost(slug);
//
//     if (!post) {
//
//         return {
//             title: "Post Not Found"
//         };
//
//     }
//
//     return {
//
//         title: post.title,
//
//         description: post.description,
//
//         openGraph: {
//
//             title: post.title,
//
//             description: post.description,
//
//             images: [post.image]
//
//         }
//
//     };
//
// }

// export default async function BlogPage({ params }) {
//
//     const { slug } = await params;
//
//     const post = await getPost(slug);
//
//     return <h1>{post.title}</h1>;
// }

// EXPLANATION:

// generateMetadata() runs on the server.

// It can access:
// Dynamic params.
// External data.
// Database results.
// Parent metadata.

// IMPORTANT:

// Next.js 16 uses asynchronous params.

// Also:
// Avoid exposing private data through page metadata.

// 22. OPEN GRAPH - DYNAMIC OG IMAGES

// Open Graph controls how links appear when shared on social platforms.

// Examples:

// WhatsApp.
// Facebook.
// LinkedIn.
// X.

// Link preview may contain:

// Title.
// Description.
// Image.

// STATIC OG IMAGE:

// app/opengraph-image.jpg

// Next.js recognizes file-based metadata images.

// DYNAMIC OG IMAGE

// Next.js provides ImageResponse.

// Import:

// import { ImageResponse } from "next/og";

// Example:

// app/blog/[slug]/opengraph-image.js

// import { ImageResponse } from "next/og";

// export const alt = "Blog Preview";

// export const size = {
//
//     width: 1200,
//
//     height: 630
//
// };

// export const contentType = "image/png";

// export default async function Image({ params }) {
//
//     const { slug } = await params;
//
//     const post = await getPost(slug);
//
//     return new ImageResponse(
//
//         (
//
//             <div
//                 style={{
//                     background: "#ffffff",
//                     width: "100%",
//                     height: "100%",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     fontSize: 60
//                 }}
//             >
//                 {post.title}
//             </div>
//
//         ),
//
//         {
//             width: 1200,
//             height: 630
//         }
//
//     );
//
// }

// ImageResponse creates an image from JSX.

// Useful for automatically generating:
// Blog previews.
// Product previews.
// Article previews.
// Social sharing images.

// 23. SITEMAPS - sitemap.js

// A sitemap helps search engines discover pages on your website.

// Sitemap usually contains:

// URLs.
// Last modification dates.
// Other optional metadata.

// FILE:

// app/sitemap.js

// Example:

// export default async function sitemap() {
//
//     const posts = await getPosts();
//
//     return [
//
//         {
//
//             url: "https://example.com",
//
//             lastModified: new Date()
//
//         },
//
//         {
//
//             url: "https://example.com/about",
//
//             lastModified: new Date()
//
//         },
//
//         ...posts.map(post => ({
//
//             url: `https://example.com/blog/${post.slug}`,
//
//             lastModified: post.updatedAt
//
//         }))
//
//     ];
//
// }

// Generated URL:

// https://example.com/sitemap.xml

// Useful for:
// Blogs.
// E-commerce websites.
// Documentation.
// Large websites.

// IMPORTANT:

// A sitemap helps discovery.

// It does not guarantee indexing.

// 24. ROBOTS.TXT

// robots.txt gives crawling instructions to search engine bots.

// FILE:

// app/robots.js

// Example:

// export default function robots() {
//
//     return {
//
//         rules: {
//
//             userAgent: "*",
//
//             allow: "/",
//
//             disallow: [
//
//                 "/admin/",
//
//                 "/private/"
//
//             ]
//
//         },
//
//         sitemap: "https://example.com/sitemap.xml"
//
//     };
//
// }

// Generated URL:

// https://example.com/robots.txt

// userAgent:
// Which crawler the rule applies to.

// allow:
// Paths that crawlers may access.

// disallow:
// Paths crawlers should avoid.

// sitemap:
// Sitemap location.

// IMPORTANT:

// robots.txt is NOT a security mechanism.

// It does not prevent users from visiting private URLs.

// Protect private pages with authentication and authorization.

// 25. CANONICAL URL AND HREFLANG

// A canonical URL tells search engines which URL is the preferred version of a page.

// Useful when multiple URLs display similar content.

// Example:

// https://example.com/products/mobile
// https://example.com/products/mobile?sort=price

// You may want one preferred canonical URL.

// Example:

// export const metadata = {
//
//     alternates: {
//
//         canonical: "/products/mobile"
//
//     }
//
// };

// HREFLANG:

// hreflang indicates alternative language versions of a page.

// Example:

// export const metadata = {
//
//     alternates: {
//
//         languages: {
//
//             "en-IN": "/en/products",
//
//             "hi-IN": "/hi/products",
//
//             "fr-FR": "/fr/products"
//
//         }
//
//     }
//
// };

// Useful for international SEO.

// 26. STRUCTURED DATA - JSON-LD

// Structured data provides search engines with extra information about webpage content.

// Common schemas:

// Product.
// Organization.
// Article.
// BreadcrumbList.
// LocalBusiness.
// Event.

// Example Product JSON-LD:

// const productSchema = {
//
//     "@context": "https://schema.org",
//
//     "@type": "Product",
//
//     name: "Safari Package",
//
//     description: "A wildlife safari experience.",
//
//     offers: {
//
//         "@type": "Offer",
//
//         price: "5000",
//
//         priceCurrency: "INR"
//
//     }
//
// };

// It can be added as JSON-LD in a page.

// IMPORTANT:

// Validate structured data before deployment.

// Do not insert untrusted content directly into a script tag.

// Properly serialize and safely handle special characters.

// 27. INTERNATIONALIZATION - i18n

// i18n = Internationalization.

// It means making applications support multiple languages and regional formats.

// Example:

// English:
// Welcome.

// Hindi:
// स्वागत है।

// French:
// Bienvenue.

// Common requirements:

// 1. Multiple languages.
// 2. Localized URLs.
// 3. Currency formatting.
// 4. Date formatting.
// 5. Translated content.
// 6. Regional preferences.

// LOCALIZED ROUTING

// Example structure:

// app/
// |
// |-- [locale]/
//     |-- layout.js
//     |-- page.js
//     |
//     |-- about/
//         |-- page.js

// URLs:

// /en
// /hi
// /fr

// /en/about
// /hi/about
// /fr/about

// [locale] represents the selected language.

// LOCALE CONFIGURATION

// lib/i18n.js

// export const locales = ["en", "hi", "fr"];

// export const defaultLocale = "en";

// VALIDATE LOCALE

// app/[locale]/layout.js

// import { notFound } from "next/navigation";

// import { locales } from "@/lib/i18n";

// export default async function LocaleLayout({
//     children,
//     params
// }) {
//
//     const { locale } = await params;
//
//     if (!locales.includes(locale)) {
//
//         notFound();
//
//     }
//
//     return (
//
//         <html lang={locale}>
//
//             <body>{children}</body>
//
//         </html>
//
//     );
//
// }

// TRANSLATION FILES

// messages/
// |
// |-- en.json
// |-- hi.json
// |-- fr.json

// en.json:

// {
//     "welcome": "Welcome",
//     "about": "About Us"
// }

// hi.json:

// {
//     "welcome": "स्वागत है",
//     "about": "हमारे बारे में"
// }

// Load the correct translation file
// based on the selected locale.

// LOCALE REDIRECTION THROUGH PROXY

// Proxy can help redirect users to a language-specific route.

// Example:

// proxy.js

// import { NextResponse } from "next/server";

// const locales = ["en", "hi"];

// const defaultLocale = "en";

// export function proxy(request) {
//
//     const pathname = request.nextUrl.pathname;
//
//     const hasLocale = locales.some(locale =>
//
//         pathname === `/${locale}` ||
//
//         pathname.startsWith(`/${locale}/`)
//
//     );
//
//     if (hasLocale) {
//
//         return NextResponse.next();
//
//     }
//
//     const language =
//         request.headers.get("accept-language") || "";
//
//     const selectedLocale =
//         language.toLowerCase().includes("hi")
//             ? "hi"
//             : defaultLocale;
//
//     const url = request.nextUrl.clone();
//
//     url.pathname = `/${selectedLocale}${pathname}`;
//
//     return NextResponse.redirect(url);
// }

// This is a simplified example.

// A production implementation should consider:
// - Language negotiation.
// - User preferences.
// - Existing locale cookies.
// - Supported languages.
// - Redirect loops.

// NEXT-INTL

// next-intl is a popular internationalization library.

// Install:

// npm install next-intl

// It provides:

// Translation management.
// Localized routing.
// Date formatting.
// Number formatting.
// Currency formatting.
// Language switching.

// Useful for multilingual applications.

// 28. GENERATESTATICPARAMS

// generateStaticParams() defines dynamic route values that Next.js can prerender.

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

// Next.js can prerender known blog routes.

// Example:

// /blog/react
// /blog/nextjs
// /blog/nodejs

// Useful for:
// Blog pages.
// Product pages.
// Documentation.
// Marketing pages.

// IMPORTANT:

// generateStaticParams() is a build-time route generation mechanism.

// It does not automatically mean that every future dynamic route is generated.

// Use the correct dynamicParams and caching behaviour for the application.

// 29. DATA ARCHITECTURE - SERVICE LAYER

// A Service Layer contains business logic.

// Example:

// Controller/UI:
// Receives user interaction.

// Service:
// Handles business rules.

// DAL:
// Handles secure data access.

// Database:
// Stores information.

// Example architecture:

// app/
//     products/
//         page.js

// services/
//     productService.js

// lib/
//     dal.js
//     database.js

// SERVICE EXAMPLE

// services/productService.js

// import "server-only";

// export async function createProduct(data) {
//
//     // Business rules:
//
//     if (data.price <= 0) {
//
//         throw new Error("Price must be positive");
//
//     }
//
//     // Save through the data access layer.
//
//     return await createProductInDatabase(data);
// }

// WHY USE A SERVICE LAYER?

// 1. Reusable business logic.
// 2. Easier testing.
// 3. Cleaner components.
// 4. Better maintainability.
// 5. Separation of responsibilities.

// IMPORTANT:

// A Service Layer and DAL have different purposes.

// Service:
// Business operations.

// DAL:
// Secure database access.

// 30. DATABASE CONNECTION POOLING

// Connection pooling means reusing database connections instead of creating a new connection for every request.

// Why is it important?

// Applications may receive many concurrent requests.

// Creating unlimited connections can overload the database.

// Connection pooling helps control this.

// Common concepts:

// Maximum pool size.
// Minimum pool size.
// Idle timeout.
// Connection reuse.
// Connection timeout.

// MongoDB example:

// Mongoose can cache a connection promise or reuse a connection in a long-running server process.

// IMPORTANT:

// Serverless environments may create multiple application instances.

// Use a suitable database connection strategy and provider connection limits.

// Do not create uncontrolled database connections on every component render.


// 31. BACKGROUND JOBS

// Background jobs handle work that should not block the main user request.

// Examples:

// Sending emails.
// Generating reports.
// Processing files.
// Sending booking reminders.
// Synchronizing external APIs.
// Large data exports.

// Example problem:

// User books a safari.

// Application must:
// 1. Save the booking.
// 2. Send confirmation email.
// 3. Generate a PDF.
// 4. Notify the admin.

// Sending everything synchronously may make the request slow.

// Background processing can move lengthy work into a separate worker system.

// Common approaches:

// Job queues.
// Redis-based queues.
// Managed background job platforms.
// Cloud task queues.

// IMPORTANT:

// Next.js after() can schedule work after a response or Server Action completes.

// But after() is not a durable job queue.

// For important jobs that must survive server restarts, use a reliable background job system.

// 32. AFTER() API

// Next.js provides after() for work that runs after the response has finished.

// Import:

// import { after } from "next/server";

// Example:

// import { after } from "next/server";

// export async function GET() {
//
//     after(async () => {
//
//         // Log information.
//         // Record analytics.
//         // Perform suitable non-critical work.
//
//     });
//
//     return Response.json({
//         message: "Success"
//     });
// }

// Useful for:
// Logging.
// Analytics.
// Non-critical tasks.

// IMPORTANT:

// Do not use after() as a replacement for durable background processing.

// Its execution depends on the hosting runtime and configured execution limits.

// 33. WEBHOOKS

// A webhook is an HTTP request sent by an external application when an event occurs.

// Examples:

// Payment successful.
// Payment failed.
// Order shipped.
// Booking confirmed.
// Subscription renewed.

// Example payment flow:

// 1. User makes a payment.

// 2. Payment gateway processes it.

// 3. Payment gateway sends a webhook.

// 4. Next.js receives the webhook.

// 5. Server verifies the signature.

// 6. Server updates the database.

// 7. User's order becomes paid.

// Example structure:

// app/api/webhooks/payment/route.js

// export async function POST(request) {
//
//     const body = await request.text();
//
//     const signature = request.headers.get("x-signature");
//
//     // Verify signature using the provider's SDK.
//
//     // Parse event only after proper verification.
//
//     // Check whether event was already processed.
//
//     // Update database.
//
//     return Response.json({
//         received: true
//     });
// }

// IMPORTANT:

// Always verify webhook signatures.

// Prevent replay attacks.

// Handle duplicate events safely.

// Use idempotency.

// Do not trust webhook data without verification.

// 34. INSTRUMENTATION AND MONITORING

// Instrumentation means collecting information about how your application behaves.

// It helps track:

// Errors.
// Slow requests.
// Database operations.
// External API calls.
// Performance.
// Application health.

// Next.js supports an instrumentation.js file.

// Example location:

// instrumentation.js

// export async function register() {
//
//     // Initialize monitoring or observability tools.
//
// }

// The register() function is called when the Next.js server starts.

// Common monitoring tools:

// OpenTelemetry.
// Sentry.
// Datadog.
// Other application monitoring services.

// LOGGING

// Common log levels:

// INFO:
// Normal application events.

// WARN:
// Potential problems.

// ERROR:
// Something failed.

// DEBUG:
// Detailed debugging information.

// Example:

// console.info("Booking created");

// console.warn("Payment pending");

// console.error("Database request failed");

// IMPORTANT:

// Never log:
// Passwords.
// Session tokens.
// API secrets.
// Sensitive personal information.

// ERROR MONITORING

// Track:
// API errors.
// Server exceptions.
// Failed database queries.
// Authentication problems.
// Slow requests.

// Production monitoring helps identify problems that do not appear during local development.

// 35. TESTING

// Testing verifies that the application behaves correctly.

// IMPORTANT TESTING TYPES:

// 1. Unit Testing.
// 2. Integration Testing.
// 3. End-to-End Testing.

// A. UNIT TESTING

// Tests a small individual function.

// Example:

// function add(a, b) {
//
//     return a + b;
//
// }

// Expected:

// add(2, 3) === 5

// Common tools:

// Jest.
// Vitest.

// B. INTEGRATION TESTING

// Tests whether multiple parts work together.

// Examples:

// API + Database.
// Authentication + Session.
// Server Action + Database.
// Service + DAL.

// C. END-TO-END TESTING

// Tests the complete application workflow.

// Example:

// 1. Open website.
// 2. Register.
// 3. Login.
// 4. Open dashboard.
// 5. Create product.
// 6. Verify product appears.

// Common tools:

// Playwright.
// Cypress.

// Playwright is a popular choice for Next.js end-to-end testing.

// D. WHAT SHOULD YOU TEST?

// Login and registration.
// Permission checks.
// Server Actions.
// Route Handlers.
// Form validation.
// Payment flows.
// Booking workflows.
// Error boundaries.
// Navigation.
// Search and pagination.

// IMPORTANT:

// Test security rules as well as successful workflows.

// 36. DEPLOYMENT

// Deployment means making your application available in a production environment.

// DEVELOPMENT:

// npm run dev

// Builds and runs the development server.

// PRODUCTION BUILD:

// npm run build

// Creates an optimized production build.

// PRODUCTION SERVER:

// npm start

// Runs the built application.

// IMPORTANT:

// npm start normally requires a successful build first.

// ENVIRONMENT VARIABLES

// Development:
// .env.local

// Production:
// Configure secrets in your hosting platform.

// Never commit production secrets to Git.

// DEPLOYMENT PLATFORMS

// Vercel.
// Netlify.
// Cloud hosting providers.
// Container hosting.
// Self-hosted Node.js servers.

// Choose based on:
// Framework support.
// Pricing.
// Database connectivity.
// Storage.
// Background processing.
// Scaling requirements.

// STATIC EXPORT

// Static export generates static HTML, CSS and JavaScript files.

// Configuration:

// next.config.ts

// const nextConfig = {
//
//     output: "export"
//
// };

// export default nextConfig;

// Suitable for applications that can operate without a Next.js runtime server.

// IMPORTANT:

// Some dynamic Next.js features require a server runtime and are not available in static export mode.

// STANDALONE OUTPUT

// Useful for Node.js and Docker deployments.

// next.config.ts

// const nextConfig = {
//
//     output: "standalone"
//
// };

// export default nextConfig;

// This produces a minimal server output with required dependencies.

// Useful for containerized deployment.

// DOCKER

// Docker packages an application with its runtime dependencies.

// Common benefits:

// Consistent environments.
// Easier deployment.
// Isolation.
// Portability.
// Scaling.

// Basic workflow:

// 1. Create Dockerfile.
// 2. Build Docker image.
// 3. Run container.
// 4. Configure environment variables.
// 5. Connect database and storage.
// 6. Deploy container.

// CI/CD

// CI = Continuous Integration.

// Automatically checks code when changes are pushed to a repository.

// CD = Continuous Delivery or Deployment.

// Automates releasing the application.

// Example workflow:

// Developer pushes code to GitHub.

// GitHub Actions runs:

// 1. Install dependencies.
// 2. Run lint.
// 3. Run tests.
// 4. Run production build.
// 5. Deploy if checks pass.

// IMPORTANT:

// Run production builds and tests before deploying.

// 37. CORE WEB VITALS

// Core Web Vitals are metrics that measure user experience and website performance.

// Three important metrics:

// A. LCP - Largest Contentful Paint

// Measures how quickly the main content becomes visible.

// Good target:
// 2.5 seconds or less.

// Improve through:
// Image optimization.
// Faster server response.
// Preloading critical images.
// Better caching.
// CDN delivery.

// B. INP - Interaction to Next Paint

// Measures interaction responsiveness.

// Good target:
// 200 milliseconds or less.

// Improve through:
// Smaller JavaScript bundles.
// Faster event handlers.
// Less main-thread work.
// Efficient component rendering.

// C. CLS - Cumulative Layout Shift

// Measures unexpected page movement.

// Good target:
// 0.1 or less.

// Improve through:
// Image dimensions.
// Reserved image space.
// Correct font loading.
// Avoiding unexpected content insertion.

// OTHER USEFUL METRICS:

// TTFB:
// Time to First Byte.

// FCP:
// First Contentful Paint.

// These help understand loading performance.

// IMPORTANT:

// Measure actual performance using real-user data whenever possible.

// 38. ACCESSIBILITY

// Accessibility means making applications usable by people with different abilities.

// Important practices:

// 1. Semantic HTML.
// 2. Image alt text.
// 3. Proper form labels.
// 4. Keyboard navigation.
// 5. Colour contrast.
// 6. Meaningful headings.
// 7. Accessible buttons.
// 8. Screen reader support.
// 9. Clear error messages.

// Example:

// <label htmlFor="email">Email</label>

// <input
//     id="email"
//     type="email"
//     name="email"
// />

// Prefer semantic buttons and links.

// Do not use clickable divs when a proper button is appropriate.

// Accessibility improves usability for everyone.


// 39. CACHING AND SECURITY IN PRODUCTION

// Caching improves performance, but incorrect caching can expose private information.

// PUBLIC DATA:

// Product categories.
// Public blog posts.
// Public park information.
// Public website content.

// Can often be cached.

// PRIVATE DATA:

// Personal profile.
// Booking history.
// Payment details.
// Admin information.
// Private messages.

// Must be handled with strict access control.

// IMPORTANT:

// Never put user-specific private data into a shared public cache.

// Include the correct user or tenant identity in cache keys when such data is intentionally cached.

// Verify authorization on each protected data access.

// Revalidate cached data after important mutations.


// 40. MULTI-TENANT ARCHITECTURE

// Multi-tenancy means one application serves multiple organizations or customers.

// Example:

// Company A:
// Users, products and orders.

// Company B:
// Separate users, products and orders.

// Both use the same application.

// Common approaches:

// 1. Separate databases.
// 2. Separate collections or schemas.
// 3. Shared tables with tenant IDs.

// Example data:

// {
//     id: "101",
//     tenantId: "companyA",
//     name: "Product One"
// }

// IMPORTANT:

// Every tenant-specific database query must verify tenant ownership.

// Never trust tenantId sent by the browser.

// Determine the tenant using trusted server-side authentication and routing logic.

// Useful for:
// SaaS platforms.
// Business management systems.
// Enterprise dashboards.


// 41. FEATURE FLAGS

// Feature flags control whether certain features are enabled or disabled.

// Example:

// const featureFlags = {
//
//     newDashboard: true,
//
//     newPaymentFlow: false,
//
//     betaSearch: true
//
// };

// Usage:

// if (featureFlags.newDashboard) {
//
//     // Show new dashboard.
//
// } else {
//
//     // Show old dashboard.
//
// }

// Benefits:

// 1. Gradual feature rollout.
// 2. Beta testing.
// 3. A/B testing.
// 4. Safer deployments.
// 5. Easy feature control.

// For production applications, use a proper feature flag service when centralized management is required.

// 42. API VERSIONING

// API versioning helps maintain compatibility when backend APIs change.

// Example:

// /api/v1/products

// /api/v2/products

// Why version APIs?

// Existing clients may depend on older responses.

// New changes should not unexpectedly break existing clients.

// Useful for:

// Mobile applications.
// Third-party integrations.
// Large backend systems.
// Public APIs.

// IMPORTANT:

// Not every internal Route Handler needs versioning.

// Use it when multiple clients or compatibility requirements justify it.


// 43. PRODUCTION PROJECT ARCHITECTURE

// Example structure for a large Next.js application:

// my-next-app/
// |
// |-- app/
// |   |
// |   |-- (website)/
// |   |   |-- layout.js
// |   |   |-- page.js
// |   |   |-- about/
// |   |   |-- products/
// |   |
// |   |-- (auth)/
// |   |   |-- login/
// |   |   |-- register/
// |   |
// |   |-- (dashboard)/
// |   |   |-- dashboard/
// |   |   |-- users/
// |   |   |-- orders/
// |   |
// |   |-- api/
// |   |   |-- products/
// |   |   |   |-- route.js
// |   |   |-- webhooks/
// |   |       |-- payment/
// |   |           |-- route.js
// |   |
// |   |-- layout.js
// |   |-- globals.css
// |   |-- error.js
// |   |-- not-found.js
// |
// |-- components/
// |   |-- ui/
// |   |-- common/
// |   |-- forms/
// |   |-- dashboard/
// |
// |-- actions/
// |   |-- authActions.js
// |   |-- productActions.js
// |
// |-- lib/
// |   |-- database.js
// |   |-- auth.js
// |   |-- session.js
// |   |-- dal.js
// |   |-- utils.js
// |
// |-- services/
// |   |-- productService.js
// |   |-- emailService.js
// |
// |-- schemas/
// |   |-- productSchema.js
// |   |-- userSchema.js
// |
// |-- hooks/
// |   |-- useDebounce.js
// |
// |-- messages/
// |   |-- en.json
// |   |-- hi.json
// |
// |-- public/
// |
// |-- proxy.js
// |-- instrumentation.js
// |-- next.config.ts
// |-- package.json
// |-- .env.local

// FOLDER RESPONSIBILITIES:

// app/:
// Routing, pages, layouts and Route Handlers.

// components/:
// Reusable UI components.

// actions/:
// Server Actions.

// lib/:
// Database, authentication, sessions and utilities.

// services/:
// Business logic and external services.

// schemas/:
// Validation schemas.

// hooks/:
// Custom React hooks.

// messages/:
// Translation files.

// public/:
// Public assets.

// proxy.js:
// Request interception.

// instrumentation.js:
// Application monitoring initialization.

// IMPORTANT:

// This is an example architecture.

// You do not need every folder in every project.

// Organize according to application complexity.

// 44. NEXT.JS ADVANCED - FINAL REVISION

// ROUTE GROUPS:
// Organize routes without changing URLs.

// PRIVATE FOLDERS:
// Keep internal files out of routing.

// PARALLEL ROUTES:
// Render multiple route sections simultaneously.

// INTERCEPTING ROUTES:
// Display another route within the current layout.

// PROXY:
// Intercepts requests before route completion.

// AUTHENTICATION:
// Verifies user identity.

// AUTHORIZATION:
// Checks user permissions.

// SESSION:
// Maintains authenticated state.

// RBAC:
// Assigns permissions through roles.

// DAL:
// Centralizes secure data access.

// DTO:
// Controls the data returned to clients.

// SERVER-ONLY:
// Prevents accidental client imports of server modules.

// ENVIRONMENT VARIABLES:
// Store configuration and secrets.

// NEXT_PUBLIC_:
// Exposes values to browser JavaScript.

// NEXT/IMAGE:
// Optimizes images.

// NEXT/FONT:
// Optimizes fonts.

// NEXT/SCRIPT:
// Manages third-party scripts.

// DYNAMIC IMPORT:
// Loads code when required.

// REACT COMPILER:
// Automatically optimizes many React rendering patterns.

// BUNDLE ANALYZER:
// Identifies large dependencies and bundles.

// METADATA:
// Defines page information for SEO.

// GENERATEMETADATA:
// Creates route-specific metadata.

// OPEN GRAPH:
// Controls social media link previews.

// SITEMAP:
// Helps search engines discover URLs.

// ROBOTS:
// Provides crawler instructions.

// HREFLANG:
// Identifies localized page versions.

// JSON-LD:
// Adds structured data for search engines.

// I18N:
// Supports multiple languages and regions.

// GENERATESTATICPARAMS:
// Defines dynamic routes for prerendering.

// SERVICE LAYER:
// Contains business logic.

// CONNECTION POOLING:
// Reuses database connections.

// BACKGROUND JOBS:
// Handles lengthy asynchronous tasks.

// AFTER():
// Executes suitable work after a response.

// WEBHOOKS:
// Receives events from external services.

// INSTRUMENTATION:
// Initializes monitoring and observability.

// TESTING:
// Verifies application behaviour.

// DEPLOYMENT:
// Publishes the application.

// CI/CD:
// Automates testing and deployment.

// CORE WEB VITALS:
// Measures loading, responsiveness and stability.

// ACCESSIBILITY:
// Makes applications usable by everyone.

// MULTI-TENANCY:
// Supports multiple organizations in one application.

// FEATURE FLAGS:
// Controls feature availability.

// API VERSIONING:
// Maintains API compatibility.