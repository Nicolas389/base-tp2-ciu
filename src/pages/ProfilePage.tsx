import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { LogOut, ArrowRight, MessageSquare } from "lucide-react";
import { Avatar, avatarColor } from "../components/ui/Avatar";
import { TagChip } from "../components/ui/TagChip";
import { Spinner } from "../components/ui/Spinner";
import { useUser } from "../context/UserContext";
import { getPostsByUser } from "../api";
import type { Post } from "../types";

export default function ProfilePage() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const [posts, setPosts]     = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    if (!user) return;
    // GET /posts?userId=xxx
    getPostsByUser(user.id)
      .then(setPosts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1rem" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
        <div>
          <p className="as-overline" style={{ marginBottom: "0.5rem" }}>Vista protegida · Solo logueados</p>
          <h1>Mi <span style={{ color: "var(--as-green)" }}>perfil.</span></h1>
        </div>
        <button className="as-btn as-btn--ghost" onClick={handleLogout}>
          <LogOut size={13} /> Cerrar sesión
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "1.5rem", alignItems: "start" }}>

        {/* Avatar card */}
        <div className="as-profile-card">
          <Avatar nickName={user.nickName} color={avatarColor(user.id)} size="lg" />
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "var(--as-font-display)", fontWeight: 800, fontSize: "1rem" }}>{user.nickName}</p>
            {user.nombre && <p className="as-text-muted" style={{ fontSize: "0.8125rem", marginTop: "0.25rem" }}>{user.nombre}</p>}
          </div>
          <div style={{ width: "100%", borderTop: "1px solid var(--as-border)", paddingTop: "0.75rem" }}>
            <div className="as-profile-stat">
              <span className="as-profile-stat__label">ID</span>
              <span className="as-profile-stat__value" style={{ fontFamily: "monospace" }}>#{user.id}</span>
            </div>
            <div className="as-profile-stat">
              <span className="as-profile-stat__label">Posts</span>
              <span className="as-profile-stat__value">{posts.length}</span>
            </div>
            <div className="as-profile-stat">
              <span className="as-profile-stat__label">Estado</span>
              <span className="as-profile-stat__value" style={{ color: "var(--as-green)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--as-green)", display: "inline-block" }} />
                Activo
              </span>
            </div>
          </div>
        </div>

        {/* Posts del usuario */}
        <div>
          <p className="as-overline" style={{ marginBottom: "0.75rem" }}>
            Mis publicaciones · <code>GET /posts?userId={user.id}</code>
          </p>

          {loading && <Spinner size={20} />}
          {error   && <p className="as-field-error">{error}</p>}

          {!loading && posts.length === 0 && !error && (
            <p className="as-text-muted" style={{ fontSize: "0.875rem" }}>
              Todavía no publicaste nada.{" "}
              <button onClick={() => navigate("/crear")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--as-green)", fontWeight: 700, fontSize: "0.875rem" }}>
                Crear publicación →
              </button>
            </p>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {posts.map(post => (
              <div key={post.id} className="as-my-post">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", lineHeight: 1.55 }}>{post.description}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.75rem", color: "var(--as-text-muted)" }}>
                      <MessageSquare size={11} /> {post.commentCount ?? 0} comentarios
                    </span>
                    {post.tags?.map(t => <TagChip key={t.id} label={t.name} />)}
                  </div>
                </div>
                <button
                  className="as-btn as-btn--ghost"
                  onClick={() => navigate(`/post/${post.id}`)}
                  style={{ flexShrink: 0, fontSize: "0.625rem", padding: "0.375rem 0.75rem" }}
                >
                  Ver más <ArrowRight size={11} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
