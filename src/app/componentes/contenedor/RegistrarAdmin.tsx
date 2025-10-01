import { useState } from "react";

const RegistrarAdmin = () => {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Debes iniciar sesión como administrador");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/admin/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // enviamos el token
        },
        body: JSON.stringify({ usuario, contrasena }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error al registrar administrador");
        return;
      }

      setMensaje("Administrador registrado correctamente");
      setUsuario("");
      setContrasena("");
    } catch (err) {
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="registrar-admin-container">
      <div className="registrar-admin-content">
        <h2 className="registrar-admin-title">Registrar Administrador</h2>

        {mensaje && <p className="mensaje-exito">{mensaje}</p>}
        {error && <p className="mensaje-error">{error}</p>}

        <form onSubmit={handleSubmit} className="registrar-admin-form">
          <label htmlFor="usuario" className="form-label">
            Usuario
          </label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
            className="form-input"
            placeholder="Ingresa tu usuario"
          />

          <label htmlFor="contrasena" className="form-label">
            Contraseña
          </label>
          <input
            id="contrasena"
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
            className="form-input"
            placeholder="Ingresa tu contraseña"
          />

          <button type="submit" className="btn-registrar">
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrarAdmin;
