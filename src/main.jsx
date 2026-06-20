import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Home.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom"; 
import Home from './Home.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Home,
  },
  {


  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
);
