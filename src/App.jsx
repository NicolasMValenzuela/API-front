
import React from 'react'
import './App.css'
import Navbar from './Views/Navbar'
import Catalogo from './views/Catalogo'
import Inicio from './Views/Inicio'
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/Inicio" element={<Inicio />} />
        <Route path="/" element={<Inicio />} /> 
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/finanzas" element={<div>Finanzas - En construcción</div>} />
        <Route path="/contacto" element={<div>Contacto - En construcción</div>} />
      </Routes>
    </>
  );
}

export default App
