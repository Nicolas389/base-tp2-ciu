import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PostImage } from "../../types";

interface PhotoGalleryProps {
  images: PostImage[];
}

export function PhotoGallery({ images }: PhotoGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (images.length === 0) return null;

  const n = images.length;
  const prev = () => setLightbox(i => (i! - 1 + n) % n);
  const next = () => setLightbox(i => (i! + 1) % n);

  const gridClass =
    n === 1 ? "as-gallery as-gallery--1" :
    n === 2 ? "as-gallery as-gallery--2" :
              "as-gallery as-gallery--grid";

  const visible = images.slice(0, Math.min(n, 4));
  const remaining = n - 4;

  return (
    <>
      <div className={gridClass}>
        {visible.map((img, i) => (
          <div
            key={img.id}
            style={{ position: "relative", overflow: "hidden", cursor: "pointer" }}
            onClick={() => setLightbox(i)}
          >
            <img src={img.url} alt={`Imagen ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {/* Overlay "+N" en la última celda si hay más de 4 */}
            {i === 3 && remaining > 0 && (
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.55)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--as-font-display)", fontSize: "1.75rem",
                fontWeight: 800, color: "#fff",
              }}>
                +{remaining}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="as-lightbox" onClick={() => setLightbox(null)}>
          <button className="as-lightbox__btn as-lightbox__close" onClick={() => setLightbox(null)}>
            <X size={20} />
          </button>
          {n > 1 && (
            <>
              <button className="as-lightbox__btn as-lightbox__prev" onClick={e => { e.stopPropagation(); prev(); }}>
                <ChevronLeft size={22} />
              </button>
              <button className="as-lightbox__btn as-lightbox__next" onClick={e => { e.stopPropagation(); next(); }}>
                <ChevronRight size={22} />
              </button>
            </>
          )}
          <img
            className="as-lightbox__img"
            src={images[lightbox].url}
            alt=""
            onClick={e => e.stopPropagation()}
          />
          {n > 1 && (
            <div className="as-lightbox__dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`as-lightbox__dot ${i === lightbox ? "as-lightbox__dot--active" : ""}`}
                  onClick={e => { e.stopPropagation(); setLightbox(i); }}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
