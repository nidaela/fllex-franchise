import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "@/layouts/AppLayout";

// Lazy load pages for better performance
const GetMobiLandingRestyled = lazy(() => import("@/features/landing/GetMobiLandingRestyled"));
const Home = lazy(() => import("@/pages/Home"));
const Revenues = lazy(() => import("@/pages/Revenues"));
const Solutions = lazy(() => import("@/pages/Solutions"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const Contact = lazy(() => import("@/pages/Contact"));
const About = lazy(() => import("@/pages/About"));
const Lead = lazy(() => import("@/pages/Lead"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense
        fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}
      >
        <GetMobiLandingRestyled />
      </Suspense>
    ),
  },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Home />
          </Suspense>
        ),
      },
      {
        path: "revenues",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Revenues />
          </Suspense>
        ),
      },
      {
        path: "solutions",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Solutions />
          </Suspense>
        ),
      },
      {
        path: "pricing",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Pricing />
          </Suspense>
        ),
      },
      {
        path: "contact",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "about",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <About />
          </Suspense>
        ),
      },
      {
        path: "lead",
        element: (
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">Loading...</div>
            }
          >
            <Lead />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "*",
    element: (
      <Suspense
        fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}
      >
        <NotFound />
      </Suspense>
    ),
  },
]);
