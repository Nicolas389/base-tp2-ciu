import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { User, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Field } from "../components/ui/Field";
import { Spinner } from "../components/ui/Spinner";
import { registerUser } from "../api";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ nickName: "", nombre: "", password: "", confirm: "" });
  const [showPass, setShowPass]   = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = (): string => {
    if (!form.nickName.trim()) return "El nickName es requerido.";
    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres.";
    if (form.password !== form.confirm) return "Las contraseñas no coinciden.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError("");
    setLoading(true);
    try {
      // POST /users
      await registerUser({ nickName: form.nickName.trim(), nombre: form.nombre.trim(), password: form.password });
      navigate("/login");
    } catch (err: any) {
      setError(err.message ?? "No se pudo crear el usuario.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "4rem 1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
      {/* Left */}
      <div>
        <p className="as-overline" style={{ marginBottom: "0.75rem" }}>Registro</p>
        <h1 style={{ marginBottom: "1rem" }}>Crear<br /><span style={{ color: "var(--as-green)" }}>cuenta.</span></h1>
        <p className="as-text-muted" style={{ fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1.5rem" }}>
          El backend valida que el <strong style={{ color: "var(--as-text)" }}>nickName</strong> no exista previamente en la base de datos.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", borderLeft: "2px solid var(--as-green)", paddingLeft: "1rem" }}>
          <div className="as-endpoint">
            <span className="as-method as-method--post">POST</span>
            <div>
              <span className="as-endpoint__path">/users</span>
              <br />
              <span className="as-endpoint__desc">Crear nuevo usuario</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="as-card">
        <form className="as-card__body" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Field label="NickName" value={form.nickName} onChange={set("nickName")} placeholder="ej: valen_ruiz" icon={<User size={13} />} required />
          <Field label="Nombre completo" value={form.nombre} onChange={set("nombre")} placeholder="Valentina Ruiz" icon={<User size={13} />} />
          <Field
            label="Contraseña" type={showPass ? "text" : "password"}
            value={form.password} onChange={set("password")}
            placeholder="Mínimo 6 caracteres" icon={<Lock size={13} />}
            suffix={<button type="button" onClick={() => setShowPass(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--as-text-muted)", display: "flex" }}>{showPass ? <EyeOff size={13} /> : <Eye size={13} />}</button>}
            required
          />
          <Field
            label="Confirmar contraseña" type="password"
            value={form.confirm} onChange={set("confirm")}
            placeholder="Repetí la contraseña" icon={<Lock size={13} />}
            required
          />

          {error && <p className="as-field-error">{error}</p>}

          <button type="submit" className="as-btn as-btn--primary" disabled={loading} style={{ width: "100%", marginTop: "0.5rem" }}>
            {loading ? <Spinner size={14} /> : <ArrowRight size={14} />}
            {loading ? "Registrando..." : "Crear cuenta"}
          </button>

          <p style={{ textAlign: "center", fontSize: "0.8125rem", color: "var(--as-text-muted)" }}>
            ¿Ya tenés cuenta?{" "}
            <Link to="/login" style={{ color: "var(--as-green)", fontWeight: 700 }}>Iniciá sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
