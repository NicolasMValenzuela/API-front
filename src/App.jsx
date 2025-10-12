import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Views/Navbar";
import Catalogo from "./Views/Catalogo";
import Login from "./components/Login";
import Contacto from "./Views/Contacto";
import Inicio from './Views/Inicio';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/Inicio" element={<Inicio />} />

      </Routes>
    </>
  );
}

export default App;
