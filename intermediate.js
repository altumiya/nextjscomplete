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