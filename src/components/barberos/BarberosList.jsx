// BarberosList.jsx
import React, { useState, useEffect } from "react";
import { getBarberos } from "./barberoservice";
import { BarberoView } from "./BarberoView";

export const BarberosList = () => {
  const [barberos, setBarberos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBarberos = async () => {
      try {
        const data = await getBarberos();
        setBarberos(data);
      } catch (err) {
        console.error("Error fetching barberos:", err);
        setError("No se pudieron cargar los barberos.");
      } finally {
        setLoading(false);
      }
    };

    fetchBarberos();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid min-vh-100 d-flex flex-column bg-light">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando barberos...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid min-vh-100 d-flex flex-column bg-light">
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-start bg-light">
      
      <div className="table-responsive" style={{ maxWidth: "80%" }}>
        <table
          className="table table-bordered table-striped text-center m-0"
          role="table"
          aria-label="Lista de barberos"
        >
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Apellido</th>
              <th scope="col">DNI</th>
              <th scope="col">Teléfono</th>
              <th scope="col">Email</th>
            </tr>
          </thead>
          <tbody>
            {barberos.length > 0 ? (
              barberos.map((barbero) => (
                <BarberoView key={barbero.id} {...barbero} />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-muted">
                  No hay barberos disponibles
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
