import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Home ships in the main bundle; inner pages load on first visit.
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "projects", lazy: () => import("./pages/ProjectsPage").then((m) => ({ Component: m.ProjectsPage })) },
      { path: "projects/:id", lazy: () => import("./pages/ProjectDetailPage").then((m) => ({ Component: m.ProjectDetailPage })) },
      { path: "about", lazy: () => import("./pages/AboutPage").then((m) => ({ Component: m.AboutPage })) },
      { path: "contact", lazy: () => import("./pages/ContactPage").then((m) => ({ Component: m.ContactPage })) },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
