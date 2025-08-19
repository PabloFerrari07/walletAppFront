// src/components/AgregarSaldoModal.jsx
import { useState } from "react";
import { cargarSaldo } from "../pages/cagarSaldo";

export const AgregarSaldoModal = ({ isOpen, onClose, onSaldoAgregado }) => {
  const [monto, setMonto] = useState("");

  const handleAgregar = async () => {
    if (!monto || isNaN(monto)) return;

    try {
      await cargarSaldo(parseFloat(monto));
      onSaldoAgregado(); // Recargar saldo en dashboard
      onClose(); // Cerrar modal
      setMonto(""); // Reset
    } catch (error) {
      console.error("Error al cargar saldo:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Agregar Saldo</h2>
        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            onClick={handleAgregar}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};
