import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./Home.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./Home.jsx";
import SelectTemplate from "./page/SelectTemplate.jsx";
import About from "./page/About.jsx";
import CreatTemplate from "./page/CreatTemplate.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/select-template",
    Component: SelectTemplate,
  },
  {
    path: "/about",
    Component: About,
  },

  {
    path: "/creat-template",
    Component: CreatTemplate,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
);
