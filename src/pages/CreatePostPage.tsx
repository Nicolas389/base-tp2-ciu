import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Plus, X, Check } from "lucide-react";
import { TagChip } from "../components/ui/TagChip";
import { Spinner } from "../components/ui/Spinner";
import { useUser } from "../context/UserContext";
import { createPost, createPostImage, getTags } from "../api";
import type { Tag } from "../types";

export default function CreatePostPage() {
  const navigate = useNavigate();
  const { user } = useUser();

  const [description, setDescription] = useState("");
  const [imageUrls, setImageUrls]     = useState<string[]>([""]);
  const [tags, setTags]               = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [loading, setLoading]         = useState(false);
  const [tagsLoading, setTagsLoading] = useState(true);
  const [error, setError]             = useState("");
  const [success, setSuccess]         = useState(false);

  // GET /tags al montar
  useEffect(() => {
    getTags()
      .then(setTags)
      .catch(() => {})
      .finally(() => setTagsLoading(false));
  }, []);

  const toggleTag = (id: number) =>
    setSelectedTags(ts => ts.includes(id) ? ts.filter(t => t !== id) : [...ts, id]);

  const addUrlField = () => {
    if (imageUrls.length < 10) setImageUrls(u => [...u, ""]);
  };

  const removeUrlField = (i: number) =>
    setImageUrls(u => u.filter((_, j) => j !== i));

  const setUrl = (i: number, val: string) =>
    setImageUrls(u => u.map((v, j) => j === i ? val : v));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) { setError("La descripción es obligatoria."); return; }
    if (!user) return;
    setError(""); setLoading(true);
    try {
      // POST /posts
      const post = await createPost({ description: description.trim(), userId: user.id, tags: selectedTags });

      // POST /postimages — una por cada URL ingresada
      const validUrls = imageUrls.filter(u => u.trim() !== "");
      await Promise.all(validUrls.map(url => createPostImage({ url: url.trim(), postId: post.id })));

      setSuccess(true);
      setTimeout(() => navigate("/perfil"), 1500);
    } catch (err: any) {
      setError(err.message ?? "No se pudo crear la publicación.");
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div style={{ minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 64, height: 64, background: "var(--as-green)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
          <Check size={32} color="#030A04" />
        </div>
        <h2>¡Publicación creada!</h2>
        <p className="as-text-muted" style={{ marginTop: "0.5rem" }}>Redirigiendo a tu perfil...</p>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1rem" }}>
      <p className="as-overline" style={{ marginBottom: "0.5rem" }}>Vista protegida · Solo logueados</p>
      <h1 style={{ marginBottom: "0.5rem" }}>Nueva <span style={{ color: "var(--as-green)" }}>publicación.</span></h1>
      <p className="as-text-muted" style={{ fontSize: "0.875rem", marginBottom: "2rem" }}>
        <code>POST /posts</code> → <code>POST /postimages</code> × imágenes
      </p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "1.5rem", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

          {/* Descripción */}
          <div className="as-field">
            <label className="as-label">Descripción <span style={{ color: "var(--as-error)" }}>*</span></label>
            <textarea
              className="as-input"
              rows={4}
              placeholder="¿Qué querés compartir?"
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{
                width: "100%",
                background: "var(--as-bg-input)",
                border: "1px solid var(--as-border)",
                padding: "0.625rem 0.75rem",
                color: "var(--as-text)",
                fontFamily: "var(--as-font-body)",
                fontSize: "0.875rem",
                resize: "none",
                outline: "none",
              }}
            />
          </div>

          {/* URLs de imágenes */}
          <div className="as-field">
            <label className="as-label">URLs de imágenes (opcional · máx. 10)</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {imageUrls.map((url, i) => (
                <div key={i} style={{ display: "flex", gap: "0.5rem" }}>
                  <div className="as-input-wrap" style={{ flex: 1 }}>
                    <input
                      type="url"
                      className="as-input"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      value={url}
                      onChange={e => setUrl(i, e.target.value)}
                    />
                  </div>
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => removeUrlField(i)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "var(--as-text-muted)", display: "flex", alignItems: "center" }}>
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {imageUrls.length < 10 && (
              <button type="button" onClick={addUrlField}
                style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginTop: "0.5rem", background: "none", border: "none", cursor: "pointer", color: "var(--as-green)", fontSize: "0.75rem", fontWeight: 700 }}>
                <Plus size={13} /> Agregar URL
              </button>
            )}
          </div>

          {error && <p className="as-field-error">{error}</p>}

          <button type="submit" className="as-btn as-btn--primary" disabled={loading} style={{ alignSelf: "flex-start" }}>
            {loading ? <Spinner size={14} /> : null}
            {loading ? "Publicando..." : "Publicar"}
          </button>
        </div>

        {/* Panel de tags */}
        <div className="as-card" style={{ width: 200 }}>
          <div className="as-card__header">
            <p className="as-overline">Etiquetas</p>
            <p style={{ fontSize: "0.625rem", color: "var(--as-text-muted)", marginTop: "0.25rem" }}>
              <code>GET /tags</code>
            </p>
          </div>
          <div className="as-card__body" style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {tagsLoading && <Spinner size={16} />}
            {tags.map(t => (
              <TagChip
                key={t.id}
                label={t.name}
                variant="filter"
                active={selectedTags.includes(t.id)}
                onClick={() => toggleTag(t.id)}
              />
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
