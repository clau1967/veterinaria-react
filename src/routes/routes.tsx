import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import Citas from "../pages/Citas";
import Consultorios from "../pages/Consultorios";
import Formulas from "../pages/Formulas";
import Reportes from "../pages/Reportes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/citas",
    element: <Citas />,
  },
  {
    path: "/consultorios",
    element: <Consultorios />,
  },
  {
    path: "/formulas",
    element: <Formulas />,
  },
  {
    path: "/reportes",
    element: <Reportes />,
  },
]);

export default router;
