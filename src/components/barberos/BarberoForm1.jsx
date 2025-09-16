// BarberoForm.jsx
import { useState, useEffect } from "react";
import { createBarbero, updateBarbero, getBarberoById } from "./barberoservice";

const initialState = {
  id: "",
  nombre: "",
  apellido: "",
  dni: "",
  telefono: "",
  email: ""
};

export const BarberoForm1 = ({ editId = null, onSaved }) => {
  const [form, setForm] = useState(initialState);

  // Si llega editId, cargamos datos existentes
  useEffect(() => {
    if (editId) {
      const existing = getBarberoById(editId);
      if (existing) setForm(existing);
    }
  }, [editId]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editId) {
      updateBarbero(form);
    } else {
      createBarbero(form);
    }
    setForm(initialState);
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit} className="border p-3 rounded">
      <h5 className="mb-3">{editId ? "Editar Barbero" : "Nuevo Barbero"}</h5>

      {/* ID solo en edición */}
      {editId && (
        <div className="mb-2">
          <label className="form-label">ID</label>
          <input
            type="text"
            name="id"
            value={form.id}
            readOnly
            className="form-control"
          />
        </div>
      )}

      {["nombre","apellido","dni","telefono","email"].map(field => (
        <div className="mb-2" key={field}>
          <label className="form-label">
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </label>
          <input
            type="text"
            name={field}
            value={form[field]}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
      ))}

      <button type="submit" className="btn btn-primary mt-2">
        {editId ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
};