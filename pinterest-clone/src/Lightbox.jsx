// src/Lightbox.jsx
import React, { useEffect, useState } from "react";
import { getPhotoStatistics } from "./api/unsplash";

export default function Lightbox({ photo, onClose }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        const data = await getPhotoStatistics(photo.id);
        setStats({
          views: data?.views?.total ?? null,
          downloads: data?.downloads?.total ?? null,
          likes: photo.likes ?? null,
        });
      } catch (err) {
        console.error("Error cargando estadísticas:", err);
        setStats({ views: null, downloads: null, likes: photo.likes ?? null });
      } finally {
        setLoading(false);
      }
    }
    if (photo) fetchStats();
  }, [photo]);

  if (!photo) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Cerrar">✖</button>

        <img
          src={photo.urls.regular}
          alt={photo.alt_description || "Unsplash photo"}
          className="lightbox-img"
        />

        <div className="lightbox-meta">
          <div className="lightbox-author">
            <img
              src={photo.user.profile_image?.medium}
              alt={photo.user.name}
              className="author-avatar"
            />
            <div>
              <a href={photo.user.links.html} target="_blank" rel="noreferrer" className="author-name">
                {photo.user.name}
              </a>
              <div className="author-username">@{photo.user.username}</div>
            </div>
          </div>

          <div className="lightbox-stats">
            {loading ? (
              <span>⏳ Cargando métricas...</span>
            ) : (
              <>
                <span>❤ {stats?.likes ?? "-"}</span>
                <span>👁 {stats?.views ?? "-"}</span>
                <span>⬇ {stats?.downloads ?? "-"}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
