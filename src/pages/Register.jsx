import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    id_objetivo: 1, // valor por defecto
  });

  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  // 📝 Manejar cambios en los campos
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🚀 Enviar formulario al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje("✅ Usuario registrado con éxito. Redirigiendo...");
        setFormData({ nombre: "", email: "", password: "", id_objetivo: 1 });

        // Espera 2 segundos y redirige al login
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMensaje(`❌ Error: ${data.error || "No se pudo registrar"}`);
      }
    } catch (error) {
      setMensaje("⚠️ Error de conexión con el servidor");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">Registro de Usuario</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-96 space-y-4"
      >
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <select
          name="id_objetivo"
          value={formData.id_objetivo}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value={1}>Pérdida de peso</option>
          <option value={2}>Ganancia muscular</option>
          <option value={3}>Mantenimiento</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition"
        >
          Registrarse
        </button>
      </form>

      {mensaje && <p className="mt-4 text-center">{mensaje}</p>}
    </div>
  );
}

export default Register;
