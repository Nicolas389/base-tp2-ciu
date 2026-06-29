import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { User, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Field } from "../components/ui/Field";
import { Spinner } from "../components/ui/Spinner";
import { useUser } from "../context/UserContext";
import { getUsers } from "../api";

// Contraseña fija para el login simulado
const PASSWORD_FIJA = "1234";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [nickName, setNickName] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass]  = useState(false);
  const [loading, setLoading]    = useState(false);
  const [error, setError]        = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!nickName.trim() || !password.trim()) {
      setError("Completá todos los campos.");
      return;
    }

    setLoading(true);
    try {
      // GET /users → verificar si el nickName existe
      const users = await getUsers();
      const found = users.find(u => u.nickName === nickName.trim());

      if (!found) {
        setError("El nickName no existe. ¿Querés registrarte?");
        return;
      }

      // Validación local de contraseña
      if (password !== PASSWORD_FIJA) {
        setError("Contraseña incorrecta.");
        return;
      }

      // Guardar en contexto y localStorage
      login(found);
      navigate("/home");
    } catch (err: any) {
      setError(err.message ?? "Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "4rem 1rem",
    }}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <p className="as-overline" style={{ marginBottom: "0.75rem" }}>Inicio de sesión</p>
        <h1 style={{ marginBottom: "0.5rem" }}>Bienvenid@<span style={{ color: "var(--as-green)" }}>.</span></h1>
        <p className="as-text-muted" style={{ marginBottom: "2rem", fontSize: "0.875rem" }}>
          Ingresá con tu <strong style={{ color: "var(--as-text)" }}>nickName</strong> para continuar.
        </p>

        <div className="as-card">
          <form className="as-card__body" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Field
              label="NickName"
              value={nickName}
              onChange={e => setNickName(e.target.value)}
              placeholder="ej: valen_ruiz"
              icon={<User size={14} />}
              required
            />
            <Field
              label="Contraseña"
              type={showPass ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              icon={<Lock size={14} />}
              suffix={
                <button type="button" onClick={() => setShowPass(v => !v)}
                  style={{ color: "var(--as-text-muted)", background: "none", border: "none", cursor: "pointer", display: "flex" }}>
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              }
              required
            />

            {error && <p className="as-field-error">{error}</p>}

            <button type="submit" className="as-btn as-btn--primary" disabled={loading} style={{ width: "100%", marginTop: "0.5rem" }}>
              {loading ? <Spinner size={14} /> : <ArrowRight size={14} />}
              {loading ? "Verificando..." : "Ingresar"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.8125rem", color: "var(--as-text-muted)" }}>
          ¿No tenés cuenta?{" "}
          <Link to="/register" style={{ color: "var(--as-green)", fontWeight: 700 }}>Registrate</Link>
        </p>

        {/* Info del flujo */}
        <div className="as-info-box" style={{ marginTop: "1.5rem" }}>
          <p className="as-info-box__title">Cómo funciona</p>
          <div className="as-step"><span className="as-step__num">1</span><span className="as-step__text">GET /users → verifica si el nickName existe</span></div>
          <div className="as-step"><span className="as-step__num">2</span><span className="as-step__text">Contraseña validada localmente</span></div>
          <div className="as-step"><span className="as-step__num">3</span><span className="as-step__text">Usuario guardado en useContext + localStorage</span></div>
          <div className="as-step"><span className="as-step__num">4</span><span className="as-step__text">Rutas protegidas habilitadas</span></div>
        </div>
      </div>
    </div>
  );
}
