import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/index.css";

const GastoModal = ({ cerrar, recargar, gasto, modoEdicion }) => {
  const [monto, setMonto] = useState(gasto ? gasto.monto : "");
  const [descripcion, setDescripcion] = useState(
    gasto ? gasto.descripcion : ""
  );
  const [fecha, setFecha] = useState(
    gasto
      ? gasto.fecha.substring(0, 10)
      : new Date().toISOString().substring(0, 10)
  );
  const [categoriaId, setCategoriaId] = useState(
    gasto ? gasto.categoriaId : ""
  );
  const [categorias, setCategorias] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const obtenerCategorias = async () => {
      try {
        const response = await axios.get(
          "https://localhost:7263/api/Categoria/categorias",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setCategorias(response.data);
      } catch (error) {
        console.error("Error al obtener categorias:", error);
      }
    };

    obtenerCategorias();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoriaId) {
      alert("Por favor, selecciona una categoría.");
      return;
    }

    const categoriaSeleccionada = categorias.find(
      (c) => c.id === parseInt(categoriaId)
    );

    const gastoEnviar = {
      id: gasto ? gasto.id : 0,
      monto: parseFloat(monto),
      fecha: new Date(fecha).toISOString(),
      descripcion,
      categoriaId: categoriaSeleccionada.id,
      categoriaNombre: categoriaSeleccionada.nombre,
    };

    try {
      if (modoEdicion) {
        await axios.put(
          `https://localhost:7263/api/Gasto/ActualizarGasto/${gastoEnviar.id}`,
          gastoEnviar,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        alert("Gasto actualizado correctamente");
      } else {
        await axios.post(
          "https://localhost:7263/api/Gasto/RegistrarGasto",
          gastoEnviar,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        alert("Gasto registrado correctamente");
      }
      recargar();
      cerrar();
    } catch (error) {
      console.error("Error al guardar gasto:", error);
      alert("Error al guardar gasto.");
    }
  };

  return (
    <div className="div-modal-gasto">
      <div className="div-modal-content">
        <h2 className="text-xl mb-4">
          {modoEdicion ? "Editar Gasto" : "Registrar Gasto"}
        </h2>
        <form onSubmit={handleSubmit} className="form-gasto">
          <label className="input">
            Monto:
            <input
              type="number"
              step="0.01"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              required
              className="w-full border px-2 py-1 rounded"
            />
          </label>
          <label className="input">
            Fecha:
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
              className="w-full border px-2 py-1 rounded"
            />
          </label>
          <label className="input">
            Descripción:
            <input
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
              className="w-full border px-2 py-1 rounded"
            />
          </label>
          <label className="input">
            Categoría:
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
              className="w-full border px-2 py-1 rounded"
            >
              <option value="">-- Seleccione una categoría --</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={cerrar}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {modoEdicion ? "Actualizar" : "Registrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GastoModal;
