import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Technology } from "./pages/Technology";
import { ArticleDetail } from "./pages/ArticleDetail";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "technology", Component: Technology },
      { path: "article/:id", Component: ArticleDetail },
      { path: "*", Component: NotFound },
    ],
  },
]);
