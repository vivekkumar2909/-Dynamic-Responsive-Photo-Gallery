import React from "react";

export default function SearchBar({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Search by title or tags..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    );
}
