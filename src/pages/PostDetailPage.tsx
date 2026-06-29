import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { ChevronLeft, Send } from "lucide-react";
import { Avatar, avatarColor } from "../components/ui/Avatar";
import { TagChip } from "../components/ui/TagChip";
import { PhotoGallery } from "../components/post/PhotoGallery";
import { Spinner } from "../components/ui/Spinner";
import { useUser } from "../context/UserContext";
import { getPostById, getCommentsByPost, getPostImages, createComment } from "../api";
import type { Post, Comment } from "../types";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useUser();

  const [post, setPost]         = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [commentText, setCommentText] = useState("");
  const [sending, setSending]   = useState(false);
  const [commentError, setCommentError] = useState("");

  useEffect(() => {
    if (!id) return;
    const postId = Number(id);
    Promise.all([
      getPostById(postId),
      getCommentsByPost(postId),
      getPostImages(postId),
    ])
      .then(([postData, commentsData, images]) => {
        setPost({ ...postData, images });
        setComments(commentsData);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) { setCommentError("El comentario no puede estar vacío."); return; }
    if (!user) return;
    setCommentError("");
    setSending(true);
    try {
      // POST /comments
      const newComment = await createComment({ text: commentText.trim(), postId: Number(id), userId: user.id });
      setComments(c => [...c, { ...newComment, user }]);
      setCommentText("");
    } catch (err: any) {
      setCommentError(err.message ?? "No se pudo enviar el comentario.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}><Spinner size={28} /></div>;
  if (error)   return <p className="as-field-error" style={{ margin: "2rem auto", maxWidth: 680 }}>{error}</p>;
  if (!post)   return null;

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1rem" }}>

      <button className="as-btn as-btn--ghost" onClick={() => navigate("/home")} style={{ marginBottom: "1.5rem" }}>
        <ChevronLeft size={14} /> Volver al feed
      </button>

      {/* Post completo */}
      <div className="as-card" style={{ marginBottom: "1rem" }}>
        <div className="as-post__header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Avatar nickName={post.user?.nickName ?? `usuario${post.userId}`} color={avatarColor(post.userId)} size="md" />
            <p className="as-post__author">{post.user?.nickName ?? `usuario${post.userId}`}</p>
          </div>
        </div>

        <div className="as-post__body">
          <p className="as-post__text">{post.description}</p>
          {post.tags && post.tags.length > 0 && (
            <div className="as-post__tags">
              {post.tags.map(t => <TagChip key={t.id} label={t.name} />)}
            </div>
          )}
        </div>

        {post.images && post.images.length > 0 && <PhotoGallery images={post.images} />}

        <div className="as-post__stats">
          <span>{comments.length} comentarios</span>
          <code>GET /comments/post/{post.id}</code>
        </div>
      </div>

      {/* Lista de comentarios */}
      <div className="as-comments" style={{ marginBottom: "1rem" }}>
        <div className="as-card__header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Comentarios</h3>
          <span style={{ fontSize: "0.75rem", color: "var(--as-text-muted)" }}>{comments.length}</span>
        </div>
        <hr className="as-divider" />
        {comments.length === 0 && (
          <p className="as-text-muted" style={{ padding: "1.25rem", fontSize: "0.875rem" }}>Sé el primero en comentar.</p>
        )}
        {comments.map(c => (
          <div key={c.id} className="as-comment">
            <Avatar nickName={c.user?.nickName ?? `u${c.userId}`} color={avatarColor(c.userId)} size="sm" />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="as-comment__author">{c.user?.nickName ?? `usuario${c.userId}`}</span>
              </div>
              <p className="as-comment__text">{c.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Formulario de comentario — POST /comments */}
      <div className="as-card">
        <div className="as-card__header">
          <p className="as-overline">Agregar comentario · <code>POST /comments</code></p>
        </div>
        <form className="as-card__body" onSubmit={handleComment} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-end" }}>
          <Avatar nickName={user?.nickName ?? "yo"} color={avatarColor(user?.id ?? 0)} size="sm" />
          <div style={{ flex: 1 }}>
            <textarea
              className="as-input"
              rows={2}
              placeholder="Escribí tu comentario... (obligatorio)"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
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
            {commentError && <p className="as-field-error" style={{ marginTop: "0.25rem" }}>{commentError}</p>}
          </div>
          <button type="submit" className="as-btn as-btn--primary" disabled={sending || !commentText.trim()}>
            {sending ? <Spinner size={13} /> : <Send size={13} />}
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}
