# 📖 Pinterest Clone – Proyecto Rock{TheCode}

Este proyecto es un clon básico de Pinterest desarrollado en **React con Vite**, usando la **API de Unsplash**.

##  Requisitos previos
1. Tener instalado **Node.js v20 o superior** (`node -v`).
2. Tener una cuenta gratuita en [Unsplash Developers](https://unsplash.com/developers) y obtener tu **Access Key**.

##  Instalación 
1. Clona el repositorio o descarga el ZIP.
   ```bash
   git clone https://github.com/usuario/pinterest-clone.git
   cd pinterest-clone
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Copia `.env.example` a `.env` y añade tu Access Key:
   ```bash
   cp .env.example .env
   ```
   En `.env`:
   ```
   VITE_UNSPLASH_ACCESS_KEY=TU_ACCESS_KEY_AQUI
   ```

##  Ejecución
```bash
npm run dev
```
Abrir en navegador la URL (ej: `http://localhost:5173`).

## 
1. Escribir búsqueda en la barra superior (ej: `cats`, `dogs`, `nature`).
2. Se muestran imágenes desde Unsplash.
3. Click en una imagen → **Lightbox** con autor + métricas.
4. Botón **Cargar más** para más resultados.

## 
- Proyecto con **Vite + React**
- Componentes (`App`, `Gallery`, `PhotoCard`, `Lightbox`)
- API de Unsplash (`search/photos`, `statistics`)
- Masonry grid en CSS
- Lightbox con métricas (views/downloads via statistics endpoint)
- Paginación con botón "Cargar más"
- `.gitignore`, `.env.example` y README listos

## 
1. Clonar o descargar el repositorio/ZIP.
2. `npm install`
3. Copiar `.env.example` a `.env` y añadir su Access Key de Unsplash.
4. `npm run dev`
5. Abrir la URL indicada (normalmente http://localhost:5173) y comprobar:
   - Buscar por términos (ej: dogs, cats).
   - Que aparecen imágenes y autor en cada tarjeta.
   - Abrir una imagen (Lightbox) y comprobar métricas (likes, views, downloads).
   - Pulsar "Cargar más" y ver más resultados.
6. Revisar el código: comprobar uso de `src/api/unsplash.js` y componentes.