// BarberosList.jsx
import React, { useState, useEffect } from "react";
import { getBarberos } from "./barberoservice";
import { BarberoView } from "./BarberoView";

export const BarberosList = () => {
  const [barberos, setBarberos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBarberos();
        setBarberos(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los barberos.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Cargando barberos...</div>;
  if (error) return <div className="text-danger">{error}</div>;

  return (
    <div className="container-fluid min-vh-100 d-flex flex-column bg-light">  
      <div className="row bg-secondary text-white py-3 mb-3">
        <div className="col text-center">
          <h4>Listado de Barberos</h4>
        </div>
      </div>  

      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center m-0">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>DNI</th>
              <th>Teléfono</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {barberos.map(barbero => (
              <BarberoView key={barbero.id} {...barbero} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
