import { useState } from "react";

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Mensaje enviado:", form);
    alert("Mensaje enviado correctamente ✅");
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <section>
      <h2>Contáctanos</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nombre" value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <textarea placeholder="Mensaje" value={form.mensaje}
          onChange={(e) => setForm({ ...form, mensaje: e.target.value })} required />
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
