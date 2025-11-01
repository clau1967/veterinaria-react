// src/routes/routes.ts
import React from "react";
import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import Tutores from "../pages/Tutores";
import Citas from "../pages/Citas";
import Consultorios from "../pages/Consultorios";
import HistoriaClinica from "../pages/HistoriaClinica";
import Mascotas from "../pages/Mascotas";
import Reportes from "../pages/Reportes";
import Formulas from "../pages/Formulas";
import Veterinarios from "../pages/Veterinarios";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <div>Error 404: Ruta no definida.</div>,
  },
  { path: "/tutores", element: <Tutores /> },
  { path: "/citas", element: <Citas /> },
  { path: "/consultorios", element: <Consultorios /> },
  { path: "/historiaclinica", element: <HistoriaClinica /> },
  { path: "/mascotas", element: <Mascotas /> },
  { path: "/reportes", element: <Reportes /> },
  { path: "/formulas", element: <Formulas /> },
  { path: "/veterinarios", element: <Veterinarios /> },
]);

export default router;
