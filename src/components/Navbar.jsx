"use client";

import { usePathname, useRouter } from "next/navigation";
import logo from "../img/logo.png";
import { useAuth } from "@/context/AuthContext";

const PUBLIC_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/vuelos", label: "Vuelos" },
];

const AUTH_LINKS = [
  { href: "/mis-reservas", label: "Mis Reservas" },
];

const ADMIN_LINKS = [
  { href: "/admin", label: "Vuelos Admin" },
  { href: "/admin/reclamos", label: "Reclamos" },
  { href: "/admin/usuarios", label: "Usuarios" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const { session, status, logout, hasRole } = useAuth();

  const isAuth = status === "authenticated";

  const links = [
    ...PUBLIC_LINKS,
    ...(isAuth ? AUTH_LINKS : []),
    ...(hasRole("ADMIN") ? ADMIN_LINKS : []),
  ];

  const onLogout = () => {
    logout();
    router.push("/");
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (!pathname.startsWith(href)) return false;
    // Si otro link más específico también matchea, ese gana.
    const moreSpecific = links.some(
      (l) =>
        l.href !== href &&
        l.href.startsWith(href) &&
        pathname.startsWith(l.href)
    );
    return !moreSpecific;
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => router.push("/")} style={{ cursor: "pointer" }}>
        <img src={logo.src} alt="logo" className="logo-img" />
        <div className="logo-text">
          <h1>AIRLINE</h1>
          <p>Reservation System</p>
        </div>
      </div>

      <div className="navbar-links">
        {links.map((l) => (
          <button
            key={l.href}
            className={isActive(l.href) ? "active" : ""}
            onClick={() => router.push(l.href)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="navbar-buttons">
        {isAuth ? (
          <>
            <span className="navbar-user" title={session?.email}>
              {session?.fullName}
            </span>
            <button className="btn-register" onClick={onLogout}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <>
            <button className="btn-login" onClick={() => router.push("/login")}>
              Iniciar Sesión
            </button>
            <button className="btn-register" onClick={() => router.push("/register")}>
              Registrarse
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
