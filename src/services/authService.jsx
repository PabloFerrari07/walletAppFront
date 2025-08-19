// src/services/authService.js
const API_BASE = "https://localhost:7263/api/Auth";

export const login = async (email, passwordHash) => {
  const res = await fetch(`${API_BASE}/Login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, passwordHash }),
  });

  if (!res.ok) throw new Error("Login failed");

  return await res.json(); // esto debería incluir el token
};

export const register = async (nombre, email, passwordHash) => {
  const res = await fetch(`${API_BASE}/Register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nombre, email, passwordHash }),
  });

  if (!res.ok) throw new Error("Register failed");

  return await res.json(); // posiblemente también devuelve token
};
