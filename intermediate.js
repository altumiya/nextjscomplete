// NEXT.JS INTERMEDIATE RENDERING, DATA FETCHING AND BACKEND

// 1. REACT SERVER COMPONENTS (RSC)

// RSC means React Server Components.

// Server Components are React components that execute on the server instead of running their component logic
// in the browser.

// In Next.js App Router:

// All components are Server Components by default.

// Example:

// app/page.js

// export default async function HomePage() {
//     const response = await fetch("https://api.example.com/products");
//     const products = await response.json();
//
//     return (
//         <div>
//             <h1>Products</h1>
//
//             {products.map(product => (
//                 <p key={product.id}>{product.name}</p>
//             ))}
//         </div>
//     );
// }

// Notice:
// No "use client" is required.

// Why use Server Components?

// 1. Fetch data directly from the server.
// 2. Access databases securely.
// 3. Keep API keys and secrets away from browser bundles.
// 4. Reduce JavaScript sent to the browser.
// 5. Improve initial page loading.
// 6. Improve SEO through rendered HTML.

// Server Components CAN:
// - Fetch data.
// - Access databases.
// - Read files.
// - Access environment variables.
// - Use async/await.
// - Render other Server Components.

// Server Components CANNOT directly use:
// - useState()
// - useEffect()
// - onClick handlers.
// - onChange handlers.
// - Browser APIs such as localStorage.
// - window and document.

// IMPORTANT:

// Server Components are not simply components that generate HTML.

// React also creates an RSC Payload.

// RSC Payload contains information about:
// - Rendered Server Component results.
// - Where Client Components belong.
// - Props passed to Client Components.
// - References to Client Component JavaScript.

// Basic rendering flow:

// 1. Browser requests a page.
// 2. Next.js renders Server Components on the server.
// 3. React produces HTML and the RSC Payload.
// 4. Browser displays the HTML.
// 5. Client Components are hydrated.
// 6. Interactive features become available.

// This is why Next.js can provide both server rendering and client-side interactivity.

// 2. CLIENT COMPONENTS - "use client"

// Client Components are used when we need interactivity and browser-side functionality.

// To create a Client Component, write:

// "use client";

// This directive must appear at the top of the file, before imports.

// Example:

// app/components/Counter.js

// "use client";

// import { useState } from "react";

// export default function Counter() {
//
//     const [count, setCount] = useState(0);
//
//     return (
//         <div>
//             <h2>Count: {count}</h2>
//
//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//         </div>
//     );
// }

// Why is "use client" needed?

// Because useState and click handlers require client-side React functionality.

// Client Components CAN use:

// 1. useState.
// 2. useEffect.
// 3. useRef.
// 4. useContext.
// 5. Event handlers.
// 6. Browser APIs.
// 7. Custom React hooks.
// 8. Third-party client-side libraries.

// Client Components are useful for:

// Login forms.
// Search bars.
// Shopping carts.
// Dropdown menus.
// Modals.
// Interactive dashboards.
// Image sliders.

// IMPORTANT:

// "use client" does NOT mean that the component is rendered only in the browser.

// During an initial page load, Next.js can also pre-render Client Components into HTML on the server.

// JavaScript is then loaded in the browser to hydrate those components.

// Hydration means React attaches event handlers and makes the HTML interactive.

// IMPORTANT BOUNDARY RULE:

// A file marked with "use client" creates a Client Component entry point.

// Its imported dependencies also become part of the client module graph.

// Therefore:
// Do not unnecessarily mark your entire application as a Client Component.

// 3. SERVER COMPONENTS VS CLIENT COMPONENTS

// SERVER COMPONENT:

// Runs component logic on the server.

// Can access databases and server resources.

// Supports async/await directly.

// Cannot use browser events or React client hooks.

// Does not require sending its component JavaScript to the browser for hydration.

// CLIENT COMPONENT:

// Uses client-side React features.

// Supports state and event handlers.

// Can use browser APIs.

// Requires client-side JavaScript.

// Can be pre-rendered into HTML during initial loading.

// REAL-WORLD EXAMPLE:

// E-commerce application:

// Server Components:
// - Product listing.
// - Product details.
// - Blog articles.
// - Initial product data.
// - Database queries.

// Client Components:
// - Add to cart button.
// - Quantity selector.
// - Search input.
// - Image gallery.
// - Wishlist button.
// - Interactive filters.

// BEST PRACTICE:

// Keep most components as Server Components.

// Add "use client" only to components that actually require interactivity.

// 4. SERVER AND CLIENT COMPONENT COMPOSITION

// Composition means combining Server Components and Client Components in the same application.

// IMPORTANT RULE:

// A Server Component can render a Client Component.

// A Client Component cannot directly import a Server Component and expect it to execute on the server.

// Instead, use composition and pass Server Components through props such as children.

// PATTERN 1: SERVER COMPONENT PARENT + CLIENT CHILD

// app/components/AddToCart.js

// "use client";

// export default function AddToCart() {
//
//     return (
//         <button onClick={() => alert("Added to cart!")}>
//             Add to Cart
//         </button>
//     );
// }

// app/products/page.js

// import AddToCart from "@/app/components/AddToCart";

// export default async function ProductsPage() {
//
//     const products = await getProducts();
//
//     return (
//         <div>
//             <h1>Products</h1>
//
//             {products.map(product => (
//                 <div key={product.id}>
//                     <h2>{product.name}</h2>
//
//                     <AddToCart />
//                 </div>
//             ))}
//         </div>
//     );
// }

// Explanation:

// ProductsPage runs on the server.

// AddToCart runs as a Client Component.

// The user gets server-rendered product information and an interactive shopping button.

// PATTERN 2: PASS SERVER COMPONENTS AS CHILDREN

// Example Client Component:

// "use client";

// import { useState } from "react";

// export default function Modal({ children }) {
//
//     const [open, setOpen] = useState(false);
//
//     return (
//         <div>
//             <button onClick={() => setOpen(true)}>
//                 Open Modal
//             </button>
//
//             {open && (
//                 <div>
//                     {children}
//
//                     <button onClick={() => setOpen(false)}>
//                         Close
//                     </button>
//                 </div>
//             )}
//         </div>
//     );
// }

// Server Component:

// import Modal from "./Modal";
// import ServerContent from "./ServerContent";

// export default function Page() {
//
//     return (
//         <Modal>
//             <ServerContent />
//         </Modal>
//     );
// }

// Explanation:

// ServerContent is created by the Server Component.

// It is passed into the Client Component as children.

// The Client Component controls when those children are displayed.

// This pattern is useful for:
// Modals.
// Tabs.
// Drawers.
// Interactive wrappers.

// COMPOSITION RULES

// Rule 1:
// Prefer Server Components for data and static UI.

// Rule 2:
// Use Client Components for interactivity.

// Rule 3:
// Pass serializable data as props.

// Rule 4:
// Do not import server-only database modules into Client Components.

// Rule 5:
//  Keep "use client" boundaries as small as possible.

// Rule 6:
// Server Components can be passed as children or other supported props to Client Components.

// This approach reduces unnecessary client JavaScript.

// 5. STATIC RENDERING VS DYNAMIC RENDERING

// Rendering means generating the UI that the browser receives.

// Next.js can render pages before the user requests them or render request-dependent content when a request arrives.

// A. STATIC RENDERING

// Static rendering means generating and reusing page output instead of rendering the entire page
// separately for every request.

// Example:

// export default function AboutPage() {
//
//     return (
//         <div>
//             <h1>About Our Company</h1>
//             <p>Welcome to our website.</p>
//         </div>
//     );
// }

// This page does not require user-specific request data.

// Next.js can prerender it.

// Suitable for:

// About pages.
// Contact pages.
// Documentation.
// Marketing pages.
// Static landing pages.

// Benefits:

// 1. Faster delivery.
// 2. Less repeated server work.
// 3. Better performance.
// 4. Good for SEO.

// B. DYNAMIC RENDERING

// Dynamic rendering means rendering request-dependent content when a request arrives.

// Examples of request-dependent information:

// Logged-in user.
// Request cookies.
// Request headers.
// Search parameters.
// Uncached real-time information.

// Example:

// import { cookies } from "next/headers";

// export default async function DashboardPage() {
//
//     const cookieStore = await cookies();
//
//     const token = cookieStore.get("token");
//
//     return (
//         <div>
//             <h1>Dashboard</h1>
//             <p>{token ? "Logged In" : "Guest"}</p>
//         </div>
//     );
// }

// The cookie depends on the incoming request.

// Therefore, this part cannot simply be treated as identical shared static content for every visitor.

// Suitable for:

// Personalized dashboards.
// User profiles.
// Shopping carts.
// Account information.
// Private information.

// IMPORTANT:

// Without Cache Components, Next.js uses automatic prerendering and dynamic rendering rules.

// In Next.js 16, Cache Components introduce a more explicit caching model.

// When enabled:
// Dynamic content is not automatically cached.
// You choose what to cache using "use cache".

// 6. STREAMING HTML WITH REACT SUSPENSE

// Streaming means sending page content to the browser progressively instead of waiting for the entire page.

// Imagine a page containing:

// Header: Fast.
// Navigation: Fast.
// Product information: Slow.
// Reviews: Very slow.

// Without streaming:
// The user may have to wait for all the content.

// With streaming:
// Fast content can appear first.
// Slow content can arrive later.

// React provides Suspense for this.

// Import:

// import { Suspense } from "react";

// Example:

// import { Suspense } from "react";

// async function ProductReviews() {
//
//     const reviews = await getReviews();
//
//     return (
//         <div>
//             {reviews.map(review => (
//                 <p key={review.id}>{review.text}</p>
//             ))}
//         </div>
//     );
// }

// export default function ProductPage() {
//
//     return (
//         <div>
//             <h1>Product Details</h1>
//
//             <p>Product description appears here.</p>
//
//             <Suspense fallback={<p>Loading reviews...</p>}>
//                 <ProductReviews />
//             </Suspense>
//         </div>
//     );
// }

// Explanation:

// Product details can appear immediately.

// ProductReviews waits for its data.

// During that time:
// "Loading reviews..." is displayed.

// After the data arrives:
// The reviews replace the fallback.

// Common uses:

// Product reviews.
// Recommendations.
// Analytics.
// Comments.
// Dashboard widgets.

// IMPORTANT:

// Suspense helps prevent one slow component from blocking the entire page.

// loading.js also creates a Suspense boundary automatically for a route segment.

// 7. PARTIAL PRERENDERING (PPR)

// PPR means Partial Prerendering.

// It combines:

// Static rendering + Dynamic rendering + Streaming.

// Instead of making the entire page static or entirely dynamic, Next.js can combine both.

// Example:

// E-commerce homepage:

// Static parts:
// - Header.
// - Navigation.
// - Company information.
// - Popular categories.

// Dynamic parts:
// - Logged-in user information.
// - Shopping cart count.
// - Personalized recommendations.

// PPR allows the static parts to be prepared ahead of time while dynamic parts are resolved
// at request time.

// STATIC SHELL:

// The static portion of the page that can be delivered immediately.

// DYNAMIC HOLE:

// A part that needs request-time information.

// Suspense provides boundaries around dynamic content.

// ENABLE PPR THROUGH CACHE COMPONENTS

// In Next.js 16, enable Cache Components.

// next.config.ts

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     cacheComponents: true,
//     partialPrefetching: true
// };

// export default nextConfig;

// With Cache Components enabled, PPR becomes the default App Router rendering model.

// Example:

// import { Suspense } from "react";

// async function UserProfile() {
//
//     const user = await getCurrentUser();
//
//     return <h2>Welcome {user.name}</h2>;
// }

// export default function HomePage() {
//
//     return (
//         <div>
//             <h1>Welcome to Our Store</h1>
//
//             <p>This static content can appear immediately.</p>
//
//             <Suspense fallback={<p>Loading profile...</p>}>
//                 <UserProfile />
//             </Suspense>
//         </div>
//     );
// }

// Explanation:

// Static page content can be prerendered.

// UserProfile waits for request-time information.

// Suspense displays the fallback until it is ready.

// IMPORTANT:

// PPR through Cache Components requires cacheComponents to be enabled.

// Do not assume that adding Suspense automatically enables the complete PPR model in every configuration.

// 8. DATA FETCHING IN ASYNC SERVER COMPONENTS

// One major advantage of Next.js is that Server Components support async/await.

// You can fetch data directly inside them.

// Example:

// export default async function ProductsPage() {
//
//     const response = await fetch(
//         "https://api.example.com/products"
//     );
//
//     if (!response.ok) {
//         throw new Error("Failed to fetch products");
//     }
//
//     const products = await response.json();
//
//     return (
//         <div>
//             {products.map(product => (
//                 <h2 key={product.id}>{product.name}</h2>
//             ))}
//         </div>
//     );
// }

// Explanation:

// 1. Component executes on the server.
// 2. Server sends the API request.
// 3. Response is received.
// 4. JSON data is extracted.
// 5. Data is displayed in JSX.

// We do not need useEffect() here.

// We do not need useState() just to fetch initial server-side data.

// FETCH DATA DIRECTLY FROM DATABASE

// A Server Component can access a database through a server-only database module.

// Example:

// import { db } from "@/lib/database";

// export default async function ProductsPage() {
//
//     const products = await db.product.findMany();
//
//     return (
//         <div>
//             {products.map(product => (
//                 <h2 key={product.id}>{product.name}</h2>
//             ))}
//         </div>
//     );
// }

// Advantages:

// 1. No unnecessary browser-to-API-to-database request chain.
// 2. Database credentials remain on the server.
// 3. Simpler data fetching.
// 4. Less client-side JavaScript.

// IMPORTANT:

// Never import a database connection into a Client Component.

// Keep database credentials and server utilities in server-only modules.

// 9. PARALLEL VS SEQUENTIAL DATA FETCHING

// Both techniques are important for performance.

// A. SEQUENTIAL FETCHING

// Sequential means one request waits for another.

// Example:

// export default async function Dashboard() {
//
//     const user = await getUser();
//
//     const orders = await getOrders(user.id);
//
//     const payments = await getPayments(user.id);
//
//     return (
//         <div>
//             <h1>{user.name}</h1>
//             <p>Orders: {orders.length}</p>
//             <p>Payments: {payments.length}</p>
//         </div>
//     );
// }

// Execution:

// 1. Fetch user.
// 2. Wait for user.
// 3. Fetch orders.
// 4. Wait for orders.
// 5. Fetch payments.

// Use sequential fetching when:
// A later request depends on the previous result.

// Example:
// You need the user ID before requesting their orders.

// B. PARALLEL FETCHING

// Parallel means independent requests start together.

// JavaScript provides Promise.all().

// Example:

// export default async function Dashboard() {
//
//     const [users, products, orders] = await Promise.all([
//         getUsers(),
//         getProducts(),
//         getOrders()
//     ]);
//
//     return (
//         <div>
//             <p>Users: {users.length}</p>
//             <p>Products: {products.length}</p>
//             <p>Orders: {orders.length}</p>
//         </div>
//     );
// }

// All three requests start without waiting for the previous one to finish.

// This reduces unnecessary waiting.

// IMPORTANT:

// Promise.all() rejects if one of its promises rejects.

// C. PROMISE.ALLSETTLED()

// Promise.allSettled() waits for all promises to finish, whether they succeed or fail.

// Example:

// const results = await Promise.allSettled([
//     getUsers(),
//     getProducts(),
//     getOrders()
// ]);

// results contains the outcome of each request.

// Possible statuses:

// "fulfilled" = Request succeeded.

// "rejected" = Request failed.

// Useful when one failed request should not prevent processing the other results.

// RULE:

// Use sequential requests for dependent data.

// Use parallel requests for independent data.

// 10. CLIENT-SIDE DATA FETCHING

// Client-side fetching means fetching data from the browser after the component loads.

// It is useful when data depends on:

// 1. User interaction.
// 2. Browser APIs.
// 3. Frequently changing information.
// 4. Real-time updates.
// 5. Client-side filters.

// Example using useEffect:

// "use client";

// import { useEffect, useState } from "react";

// export default function Products() {
//
//     const [products, setProducts] = useState([]);
//
//     const [loading, setLoading] = useState(true);
//
//     const [error, setError] = useState(null);
//
//     useEffect(() => {
//
//         async function fetchProducts() {
//
//             try {
//
//                 const response = await fetch("/api/products");
//
//                 if (!response.ok) {
//                     throw new Error("Failed to fetch products");
//                 }
//
//                 const data = await response.json();
//
//                 setProducts(data);
//
//             } catch (err) {
//
//                 setError(err.message);
//
//             } finally {
//
//                 setLoading(false);
//
//             }
//         }
//
//         fetchProducts();
//
//     }, []);
//
//     if (loading) return <p>Loading...</p>;
//
//     if (error) return <p>{error}</p>;
//
//     return (
//         <div>
//             {products.map(product => (
//                 <p key={product.id}>{product.name}</p>
//             ))}
//         </div>
//     );
// }

// Explanation:

// "use client" enables Client Component functionality.

// useState stores products, loading and error.

// useEffect runs after the component mounts.

// fetch() requests data from the API.

// setProducts() stores the response.

// finally() stops the loading state.

// IMPORTANT CLIENT-SIDE FETCHING LIBRARIES

// SWR:

// A React data-fetching library developed by Vercel.

// Provides:
// - Caching.
// - Automatic revalidation.
// - Loading states.
// - Error handling.
// - Focus revalidation.

// Install:

// npm install swr

// React Query (TanStack Query):

// Another popular data-fetching library.

// Provides:
// - Server state management.
// - Caching.
// - Background refetching.
// - Pagination.
// - Mutations.
// - Query invalidation.

// Install:

// npm install @tanstack/react-query

// When to use:

// Simple initial page data:
// Prefer Server Components.

// Interactive data that changes frequently:
// Consider SWR or React Query.

// Browser-specific information:
// Client-side fetching may be necessary.

// IMPORTANT:

// Avoid using useEffect for every data-fetching task.

// Server Components should handle most initial data-fetching requirements.

// 11. CACHE COMPONENTS AND "use cache"

// Caching means storing previously generated data so that it can be reused instead of performing
// the same expensive operation repeatedly.

// Examples:

// Product lists.
// Blog posts.
// Categories.
// Public company information.
// Frequently used database queries.

// Next.js 16 introduces Cache Components.

// Their main directive is:

// "use cache";

// IMPORTANT:

// Enable Cache Components in next.config.ts first.

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     cacheComponents: true,
//     partialPrefetching: true
// };

// export default nextConfig;

// Restart the development server after changing configuration.

// A. DATA-LEVEL CACHING

// We can cache an individual data-fetching function.

// Example:

// import { cacheLife, cacheTag } from "next/cache";

// export async function getProducts() {
//
//     "use cache";
//
//     cacheLife("hours");
//
//     cacheTag("products");
//
//     const products = await db.product.findMany();
//
//     return products;
// }

// Explanation:

// "use cache":
// Marks the function's output as cacheable.

// cacheLife("hours"):
// Defines how long the cached result remains valid.

// cacheTag("products"):
// Gives the cached result a tag that can be used for on-demand revalidation.

// The next time getProducts() is called with the same cache key, Next.js can reuse its result.

// B. COMPONENT-LEVEL CACHING

// We can also cache an entire Server Component.

// import { cacheLife } from "next/cache";

// export default async function PopularProducts() {
//
//     "use cache";
//
//     cacheLife("hours");
//
//     const products = await db.product.findMany({
//         take: 10
//     });
//
//     return (
//         <div>
//             {products.map(product => (
//                 <p key={product.id}>{product.name}</p>
//             ))}
//         </div>
//     );
// }

// Here:
// The component's output can be cached.

// C. CACHE PROFILES

// Next.js provides built-in cache profiles.

// cacheLife("seconds");
// For very frequently changing information.

// cacheLife("minutes");
// For frequently updated information.

// cacheLife("hours");
// For information updated several times a day.

// cacheLife("days");
// For daily updated information.

// cacheLife("weeks");
// For information updated weekly.

// cacheLife("max");
// For information that rarely changes.

// The profile controls:
// - Client-side stale period.
// - Background revalidation period.
// - Maximum cache lifetime.

// Example:

// import { cacheLife } from "next/cache";

// async function getCategories() {
//
//     "use cache";
//
//     cacheLife("days");
//
//     return await db.category.findMany();
// }

// D. CACHE KEY

// Next.js creates cache keys based on function inputs and captured values.

// Example:

// async function getProduct(id) {
//
//     "use cache";
//
//     return await db.product.findUnique({
//         where: { id }
//     });
// }

// getProduct(101) and getProduct(102) can have different cache entries.

// This is useful for dynamic data.

// IMPORTANT SECURITY RULE:

// Do not accidentally share private user data through a shared cache.

// Do not directly read cookies() or headers() inside a normal "use cache" scope.

// Read request-specific values outside the cached function and pass the required values as arguments.

// Example:

// const cookieStore = await cookies();
//
// const userId = cookieStore.get("userId")?.value;
//
// const profile = await getCachedProfile(userId);

// Carefully consider whether private information should be cached at all.

// E. OTHER CACHE DIRECTIVES

// "use cache: remote":
// Uses a configured remote cache handler.

// Useful when a shared cache across instances is required.

// "use cache: private":
// Supports caching functions that need request-specific
// data such as cookies or headers, subject to its
// documented limitations.

// Start with normal "use cache" first.

// Learn advanced cache variants when your application actually requires them.

// IMPORTANT:

// Cache Components are opt-in in Next.js 16.
// Do not assume "use cache" works without enabling the required configuration.

// 12. TIME-BASED REVALIDATION

// Revalidation means updating cached information after a particular time or when requested.

// Example problem:

// A product is updated in the database.

// But an old cached product list is still being displayed.

// Revalidation makes the cached data fresh again.

// A. CACHE COMPONENTS - cacheLife()

// Example:

// import { cacheLife } from "next/cache";

// export async function getProducts() {
//
//     "use cache";
//
//     cacheLife("minutes");
//
//     return await db.product.findMany();
// }

// The cache profile determines when cached data should be considered stale and refreshed.

// Example:
// With the "minutes" profile, the server revalidates according to that profile's timing.

// B. FETCH REVALIDATION - PREVIOUS CACHING MODEL

// You may also encounter this syntax in projects that are not using Cache Components.

// Example:

// const response = await fetch(
//     "https://api.example.com/products",
//     {
//         next: {
//             revalidate: 60
//         }
//     }
// );

// Explanation:

// revalidate: 60 means the cache becomes eligible for revalidation after 60 seconds.

// Another example:

// fetch(url, {
//     cache: "no-store"
// });

// no-store means do not use the persistent Data Cache for this request.

// Another example:

// fetch(url, {
//     cache: "force-cache"
// });

// force-cache opts into caching the request.

// IMPORTANT:

// Next.js 15 and later changed important caching defaults.

// Do not assume every fetch request is automatically cached.

// In Next.js 16 with Cache Components enabled, prefer "use cache" and cacheLife() for the new
// component/function-level caching model.

// Do not mix old and new caching examples blindly.

// 13. ON-DEMAND REVALIDATION

// Time-based revalidation updates data based on time.

// On-demand revalidation updates data when an event happens.

// Example:

// An admin updates a product.

// We want the website to display the updated product without waiting for the next scheduled revalidation.

// Next.js provides:

// 1. revalidatePath()
// 2. revalidateTag()
// 3. updateTag()
// 4. refresh()

// A. revalidatePath()

// revalidatePath() invalidates cached data
// associated with a particular path.

// Import:

// import { revalidatePath } from "next/cache";

// Example:

// revalidatePath("/products");

// This invalidates the /products route.

// Another example:

// revalidatePath("/products/101");

// Invalidates a specific product page.

// Dynamic route example:

// revalidatePath("/products/[id]", "page");

// This targets the dynamic product page route.

// Layout example:

// revalidatePath("/dashboard", "layout");

// This targets the dashboard layout and its nested routes.

// Use cases:

// Product updated.
// Blog post edited.
// Dashboard information changed.
// A page needs fresh content.

// Can be used inside:
// Server Actions.
// Route Handlers.

// B. revalidateTag()

// revalidateTag() invalidates data associated with a particular cache tag.

// Import:

// import { revalidateTag } from "next/cache";

// First, add a tag to cached data.

// import { cacheLife, cacheTag } from "next/cache";

// export async function getProducts() {
//
//     "use cache";
//
//     cacheLife("hours");
//
//     cacheTag("products");
//
//     return await db.product.findMany();
// }

// Now invalidate that tag:

// revalidateTag("products", "max");

// Explanation:

// All cached data associated with "products" is marked stale.

// The recommended "max" profile uses stale-while-revalidate behaviour.

// This means:
// Existing cached data can be served while fresh data is generated in the background.

// IMPORTANT:

// In Next.js 16, use the second argument.

// Older syntax:

// revalidateTag("products");

// This single-argument form is deprecated.

// Can be used inside:
// Server Actions.
// Route Handlers.

// C. updateTag()

// updateTag() immediately expires cached data associated with a particular tag.

// Import:

// import { updateTag } from "next/cache";

// Example:

// updateTag("products");

// Difference from revalidateTag():

// revalidateTag("products", "max"):

// Marks data as stale. Can serve old data while fresh data loads.

// updateTag("products"):

// Expires the cached data immediately. The next read waits for fresh data.

// Use updateTag() when the user expects to immediately see their own changes.

// Example:
// User updates their profile.
// User expects the latest profile immediately.

// IMPORTANT:

// updateTag() can ONLY be used inside Server Actions.

// It cannot be used inside Client Components or Route Handlers.

// D. refresh()

// refresh() refreshes the current route's dynamic work from a Server Action.

// Import:

// import { refresh } from "next/cache";

// Example:

// "use server";

// import { refresh } from "next/cache";

// export async function refreshDashboard() {
//
//     // Perform a server-side operation.
//
//     refresh();
// }

// Important:

// refresh() does not invalidate server-side cached data.

// It reruns dynamic work for the current route.

// It is useful when a Server Action needs to refresh the current page without invalidating cached data.

// Only available inside Server Actions.

// E. router.refresh()

// This is different from refresh().

// In a Client Component:

// "use client";

// import { useRouter } from "next/navigation";

// export default function RefreshButton() {
//
//     const router = useRouter();
//
//     return (
//         <button onClick={() => router.refresh()}>
//             Refresh
//         </button>
//     );
// }

// router.refresh():
// Client-side router method.

// refresh():
// Server Action API imported from next/cache.

// IMPORTANT DIFFERENCES:

// revalidatePath():
// Invalidates a particular path.

// revalidateTag():
// Marks tagged data as stale.

// updateTag():
// Immediately expires tagged data.

// refresh():
// Refreshes current route's dynamic work without invalidating server cache.

// router.refresh():
// Refreshes the current route from the client.

// 14. SERVER ACTIONS - "use server"

// Server Actions are asynchronous functions that execute on the server.

// They are useful for modifying data.

// Common operations:

// Registration.
// Login.
// Updating profiles.
// Creating products.
// Deleting records.
// Submitting forms.
// Updating orders.

// "use server" tells React/Next.js that the function is a Server Function.

// IMPORTANT:

// "use server" and "use client" have different purposes.

// "use client":
// Defines a Client Component entry point.

// "use server":
// Defines a Server Function.

// A. SERVER ACTION IN A SEPARATE FILE

// app/actions.js

// "use server";

// export async function createProduct(formData) {
//
//     const name = formData.get("name");
//
//     const price = Number(formData.get("price"));
//
//     // Validate input on the server.
//
//     if (!name || !Number.isFinite(price) || price <= 0) {
//         throw new Error("Invalid product information");
//     }
//
//     // Save product into MongoDB or another database.
//
//     await db.product.create({
//         data: {
//             name,
//             price
//         }
//     });
//
//     return { success: true };
// }

// B. CALL SERVER ACTION FROM A FORM

// app/products/create/page.js

// import { createProduct } from "@/app/actions";

// export default function CreateProductPage() {
//
//     return (
//         <form action={createProduct}>
//
//             <input
//                 name="name"
//                 placeholder="Product Name"
//                 required
//             />
//
//             <input
//                 name="price"
//                 type="number"
//                 placeholder="Price"
//                 required
//             />
//
//             <button type="submit">
//                 Create Product
//             </button>
//
//         </form>
//     );
// }

// Explanation:

// 1. User submits the form.
// 2. Browser sends FormData.
// 3. Server Action executes on the server.
// 4. Input is validated.
// 5. Database is updated.

// We do not need to manually create a fetch request for this form submission.

// C. SERVER ACTION INSIDE A SERVER COMPONENT

// A Server Action can also be defined inside a Server Component.

// Example:

// export default function Page() {
//
//     async function handleSubmit(formData) {
//
//         "use server";
//
//         const name = formData.get("name");
//
//         // Save data in database.
//     }
//
//     return (
//         <form action={handleSubmit}>
//             <input name="name" />
//             <button>Submit</button>
//         </form>
//     );
// }

// The inline function must be asynchronous.

// D. IMPORTANT SERVER ACTION SECURITY

// Server Actions are not automatically secure merely because they run on the server.

// Treat them like public server endpoints.

// Always:
// 1. Authenticate the user.
// 2. Authorize the requested operation.
// 3. Validate all submitted values.
// 4. Verify resource ownership.
// 5. Protect sensitive operations.
// 6. Handle unexpected errors.
// 7. Avoid exposing secret information.

// Example:

// A user should not be able to delete another user's product simply by changing an ID.

// Check permissions on the server.

// Never trust:
// Hidden form fields.
// Client-side validation alone.
// User-submitted IDs.
// Browser state.

// IMPORTANT:

// Use Server Actions mainly for mutations.

// Use Route Handlers when you need a conventional HTTP API for external clients or other systems.

// 15. FORM HANDLING - useActionState

// React provides useActionState() to manage the state returned by an Action.

// It is particularly useful for:

// 1. Form submission.
// 2. Loading state.
// 3. Validation errors.
// 4. Success messages.
// 5. Preserving submitted values.

// Import:

// import { useActionState } from "react";

// IMPORTANT:

// useActionState is a React hook.

// It is not imported from next/navigation or next/cache.

// A. CREATE SERVER ACTION

// app/actions.js

// "use server";

// export async function registerUser(previousState, formData) {
//
//     const name = formData.get("name");
//
//     const email = formData.get("email");
//
//     if (!name || !email) {
//
//         return {
//             error: "All fields are required",
//             success: null
//         };
//     }
//
//     // Add server-side validation,
//     // check existing user and save to database.
//
//     return {
//         error: null,
//         success: "Registration successful!"
//     };
// }

// IMPORTANT:

// When used with useActionState(), the Server Action receives:

// First argument:
// Previous state.

// Second argument:
// Submitted FormData.

// B. CLIENT FORM COMPONENT

// "use client";

// import { useActionState } from "react";

// import { registerUser } from "@/app/actions";

// const initialState = {
//     error: null,
//     success: null
// };

// export default function RegisterForm() {
//
//     const [state, formAction, isPending] = useActionState(
//         registerUser,
//         initialState
//     );
//
//     return (
//         <form action={formAction}>
//
//             <input
//                 name="name"
//                 placeholder="Name"
//                 required
//                 disabled={isPending}
//             />
//
//             <input
//                 name="email"
//                 type="email"
//                 placeholder="Email"
//                 required
//                 disabled={isPending}
//             />
//
//             <button disabled={isPending}>
//                 {isPending ? "Registering..." : "Register"}
//             </button>
//
//             {state.error && <p>{state.error}</p>}
//
//             {state.success && <p>{state.success}</p>}
//
//         </form>
//     );
// }

// C. UNDERSTANDING THE RETURN VALUES

// const [state, formAction, isPending] = useActionState(...);

// state:
// Contains the latest state returned by the Action.

// formAction:
// Function connected to the form.

// isPending:
// Boolean indicating whether the Action is running.

// Example:

// isPending = true
// Means submission is processing.

// isPending = false
// Means no submission is currently processing.

// D. VALIDATION ERRORS VS UNEXPECTED ERRORS

// Known errors:
// Examples:
// Missing email.
// Invalid password.
// Product unavailable.
// Insufficient stock.

// Return these as part of the Action state.

// Example:

// return {
//     error: "Email already exists"
// };

// Unexpected errors:
// Examples:
// Database connection failure.
// Programming error.
// Unexpected server exception.

// Throw the error and handle it through an appropriate error boundary or server error handling.

// IMPORTANT:

// Do not expose database errors or sensitive internal server information to the user.

// E. useFormStatus()

// React also provides useFormStatus().

// It is useful when a child component needs to know whether its parent form is submitting.

// Example:

// "use client";

// import { useFormStatus } from "react-dom";

// function SubmitButton() {
//
//     const { pending } = useFormStatus();
//
//     return (
//         <button disabled={pending}>
//             {pending ? "Submitting..." : "Submit"}
//         </button>
//     );
// }

// IMPORTANT:

// useFormStatus() must be used inside a component that is rendered within the form.

// It cannot monitor a form from the same component that defines that form.

// Use:
// useActionState for Action result and pending state.

// useFormStatus for form submission status in children.

// 16. ROUTE HANDLERS - route.js / route.ts

// Route Handlers allow us to create API endpoints directly inside the Next.js App Router.

// They are similar to Express routes.

// Example structure:

// app/
// |
// |-- api/
//     |
//     |-- products/
//         |-- route.js

// API URL:

// GET    /api/products
// POST   /api/products
// PUT    /api/products
// DELETE /api/products

// Route Handlers use standard Web Request and Response APIs.

// Supported methods:

// GET
// POST
// PUT
// PATCH
// DELETE
// HEAD
// OPTIONS

// A. GET REQUEST

// app/api/products/route.js

// export async function GET() {
//
//     const products = await db.product.findMany();
//
//     return Response.json(products);
// }

// Explanation:

// GET is used to retrieve information.

// Example request:
// GET /api/products

// Response:
// JSON containing products.

// B. POST REQUEST

// export async function POST(request) {
//
//     const body = await request.json();
//
//     const { name, price } = body;
//
//     if (!name || !Number.isFinite(price) || price <= 0) {
//
//         return Response.json(
//             { message: "Invalid product data" },
//             { status: 400 }
//         );
//     }
//
//     const product = await db.product.create({
//         data: {
//             name,
//             price
//         }
//     });
//
//     return Response.json(product, {
//         status: 201
//     });
// }

// Explanation:

// POST creates a new resource.

// request.json():
// Reads JSON request data.

// 201:
// Indicates successful resource creation.

// 400:
// Indicates invalid request data.

// C. PUT REQUEST

// export async function PUT(request) {
//
//     const body = await request.json();
//
//     const { id, name, price } = body;
//
//     // Find the product and update its data.
//
//     const product = await db.product.update({
//         where: { id },
//         data: { name, price }
//     });
//
//     return Response.json({
//         message: "Product updated",
//         product
//     });
// }

// PUT is generally used for replacing or updating a resource.

// Validate the ID and check whether the product exists.

// Note:
// PUT and PATCH have different HTTP semantics.
// PATCH is commonly used for partial updates.

// D. DELETE REQUEST

// export async function DELETE(request) {
//
//     const { searchParams } = new URL(request.url);
//
//     const id = searchParams.get("id");
//
//     if (!id) {
//
//         return Response.json(
//             { message: "Product ID is required" },
//             { status: 400 }
//         );
//     }
//
//     await db.product.delete({
//         where: { id }
//     });
//
//     return Response.json({
//         message: "Product deleted"
//     });
// }

// DELETE removes a resource.

// Example:
// DELETE /api/products?id=101

// E. DYNAMIC ROUTE HANDLER

// Folder:

// app/api/products/[id]/route.js

// GET /api/products/101
// PUT /api/products/101
// DELETE /api/products/101

// Example:

// export async function GET(request, { params }) {
//
//     const { id } = await params;
//
//     const product = await db.product.findUnique({
//         where: { id }
//     });
//
//     if (!product) {
//
//         return Response.json(
//             { message: "Product not found" },
//             { status: 404 }
//         );
//     }
//
//     return Response.json(product);
// }

// IMPORTANT:

// Next.js 16 uses asynchronous params.

// Therefore:
// const { id } = await params;

// Do not blindly copy synchronous params examples from older tutorials.

// F. ROUTE HANDLERS VS SERVER ACTIONS

// ROUTE HANDLERS:

// Work with HTTP methods.

// GET, POST, PUT, PATCH, DELETE.

// Useful for:
// REST APIs.
// Mobile applications.
// Third-party integrations.
// Webhooks.
// External API consumers.

// SERVER ACTIONS:

// Used to execute server-side operations from application interactions.

// Useful for:
// Form submissions.
// Creating records.
// Updating profiles.
// Deleting resources.
// Mutations from React components.

// Main difference:

// Route Handler:
// Explicit HTTP endpoint.

// Server Action:
// Server function invoked through React's Action mechanism.

// Both execute on the server.

// IMPORTANT:

// Do not create unnecessary internal API requests from Server Components.

// If a Server Component needs database data, call the database/data-access function directly.

// 17. NEXTREQUEST AND NEXTRESPONSE

// Next.js provides:

// NextRequest
// NextResponse

// Import:

// import { NextRequest, NextResponse } from "next/server";

// These extend the standard Web Request and Response APIs.

// A. NEXTREQUEST

// NextRequest provides additional functionality
// on top of the normal Request object.

// Useful properties:

// request.url
// Complete request URL.

// request.method
// HTTP method.

// request.headers
// Request headers.

// request.cookies
// Access request cookies.

// request.nextUrl
// Enhanced URL object.

// Example:

// import { NextRequest, NextResponse } from "next/server";

// export async function GET(request) {
//
//     const searchParams = request.nextUrl.searchParams;
//
//     const search = searchParams.get("search");
//
//     return NextResponse.json({
//         search
//     });
// }

// URL:
// /api/products?search=mobile

// Result:
// { search: "mobile" }

// B. NEXTRESPONSE

// NextResponse provides additional response helpers.

// Common methods:

// NextResponse.json()
// Returns JSON response.

// NextResponse.redirect()
// Redirects to another URL.

// NextResponse.rewrite()
// Rewrites the destination while keeping the original browser URL.

// NextResponse.next()
// Continues request processing in supported middleware/proxy contexts.

// Example JSON:

// return NextResponse.json({
//     message: "Success"
// });

// Example with status:

// return NextResponse.json(
//     { message: "Created" },
//     { status: 201 }
// );

// Example redirect:

// return NextResponse.redirect(
//     new URL("/login", request.url)
// );

// Example rewrite:

// return NextResponse.rewrite(
//     new URL("/proxy", request.url)
// );

// C. SETTING COOKIES IN A RESPONSE

// Example:

// export async function POST(request) {
//
//     const response = NextResponse.json({
//         message: "Login successful"
//     });
//
//     response.cookies.set("token", "example-token", {
//         httpOnly: true,
//         secure: true,
//         sameSite: "lax",
//         path: "/"
//     });
//
//     return response;
// }

// Explanation:

// httpOnly:
// Prevents browser JavaScript from reading the cookie.

// secure:
// Sends cookie over HTTPS connections.

// sameSite:
// Helps control cross-site cookie sending.

// path:
// Controls URL paths that receive the cookie.

// IMPORTANT:

// This is only an illustration of cookie handling.

// A real authentication system must:
// - Verify credentials.
// - Generate a secure session/token.
// - Use appropriate expiration.
// - Apply secure cookie options.
// - Validate requests and user permissions.

// 18. URL STATE MANAGEMENT

// URL state management means storing application state inside the URL.

// Example:

// /products?search=mobile&category=electronics&page=2

// This URL contains:

// Search = mobile.
// Category = electronics.
// Page = 2.

// Why is URL state useful?

// 1. Users can bookmark filtered pages.
// 2. Users can share search results.
// 3. Browser back/forward works.
// 4. Pages can load with the correct filters.
// 5. Search engines can understand useful URLs.

// Common URL state values:

// Search.
// Pagination.
// Sorting.
// Filters.
// Categories.

// Next.js provides hooks to work with URLs.

// useSearchParams()
// Reads query parameters.

// usePathname()
// Reads the current route path.

// useRouter()
// Navigates and updates URLs.

// A. useSearchParams()

// "use client";

// import { useSearchParams } from "next/navigation";

// export default function SearchInfo() {
//
//     const searchParams = useSearchParams();
//
//     const search = searchParams.get("search");
//
//     const page = searchParams.get("page");
//
//     return (
//         <div>
//             <p>Search: {search}</p>
//             <p>Page: {page}</p>
//         </div>
//     );
// }

// URL:

// /products?search=mobile&page=2

// search = "mobile"
// page = "2"

// IMPORTANT:

// useSearchParams() returns a read-only URLSearchParams-like object.

// Do not modify it directly.

// B. usePathname()

// "use client";

// import { usePathname } from "next/navigation";

// export default function CurrentPath() {
//
//     const pathname = usePathname();
//
//     return <p>Current path: {pathname}</p>;
// }

// Example:

// URL:
// /products/101

// pathname:
// /products/101

// C. USE ROUTER TO UPDATE THE URL

// "use client";

// import {
//     useRouter,
//     usePathname,
//     useSearchParams
// } from "next/navigation";

// export default function SearchBox() {
//
//     const router = useRouter();
//
//     const pathname = usePathname();
//
//     const searchParams = useSearchParams();
//
//     function handleSearch(value) {
//
//         // Create a writable copy.
//         const params = new URLSearchParams(
//             searchParams.toString()
//         );
//
//         // Update search parameter.
//         if (value) {
//             params.set("search", value);
//         } else {
//             params.delete("search");
//         }
//
//         // Reset pagination when search changes.
//         params.set("page", "1");
//
//         // Update URL without a full page reload.
//         router.replace(
//             `${pathname}?${params.toString()}`,
//             { scroll: false }
//         );
//     }
//
//     return (
//         <input
//             placeholder="Search products"
//             onChange={(event) => handleSearch(event.target.value)}
//         />
//     );
// }

// Explanation:

// URLSearchParams:
// Helps create and modify query strings.

// params.set():
// Adds or updates a parameter.

// params.delete():
// Removes a parameter.

// router.replace():
// Changes URL without adding another history entry.

// scroll: false:
// Prevents automatic scrolling to the top.

// IMPORTANT:

// For a real search box, use debouncing.

// Otherwise, every keystroke may trigger a navigation or data request.

// 19. SEARCH AND PAGINATION

// Search and pagination are common features in production applications.

// Example URL:

// /products?search=mobile&page=2&limit=10

// Search:
// mobile

// Page:
// 2

// Limit:
// 10 products per page.

// A. READ URL PARAMETERS IN SERVER COMPONENT

// app/products/page.js

// export default async function ProductsPage({ searchParams }) {
//
//     const params = await searchParams;
//
//     const search = params.search || "";
//
//     const page = Number(params.page) || 1;
//
//     const limit = 10;
//
//     // Ensure the page number is valid.
//     const currentPage = Math.max(1, page);
//
//     // Calculate how many records to skip.
//     const skip = (currentPage - 1) * limit;
//
//     // Fetch products from MongoDB or another database.
//
//     const products = await db.product.findMany({
//         where: {
//             name: {
//                 contains: search,
//                 mode: "insensitive"
//             }
//         },
//         skip,
//         take: limit
//     });
//
//     return (
//         <div>
//             <h1>Products</h1>
//
//             {products.map(product => (
//                 <p key={product.id}>{product.name}</p>
//             ))}
//         </div>
//     );
// }

// Explanation:

// searchParams:
// Reads the query string.

// search:
// Stores the user's search value.

// page:
// Stores the current page.

// limit:
// Number of products per page.

// skip:
// Number of records to ignore.

// take:
// Number of records to fetch.

// IMPORTANT:

// This is an illustrative database query.

// Exact search syntax depends on the database and ORM you use.

// B. PAGINATION CALCULATION

// Suppose:

// Total products = 100
// Products per page = 10

// Total pages:

// Math.ceil(100 / 10)

// Result:
// 10 pages.

// Page 1:

// skip = (1 - 1) * 10
// skip = 0

// Page 2:

// skip = (2 - 1) * 10
// skip = 10

// Page 3:

// skip = (3 - 1) * 10
// skip = 20

// Formula:

// skip = (page - 1) * limit;

// C. PAGE NAVIGATION

// import Link from "next/link";

// export default function Pagination({ currentPage, totalPages }) {
//
//     return (
//         <div>
//             {currentPage > 1 && (
//                 <Link href={`?page=${currentPage - 1}`}>
//                     Previous
//                 </Link>
//             )}
//
//             <span>
//                 Page {currentPage} of {totalPages}
//             </span>
//
//             {currentPage < totalPages && (
//                 <Link href={`?page=${currentPage + 1}`}>
//                     Next
//                 </Link>
//             )}
//         </div>
//     );
// }

// IMPORTANT:

// In a real search page, preserve existing query parameters when changing the page.

// Example:

// /products?search=mobile&category=electronics&page=3

// Clicking Next should preserve:

// search=mobile
// category=electronics

// Only page should change.

// D. CURSOR-BASED PAGINATION

// Two common pagination approaches:

// 1. OFFSET PAGINATION
// 2. CURSOR PAGINATION

// OFFSET PAGINATION:

// Uses skip and take.

// Example:

// skip: 20
// take: 10

// Suitable for:
// Small and medium datasets.
// Traditional numbered pagination.

// Disadvantage:

// Large offsets can become expensive.

// CURSOR PAGINATION:

// Uses the last record's unique identifier or another stable sorting value.

// Example:

// /products?cursor=product101

// The next request fetches records after product101.

// Suitable for:
// Large datasets.
// Infinite scrolling.
// Activity feeds.
// Frequently changing data.

// Advantages:

// Better performance for large datasets when supported by appropriate indexes.

// IMPORTANT:

// Use stable sorting and an indexed cursor field.

// Do not assume cursor pagination and offset pagination behave identically.

// 20. WHERE TO USE WHAT - REAL-WORLD DECISION

// SERVER COMPONENTS:

// Use for:
// Initial page rendering.
// Database queries.
// Product listings.
// Blog pages.
// SEO-friendly content.

// CLIENT COMPONENTS:

// Use for:
// Forms with interactive behaviour.
// Shopping carts.
// Click handlers.
// Search input.
// Modals.
// Browser APIs.

// SUSPENSE:

// Use for:
// Slow components.
// Streaming content.
// Independent loading sections.

// CACHE COMPONENTS:

// Use for:
// Reusing expensive query results.
// Reusing public content.
// Improving repeated data access.

// SERVER ACTIONS:

// Use for:
// Creating records.
// Updating records.
// Deleting records.
// Submitting forms.

// ROUTE HANDLERS:

// Use for:
// REST APIs.
// Third-party integrations.
// Webhooks.
// Mobile app communication.
// Custom HTTP endpoints.

// useActionState:

// Use for:
// Form results.
// Pending state.
// Validation messages.

// revalidatePath:

// Use for:
// Refreshing a particular route.

// revalidateTag:

// Use for:
// Marking related cached data stale.

// updateTag:

// Use for:
// Immediately expiring tagged cached data after a user-triggered mutation.

// refresh():

// Use for:
// Refreshing current route's dynamic work from a Server Action.

// URL STATE:

// Use for:
// Search.
// Filters.
// Pagination.
// Sorting.

// 21. FINAL REVISION - IMPORTANT CONCEPTS

// RSC:
// React Server Components.

// Server Components:
// Default components in App Router.
// Execute component logic on the server.

// Client Components:
// Components marked with "use client".
// Support hooks, events and browser APIs.

// Composition:
// Combine Server and Client Components through supported props and children.

// Static Rendering:
// Reuse prerendered output.

// Dynamic Rendering:
// Render request-dependent content.

// Streaming:
// Send HTML progressively.

// Suspense:
// Displays fallback while a component is waiting.

// PPR:
// Combines prerendered static content with dynamic streamed content.

// Async Server Components:
// Fetch data using async/await.

// Parallel Fetching:
// Independent requests run together.

// Sequential Fetching:
// One request depends on another.

// Client-Side Fetching:
// Retrieve data from the browser.

// Cache Components:
// Cache pages, functions or components.

// "use cache":
// Marks a function/component as cacheable.

// cacheLife():
// Defines cache lifetime.

// cacheTag():
// Attaches tags to cached results.

// Time-Based Revalidation:
// Refreshes cached information according to time.

// revalidatePath():
// Invalidates a particular route.

// revalidateTag():
// Marks tagged data stale.

// updateTag():
// Immediately expires tagged data.

// refresh():
// Refreshes dynamic work in the current route.

// Server Actions:
// Server-side functions for mutations.

// useActionState():
// Manages Action result and pending state.

// Route Handlers:
// Create HTTP API endpoints.

// NextRequest:
// Enhanced request object.

// NextResponse:
// Enhanced response object.

// useSearchParams():
// Reads URL query parameters.

// usePathname():
// Reads current route path.

// useRouter():
// Performs programmatic navigation.

// Pagination:
// Divides large datasets into smaller pages.

// Search:
// Retrieves matching records based on user input.
