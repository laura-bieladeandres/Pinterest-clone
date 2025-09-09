// src/api/unsplash.js
import axios from 'axios';

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const api = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${API_KEY}`,
  },
});

export const searchPhotos = async (query, page = 1, per_page = 30) => {
  const res = await api.get('/search/photos', { params: { query, page, per_page } });
  return res.data;
};

export const getPhotoStatistics = async (photoId) => {
  const res = await api.get(`/photos/${photoId}/statistics`);
  return res.data;
};

// triggerDownload: llama a download_location y devuelve la url final si la hay
export const triggerDownload = async (photo) => {
  try {
    const downloadLocation = photo.links?.download_location;
    if (!downloadLocation) {
      const res = await api.get(`/photos/${photo.id}/download`);
      return res.data?.url || null;
    }
    const res = await axios.get(downloadLocation, {
      headers: { Authorization: `Client-ID ${API_KEY}` },
    });
    return res.data?.url || null;
  } catch (err) {
    console.error('triggerDownload error', err);
    return null;
  }
};

export default api;
