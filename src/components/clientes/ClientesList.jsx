import React, { useState, useEffect } from "react";
import { getClientes } from "./clienteservice";
import { ClientesView } from "./ClientesView";

export const ClientesList = () => {
  // 1. Estado para los clientes y el loading
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect para llamar a la API al montar
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getClientes();
        setClientes(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los clientes.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // array vacío = solo al primer render

  // 3. Mostrar estados de loading / error
  if (loading) return <div>Cargando clientes...</div>;
  if (error)   return <div className="text-danger">{error}</div>;

  // 4. Renderizar la tabla con los datos
  return (
    <>
    <div className="container-fluid min-vh-100 d-flex flex-column bg-light">  
    <div className="row bg-secondary text-white py-3 mb-3">
    <div className="col text-center">
      <h4>Listado de Clientes</h4>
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
                  <th>Fecha de Registro</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map(cliente => (
                  <ClientesView key={cliente.id} {...cliente} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      
    
 

    </>
  );
};
