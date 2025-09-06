import React from "react";
import "./Gallery.css";

export default function Gallery({ photos, onPhotoClick }) {
    return (
        <div className="gallery">
            {photos.map(photo => (
                <div
                    key={photo.id}
                    className="photo-card"
                    onClick={() => onPhotoClick(photo)}
                >
                    <img src={photo.url} alt={photo.title} />
                    <h3>{photo.title}</h3>
                </div>
            ))}
        </div>
    );
}
