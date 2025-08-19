// src/components/CategoriaModal.jsx
import { useState } from "react";
import axios from "axios";

export default function CategoriaModal({ onClose, onCategoriaAgregada }) {
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setError("El nombre no puede estar vacío.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://localhost:7263/api/Categoria/agregarCategoria",
        {
          nombre,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNombre("");
      setError("");
      onCategoriaAgregada(); // Actualiza categorías en GastoModal
      onClose(); // Cierra el modal
    } catch (err) {
      setError("Error al agregar la categoría.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Agregar nueva categoría</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre de la categoría"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full p-2 border rounded-xl mb-2"
          />
          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 text-black"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
