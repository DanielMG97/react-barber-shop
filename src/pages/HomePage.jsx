import "./../assets/styles/HomePage.css";
import { Link } from "react-router-dom";


export const HomePage = () => {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="title">Bienvenido a Barbería Elite</h1>
        <p className="subtitle">Corte. Estilo. Confianza.</p>
        <div className="nav-buttons">
          <Link to="/barberos" className="btn">Nuestros Barberos</Link>
          <Link to="/clientes" className="btn">Clientes</Link>
          
        </div>
      </div>
    </div>
  );
};