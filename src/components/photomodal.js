import React from "react";
import "./PhotoModal.css";

export default function PhotoModal({ photo, onClose }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>X</button>
                <img src={photo.url} alt={photo.title} />
                <h2>{photo.title}</h2>
                <p>Tags: {photo.tags.join(", ")}</p>
            </div>
        </div>
    );
}
