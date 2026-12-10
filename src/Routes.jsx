/* Routes.jsx - alle ruter samlet ét sted.

   Opgave:
   - Sæt routing op med react-router-dom, som I plejer (opgave 2.1).
   - I opgave 3.3 skifter I til createBrowserRouter + RouterProvider, så I kan bruge loaders.
   - Sider, der skal have en adresse:
     /login                      Login (uden sidebar og topbar)
     /backoffice                 Oversigt
     /backoffice/blogs           Blogs (+ opret og ret ét blogindlæg)
     /backoffice/reviews         Udtalelser (+ opret og ret)
     /backoffice/messages        Beskeder
     /backoffice/users           Brugere (+ opret og ret)
     alt andet                   404-siden
   - Backoffice-siderne skal vises inde i BackofficeLayout (sidebar + topbar).
     Start uden layoutet. I opgave 2.2 pakker I hver side ind i layoutet,
     og i opgave 3.3 bliver det til én layout-route med <Outlet />.
   - Backoffice må kun vises, når man er logget ind (ProtectedRoute, opgave 4.4). */

import { createBrowserRouter, Navigate } from "react-router-dom";
import { BackofficeLayout } from "./components/layouts/BackofficeLayout";
import { Blogs } from "./pages/blogs/Blogs";
import { Reviews } from "./pages/reviews/Reviews";
import { Overview } from "./pages/overview/Overview";
import { blogsLoader } from "./loaders/DataLoaders";
import { Error } from "./components/errorElement/Error";

export const routes = createBrowserRouter([
  { path: "/login", element: <h1>Login</h1> },
  {
    path: "/",
    index: true,
    element: <Navigate to='/backoffice' replace />,
  },
  {
    path: "/backoffice",
    element: <BackofficeLayout />,
    hydrateFallbackElement: <p>Loader...</p>,
    children: [
      { index: true, element: <Overview /> },
      { path: "blogs", element: <Blogs />, loader: blogsLoader, errorElement: <Error/>},
      { path: "messages", element: <h1>Beskeder</h1> },
      { path: "users", element: <h1>Brugere</h1> },
      { path: "reviews", element: <Reviews /> },
    ],
  },
  {
    path: "*",
    element: <h1>404</h1>,
  },
]);
