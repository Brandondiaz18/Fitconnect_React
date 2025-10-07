import { useUser } from "../context/UserContext";

export default function Perfil() {
  const { user } = useUser();

  if (!user) return <p>Debes iniciar sesión para ver tu perfil.</p>;

  return (
    <section>
      <h2>Perfil de usuario</h2>
      <p><strong>Nombre:</strong> {user.name}</p>
      <p><strong>Correo:</strong> {user.email}</p>
    </section>
  );
}
