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
