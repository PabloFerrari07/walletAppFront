import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/authService";
import "../assets/index.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate(); // para redireccionar

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      localStorage.setItem("token", data.token); // guardar token
      setMensaje("Inicio de sesión exitoso");

      // Redireccionar al dashboard
      navigate("/dashboard");
    } catch (err) {
      setMensaje("Credenciales inválidas");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-login">
      <h2 className="text-xl font-bold mb-4">Login</h2>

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
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Iniciar sesión
      </button>

      {/* Botón para ir al registro */}
      <div className="mt-4">
        <p>¿No tenés cuenta?</p>
        <Link
          to="/register"
          className="text-blue-600 underline hover:text-blue-800"
        >
          Registrate
        </Link>
      </div>

      {mensaje && <p className="mt-2 text-red-500">{mensaje}</p>}
    </form>
  );
}
