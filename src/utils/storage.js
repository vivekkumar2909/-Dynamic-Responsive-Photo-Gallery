export function loadPhotos() {
    const data = localStorage.getItem("photos");
    return data ? JSON.parse(data) : [];
}

export function savePhotos(photos) {
    localStorage.setItem("photos", JSON.stringify(photos));
}
