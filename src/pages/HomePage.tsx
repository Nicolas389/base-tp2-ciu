import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Plus } from "lucide-react";
import { PostCard } from "../components/post/PostCard";
import { TagChip } from "../components/ui/TagChip";
import { Spinner } from "../components/ui/Spinner";
import { useUser } from "../context/UserContext";
import { getPosts } from "../api";
import type { Post } from "../types";

export default function HomePage() {
  const { user } = useUser();
  const navigate = useNavigate();

  const [posts, setPosts]       = useState<Post[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const allTags = Array.from(new Set(posts.flatMap(p => p.tags?.map(t => t.name) ?? [])));
  const filtered = activeTag ? posts.filter(p => p.tags?.some(t => t.name === activeTag)) : posts;

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1rem" }}>

      {/* Banner de bienvenida */}
      <div className="as-banner">
        <div>
          <p className="as-overline" style={{ marginBottom: "0.25rem" }}>Bienvenid@</p>
          <p style={{ fontSize: "0.875rem", color: "var(--as-text-muted)" }}>
            Hola, <strong style={{ color: "var(--as-text)" }}>{user?.nickName}</strong>. Esto es lo último en anti-social.
          </p>
        </div>
        <button className="as-btn as-btn--primary" onClick={() => navigate("/crear")}>
          <Plus size={14} /> Publicar
        </button>
      </div>

      {/* Filtro de tags */}
      {allTags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center", marginBottom: "1.5rem" }}>
          <span style={{ fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--as-text-muted)" }}>Tags:</span>
          <TagChip label="Todos" variant="filter" active={!activeTag} onClick={() => setActiveTag(null)} />
          {allTags.map(t => (
            <TagChip key={t} label={t} variant="filter" active={activeTag === t} onClick={() => setActiveTag(activeTag === t ? null : t)} />
          ))}
        </div>
      )}

      {/* Feed */}
      {loading && (
        <div style={{ display: "flex", justifyContent: "center", padding: "3rem" }}>
          <Spinner size={24} />
        </div>
      )}

      {error && (
        <p className="as-field-error" style={{ marginBottom: "1rem" }}>{error}</p>
      )}

      {!loading && filtered.length === 0 && !error && (
        <p className="as-text-muted" style={{ textAlign: "center", padding: "3rem 0" }}>
          {activeTag ? `No hay posts con #${activeTag}.` : "No hay publicaciones aún."}
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {filtered.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
