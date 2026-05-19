"use client";
import "../app/forms.css";
export default function Register({ setScreen }) {
  return (
    <div className="form-page">
      <div className="form-card">
        <h1 className="form-title">Crear una Cuenta</h1>

        <div className="form-group">
          <label>Nombre:</label>
          <input type="text" placeholder="Ingrese su nombre" />
        </div>

        <div className="form-group">
          <label>Correo:</label>
          <input type="email" placeholder="Ingrese su correo" />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input type="password" placeholder="Ingrese su contraseña" />
        </div>

        <div className="form-group">
          <label>Confirma Contraseña:</label>
          <input type="password" placeholder="Confirme su contraseña" />
        </div>

        <button className="form-btn">Registrarse</button>

        <p className="form-switch">
          ¿Ya tienes cuenta?{" "}
          <span onClick={() => setScreen("login")}>Iniciar Sesión</span>
        </p>
      </div>
    </div>
  );
}