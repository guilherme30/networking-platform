import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home";
import Init from "./pages/Init";
import InitialRegister from "./pages/InitialRegister";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Init />,
    // children: [
    //   { path: "/", element: <Home /> },
    //   { path: "/register", element: <Register /> },
    // ],
  },
  {
    path: "/initial-register",
    element: <InitialRegister />,
  },
  {
    path: "/home",
    element: <Home />,
  },
]);
