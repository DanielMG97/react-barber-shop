import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BarberosPage } from "../pages/BarberosPage";
import { HomePage } from "../pages/HomePage";
import { ClientesPage } from "../pages/ClientesPage";

// ...otros

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} /> {/* Ruta raíz */}
        <Route path="/barberos" element={<BarberosPage />} />
        <Route path="/clientes" element={<ClientesPage />} />
   
    
      </Routes>
    </BrowserRouter>
  );
};
