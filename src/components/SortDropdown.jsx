import React from "react";

export default function SortDropdown({ value, onChange }) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="asc">Title: A-Z</option>
            <option value="desc">Title: Z-A</option>
        </select>
    );
}
