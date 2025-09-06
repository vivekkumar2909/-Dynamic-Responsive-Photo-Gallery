// utils/localStorageUtils.js
export const getPhotos = () => {
    return JSON.parse(localStorage.getItem("photos")) || [];
};

export const savePhotos = (photos) => {
    localStorage.setItem("photos", JSON.stringify(photos));
};

export const addPhoto = (photo) => {
    const photos = getPhotos();
    photos.push(photo);
    savePhotos(photos);
};

export const removePhoto = (id) => {
    const photos = getPhotos().filter(p => p.id !== id);
    savePhotos(photos);
};
