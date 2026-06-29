import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Bookmark, ThumbsUp, MessageSquare, ArrowRight, MoreHorizontal } from "lucide-react";
import { Avatar, avatarColor } from "../ui/Avatar";
import { TagChip } from "../ui/TagChip";
import { PhotoGallery } from "./PhotoGallery";
import type { Post } from "../../types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate();
  const [liked, setLiked]   = useState(false);
  const [saved, setSaved]   = useState(false);
  const [likes, setLikes]   = useState(0);

  const nickName = post.user?.nickName ?? `usuario${post.userId}`;

  const handleLike = () => {
    setLiked(v => !v);
    setLikes(n => liked ? n - 1 : n + 1);
  };

  const goToDetail = () => navigate(`/post/${post.id}`);

  return (
    <article className="as-post">
      {/* Encabezado */}
      <div className="as-post__header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Avatar nickName={nickName} color={avatarColor(post.userId)} size="md" />
          <div>
            <p className="as-post__author">{nickName}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            className="as-nav__btn"
            onClick={() => setSaved(v => !v)}
            style={{ color: saved ? "var(--as-green)" : undefined }}
            title={saved ? "Guardado" : "Guardar"}
          >
            <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
          </button>
          <button className="as-nav__btn"><MoreHorizontal size={15} /></button>
        </div>
      </div>

      {/* Descripción */}
      <div className="as-post__body">
        <p className="as-post__text">{post.description}</p>

        {post.tags && post.tags.length > 0 && (
          <div className="as-post__tags">
            {post.tags.map(tag => (
              <TagChip key={tag.id} label={tag.name} />
            ))}
          </div>
        )}
      </div>

      {/* Imágenes */}
      {post.images && post.images.length > 0 && (
        <PhotoGallery images={post.images} />
      )}

      {/* Estadísticas */}
      {(likes > 0 || (post.commentCount ?? 0) > 0) && (
        <div className="as-post__stats">
          <span>{likes > 0 ? `${likes} me gusta` : ""}</span>
          <span>{post.commentCount ?? 0} comentarios</span>
        </div>
      )}

      {/* Acciones */}
      <div className="as-post__actions">
        <button
          className={`as-post__action ${liked ? "as-post__action--liked" : ""}`}
          onClick={handleLike}
        >
          <ThumbsUp size={14} fill={liked ? "currentColor" : "none"} />
          Me gusta
        </button>
        <button className="as-post__action" onClick={goToDetail}>
          <MessageSquare size={14} />
          Comentar
        </button>
        <button className="as-post__action as-post__action--primary" onClick={goToDetail}>
          Ver más <ArrowRight size={13} />
        </button>
      </div>
    </article>
  );
}
