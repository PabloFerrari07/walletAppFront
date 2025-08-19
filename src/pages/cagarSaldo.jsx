export const cargarSaldo = async (monto) => {
  const token = localStorage.getItem("token");

  const response = await fetch("https://localhost:7263/api/Saldo/CargarSaldo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ montoActual: monto }),
  });

  const data = await response.json();
  return data;
};
