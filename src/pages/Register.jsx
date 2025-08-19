import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- Importar el hook
import { register } from "../services/authService";
import "../assets/index.css";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate(); // <-- Crear instancia

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await register(nombre, email, password);
      setMensaje("Registro exitoso");

      // Redireccionar al login después de un pequeño retraso
      setTimeout(() => {
        navigate("/login");
      }, 1000); // espera 1 segundo para mostrar el mensaje
    } catch (err) {
      setMensaje("Error al registrar");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-register">
      <h2 className="text-xl font-bold mb-4">Registro</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="input input-name"
      />
      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input input-email"
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input input-password"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Registrarse
      </button>
      {mensaje && <p className="mt-2 text-red-500">{mensaje}</p>}
    </form>
  );
}
