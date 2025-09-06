import React, { useState, useEffect } from "react";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import SortDropdown from "./components/SortDropdown";
import PhotoModal from "./components/photomodal";
import { loadPhotos, savePhotos } from "./utils/storage";
import "./App.css";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [searchTerm, setSearchTerm] = useState(localStorage.getItem("search") || "");
  const [sortOrder, setSortOrder] = useState(localStorage.getItem("sort") || "asc");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    setPhotos(loadPhotos());
  }, []);

  useEffect(() => {
    localStorage.setItem("search", searchTerm);
    localStorage.setItem("sort", sortOrder);
  }, [searchTerm, sortOrder]);

  const addPhoto = () => {
    const title = prompt("Enter photo title:");
    const url = prompt("Enter photo URL:");
    const tags = prompt("Enter tags (comma separated):");
    if (!title || !url) return;

    const newPhoto = { id: Date.now(), title, url, tags: tags.split(",").map(t => t.trim()) };
    const updated = [...photos, newPhoto];
    setPhotos(updated);
    savePhotos(updated);
  };

  const filteredPhotos = photos
    .filter(
      (p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title)
    );

  return (
    <div className="app-container">
      <h1>Dynamic Photo Gallery</h1>
      <div className="controls">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <SortDropdown value={sortOrder} onChange={setSortOrder} />
        <button onClick={addPhoto}>Add Photo</button>
      </div>
      <Gallery photos={filteredPhotos} onPhotoClick={setSelectedPhoto} />
      {selectedPhoto && (
        <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </div>
  );
}
