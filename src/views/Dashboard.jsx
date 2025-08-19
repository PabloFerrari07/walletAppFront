import React, { useEffect, useState } from "react";
import axios from "axios";
import GraficoSaldo from "./GraficoSaldo.jsx";
import GastoModal from "./GastoModal.jsx";
import CategoriaModal from "../services/CategoriaModal.jsx";
import { AgregarSaldoModal } from "../services/AgregarSaldoModal.jsx";

const Dashboard = () => {
  const [saldoARS, setSaldoARS] = useState(0); // saldo real en ARS
  const [saldoMostrado, setSaldoMostrado] = useState(0); // lo que se ve (ARS o USD)
  const [moneda, setMoneda] = useState("ARS"); // ARS | USD
  const [cambiandoMoneda, setCambiandoMoneda] = useState(false);

  const [gastos, setGastos] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [gastoSeleccionado, setGastoSeleccionado] = useState(null);
  const [mostrarCategoriaModal, setMostrarCategoriaModal] = useState(false);
  const [modalAgregarSaldo, setModalAgregarSaldo] = useState(false);

  const token = localStorage.getItem("token");

  const obtenerSaldo = async () => {
    try {
      const { data } = await axios.get(
        "https://localhost:7263/api/Saldo/ObtenerSaldo",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const monto = data?.montoActual ?? 0;
      setSaldoARS(monto);

      // si estoy viendo USD, recalculo en silencio contra el endpoint de resumen
      if (moneda === "USD") {
        await convertirSaldo("USD", monto);
      } else {
        setSaldoMostrado(monto);
      }
    } catch (error) {
      console.error("Error al obtener saldo:", error);
    }
  };

  const obtenerGastos = async () => {
    try {
      const { data } = await axios.get("https://localhost:7263/api/Gasto", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGastos(data);
    } catch (error) {
      console.error("Error al obtener gastos:", error);
    }
  };

  const eliminarGasto = async (id) => {
    const ok = window.confirm("¿Estás seguro de eliminar este gasto?");
    if (!ok) return;

    try {
      await axios.delete(
        `https://localhost:7263/api/Gasto/EliminarGasto/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Gasto eliminado correctamente.");
      await obtenerGastos();
      await obtenerSaldo(); // esto refresca saldoARS y saldoMostrado acorde a la moneda actual
    } catch (error) {
      console.error("Error al eliminar gasto:", error);
      alert("Hubo un error al eliminar el gasto.");
    }
  };

  useEffect(() => {
    obtenerSaldo();
    obtenerGastos();
  }, []);

  // si cambian los gastos, refresco saldo (negocio decide cómo impacta)
  useEffect(() => {
    obtenerSaldo();
  }, [gastos]);

  // ——— Conversión “invisible” ———
  const convertirSaldo = async (toCurrency, baseAmount = saldoARS) => {
    try {
      setCambiandoMoneda(true);
      const { data } = await axios.get(
        `https://localhost:7263/api/Saldo/ObtenerResumenMultiMoneda`,
        {
          params: { toCurrency },
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // tratamos de mapear posibles nombres típicos del dto
      const posibleMonto =
        data?.montoConvertido ??
        data?.montoEnMonedaDestino ??
        data?.convertedAmount;

      if (typeof posibleMonto === "number") {
        setSaldoMostrado(Number(posibleMonto.toFixed(2)));
      } else if (typeof data?.tasa === "number") {
        setSaldoMostrado(Number((baseAmount * data.tasa).toFixed(2)));
      } else {
        // fallback: si no viene nada reconocible, muestro ARS
        setSaldoMostrado(baseAmount);
        setMoneda("ARS");
      }
    } catch (err) {
      console.error("Error al convertir saldo:", err);
      // ante error, volver a ARS para no confundir al usuario
      setSaldoMostrado(baseAmount);
      setMoneda("ARS");
    } finally {
      setCambiandoMoneda(false);
    }
  };

  const cambiarMoneda = async () => {
    if (moneda === "ARS") {
      await convertirSaldo("USD");
      setMoneda("USD");
    } else {
      setMoneda("ARS");
      setSaldoMostrado(saldoARS);
    }
  };

  // el gráfico SIEMPRE se basa en ARS, así no mezclamos monedas con gastos
  const totalGastos = gastos.reduce((sum, g) => sum + g.monto, 0);
  const porcentajeRestante =
    saldoARS > 0 ? ((saldoARS - totalGastos) / saldoARS) * 100 : 0;

  return (
    <div className="div-dashboard">
      <h1 className="text-2xl font-bold mb-4">
        Saldo actual: ${saldoMostrado} {moneda}
        <button
          onClick={cambiarMoneda}
          disabled={cambiandoMoneda}
          className="ml-4 bg-gray-700 text-white px-2 py-1 rounded disabled:opacity-60"
          title={cambiandoMoneda ? "Convirtiendo..." : "Cambiar moneda"}
        >
          {moneda === "ARS" ? "USD" : "ARS"}
        </button>
      </h1>

      <GraficoSaldo porcentaje={porcentajeRestante} />

      <div className="mt-6">
        <button
          onClick={() => setModalAgregarSaldo(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          Agregar Saldo
        </button>

        <button
          onClick={() => {
            setModoEdicion(false);
            setMostrarModal(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 ml-4"
        >
          Registrar Gasto
        </button>

        <button
          onClick={() => setMostrarCategoriaModal(true)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 ml-4"
        >
          Agregar Categoría
        </button>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Gastos</h2>
        <ul>
          {gastos.map((gasto) => (
            <li
              key={gasto.id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <strong>{gasto.descripcion}</strong> - ${gasto.monto} -{" "}
                {gasto.categoriaNombre}
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setGastoSeleccionado(gasto);
                    setModoEdicion(true);
                    setMostrarModal(true);
                  }}
                  className="text-sm text-blue-500 hover:underline"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarGasto(gasto.id)}
                  className="text-sm text-red-500 hover:underline"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {mostrarCategoriaModal && (
        <CategoriaModal cerrar={() => setMostrarCategoriaModal(false)} />
      )}

      {mostrarModal && (
        <GastoModal
          cerrar={() => {
            setMostrarModal(false);
            setGastoSeleccionado(null);
          }}
          recargar={() => {
            obtenerGastos();
            obtenerSaldo();
          }}
          gasto={gastoSeleccionado}
          modoEdicion={modoEdicion}
        />
      )}

      <AgregarSaldoModal
        isOpen={modalAgregarSaldo}
        onClose={() => setModalAgregarSaldo(false)}
        onSaldoAgregado={() => {
          obtenerSaldo();
        }}
      />
    </div>
  );
};

export default Dashboard;
