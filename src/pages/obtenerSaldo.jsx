export const obtenerSaldo = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    "https://localhost:7263/api/Saldo/ObtenerSaldo",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();
  return data;
};
