// src/App.jsx
import React, { useState, useEffect } from "react";
import Gallery from "./Gallery";
import Lightbox from "./Lightbox";
import { searchPhotos } from "./api/unsplash";

function App() {
  const [photos, setPhotos] = useState([]);
  const [query, setQuery] = useState("dogs");
  const [searchTerm, setSearchTerm] = useState("dogs");
  const [page, setPage] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPhotos() {
      try {
        setLoading(true);
        setError(null);
        const data = await searchPhotos(query, page, 20);
        if (page === 1) {
          setPhotos(data.results);
        } else {
          setPhotos((prev) => [...prev, ...data.results]);
        }
      } catch (err) {
        console.error("Error al cargar fotos:", err);
        setError("Hubo un problema al cargar las fotos. Inténtalo más tarde.");
      } finally {
        setLoading(false);
      }
    }
    fetchPhotos();
  }, [query, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setPage(1);
    setQuery(searchTerm.trim());
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{ marginRight: "8px" }}
  >
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.405 7.627 11.175-.105-.949-.2-2.405.041-3.444.219-.935 1.408-5.959 1.408-5.959s-.359-.718-.359-1.777c0-1.662.964-2.905 2.165-2.905 1.021 0 1.514.767 1.514 1.687 0 1.027-.654 2.562-.991 3.985-.282 1.192.597 2.165 1.771 2.165 2.126 0 3.762-2.241 3.762-5.473 0-2.859-2.057-4.855-4.994-4.855-3.402 0-5.403 2.55-5.403 5.184 0 1.027.394 2.129.888 2.729.097.117.11.219.08.338-.087.371-.282 1.192-.32 1.354-.05.219-.174.266-.403.161-1.497-.697-2.435-2.876-2.435-4.63 0-3.768 2.735-7.229 7.889-7.229 4.142 0 7.359 2.947 7.359 6.884 0 4.114-2.591 7.428-6.198 7.428-1.209 0-2.345-.629-2.736-1.375l-.745 2.829c-.268 1.029-.997 2.318-1.484 3.106C9.73 23.812 10.835 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
  Pinterest Clone
</div>

        <form onSubmit={handleSubmit} className="search-form">
          <input
            aria-label="Buscar"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Busca lo que quieras... (ej: cats, dogs, pets)"
          />
          <button type="submit">Buscar</button>
        </form>
      </header>

      {loading && <p className="loading">⏳ Cargando fotos...</p>}
      {error && <p className="error">{error}</p>}

      <Gallery photos={photos} onOpen={setSelectedPhoto} />

      {photos.length > 0 && !loading && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <button onClick={() => setPage((prev) => prev + 1)}>Cargar más</button>
        </div>
      )}

      {selectedPhoto && (
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </div>
  );
}

export default App;
