import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ErrorPage from "./components/Layout/ErrorPage";
import Home from "./pages/Home";

const page = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      hydrateFallbackElement: <p className="blind">Loading</p>,
      children: [
        {
          errorElement: <ErrorPage />,
          children: [
            { index: true, element: <Home /> },
            { path: "about", lazy: page(() => import("./pages/About")) },
            { path: "furniture", lazy: page(() => import("./pages/Furniture")) },
            { path: "furniture/:slug", lazy: page(() => import("./pages/ProductDetail")) },
            { path: "collections", lazy: page(() => import("./pages/Collections")) },
            { path: "collections/:slug", lazy: page(() => import("./pages/CollectionDetail")) },
            { path: "services", lazy: page(() => import("./pages/Services")) },
            { path: "inspiration", lazy: page(() => import("./pages/Inspiration")) },
            { path: "contact", lazy: page(() => import("./pages/Contact")) },
            { path: "wishlist", lazy: page(() => import("./pages/Wishlist")) },
            { path: "*", lazy: page(() => import("./pages/NotFound")) },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);
