import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [mensaje, setMensaje] = useState("Verificando sesión...");
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // Si no hay token, redirige al login
    if (!token) {
      navigate("/login");
      return;
    }

    // Verificar token en el backend
    fetch("http://localhost:5000/api/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          setUsuario(data);
          setMensaje(data.mensaje);
        } else {
          setMensaje("⚠️ Sesión expirada o token inválido");
          localStorage.removeItem("token");
          setTimeout(() => navigate("/login"), 1500);
        }
      })
      .catch((err) => {
        console.error(err);
        setMensaje("❌ Error al conectar con el servidor");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-6 rounded-xl shadow-lg text-center w-96">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <p>{mensaje}</p>

        {usuario && (
          <div className="mt-4">
            <p className="text-gray-600">
              Bienvenido, <strong>{usuario.email}</strong>
            </p>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
