"use client";

export default function Login({ setScreen }) {
  return (
    <div className="form-page">
      <div className="form-card">
        <h1 className="form-title">Iniciar Sesión</h1>

        <div className="form-group">
          <label>Correo:</label>
          <input type="email" placeholder="Ingrese su correo" />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input type="password" placeholder="Ingrese su contraseña" />
          <span className="form-link-small">Olvidé mi contraseña</span>
        </div>

        <button className="form-btn">Iniciar Sesión</button>

        <p className="form-switch">
          ¿No tienes cuenta?{" "}
          <span onClick={() => setScreen("register")}>Regístrate</span>
        </p>
      </div>
    </div>
  );
}