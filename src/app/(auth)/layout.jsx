// Layout sin Navbar/Footer para login y registro.
// La protección "si ya estás autenticado, redirige" la hace cada page,
// porque acá el layout es server-component y no puede leer estado de auth.
export default function AuthLayout({ children }) {
  return <div className="app-wrapper">{children}</div>;
}
