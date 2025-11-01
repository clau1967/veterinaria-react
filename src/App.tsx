import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Citas from "./pages/Citas";
import Consultorios from "./pages/Consultorios";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/citas" element={<Citas />} />
      <Route path="/consultorios" element={<Consultorios />} />
    </Routes>
  );
}
