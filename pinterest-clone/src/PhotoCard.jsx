// src/PhotoCard.jsx
import React from "react";
import { triggerDownload } from "./api/unsplash";

export default function PhotoCard({ photo, onOpen }) {
  const handleDownload = async (e) => {
    e.stopPropagation();
    try {
      const url = await triggerDownload(photo);
      if (url) window.open(url, "_blank");
      else alert("No se pudo obtener la URL de descarga.");
    } catch (err) {
      console.error("download error", err);
      alert("Error al descargar la imagen.");
    }
  };

  return (
    <div className="photo-card" onClick={() => onOpen(photo)}>
      <img
        src={photo.urls.small}
        alt={photo.alt_description || "Unsplash photo"}
        loading="lazy"
      />

      <div className="photo-info">
        <div className="author">
          <img
            src={photo.user.profile_image?.small}
            alt={photo.user.name}
            className="author-avatar"
          />
          <div className="author-meta">
            <span className="author-name">{photo.user.name}</span>
            <span className="author-username">@{photo.user.username}</span>
          </div>
        </div>

        <div className="photo-actions">
          <button
            onClick={handleDownload}
            title="Descargar"
            className="action-btn"
            aria-label="Descargar"
          >
            ⬇
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(photo);
            }}
            title="Ver"
            className="action-btn"
            aria-label="Ver"
          >
            🔍
          </button>
        </div>
      </div>
    </div>
  );
}
