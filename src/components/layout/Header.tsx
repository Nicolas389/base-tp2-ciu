import React from "react";
import { NavLink, useNavigate } from "react-router";
import { Home, PenSquare, UserCircle, LogOut } from "lucide-react";
import { useUser } from "../../context/UserContext";

export function Header() {
  const { isLoggedIn, logout, user } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="as-header">
      <NavLink to={isLoggedIn ? "/home" : "/login"} className="as-logo" style={{ textDecoration: "none" }}>
        anti<span className="as-logo__dash">-</span>social
        <span className="as-logo__badge">UNAHUR</span>
      </NavLink>

      {isLoggedIn ? (
        <nav className="as-nav">
          <NavLink to="/home" className={({ isActive }) => `as-nav__btn ${isActive ? "as-nav__btn--active" : ""}`}>
            <Home size={14} /> <span>Home</span>
          </NavLink>
          <NavLink to="/crear" className={({ isActive }) => `as-nav__btn ${isActive ? "as-nav__btn--active" : ""}`}>
            <PenSquare size={14} /> <span>Crear</span>
          </NavLink>
          <NavLink to="/perfil" className={({ isActive }) => `as-nav__btn ${isActive ? "as-nav__btn--active" : ""}`}>
            <UserCircle size={14} /> <span>Perfil</span>
          </NavLink>
          <button className="as-nav__btn" onClick={handleLogout} title="Cerrar sesión">
            <LogOut size={14} />
          </button>
        </nav>
      ) : (
        <nav className="as-nav">
          <NavLink to="/login" className={({ isActive }) => `as-nav__btn ${isActive ? "as-nav__btn--active" : ""}`}>
            Login
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => `as-nav__btn ${isActive ? "as-nav__btn--active" : ""}`}>
            Registro
          </NavLink>
        </nav>
      )}
    </header>
  );
}
