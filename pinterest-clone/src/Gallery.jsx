// src/Gallery.jsx
import React from "react";
import PhotoCard from "./PhotoCard";

export default function Gallery({ photos = [], onOpen }) {
  if (!photos.length) {
    return <p className="empty">Empieza buscando para ver imágenes…</p>;
  }

  return (
    <div className="gallery">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} onOpen={onOpen} />
      ))}
    </div>
  );
}
