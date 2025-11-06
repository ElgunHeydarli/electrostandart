import App from "@/App";
import Home from "@/pages/HomePage";
import { News } from "@/pages/News";
import Contact from "@/pages/Contact";
import { About } from "@/pages/AboutPage";
import { Products } from "@/pages/Products";
import { OurServices } from "@/pages/OurServices";
import { NewsDetail } from "@/pages/News/NewsDetail";
import ProductDetails from "@/pages/Products/ProductDetails";
import ProductItemDetails from "@/pages/Products/ProductItemDetails";
import OurServicesDetails from "@/pages/OurServices/OurServicesDetails";

import { createBrowserRouter, Navigate } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/our-services", element: <OurServices /> },
      { path: "/our-services/:servicesSlug", element: <OurServicesDetails /> },
      { path: "/news", element: <News /> },
      { path: "/news/:id", element: <NewsDetail /> },
      { path: "/products", element: <Products /> },
      { path: "/products/category/:categorySlug", element: <ProductDetails /> },
      {
        path: "/products/category/:categorySlug/:productSlug",
        element: <ProductItemDetails />,
      },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <Navigate to={"/"} replace /> },
    ],
  },
]);
