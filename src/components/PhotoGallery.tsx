import { useEffect, useState } from "react";
import { useGarageGallery } from "../hooks/useGarageGallery";
import { compressImage } from "../lib/compress-image";
import { addPhoto, deletePhotoById, setCoverPhoto } from "../lib/photos";
import { VehiclePhoto } from "./VehiclePhoto";

type PhotoGalleryProps = {
  carId: string;
  fallbackSrc?: string | null;
  alt: string;
  onHasPhotoChange: (hasPhoto: boolean) => Promise<void>;
};

export const PhotoGallery = ({ carId, fallbackSrc, alt, onHasPhotoChange }: PhotoGalleryProps) => {
  const [revision, setRevision] = useState(0);
  const photos = useGarageGallery(carId, revision);
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");
  const selected = photos.find((photo) => photo.id === selectedId) ?? photos[0];
  const heroSrc = selected?.url || fallbackSrc || "";

  useEffect(() => {
    if (!photos.some((photo) => photo.id === selectedId)) {
      setSelectedId(photos[0]?.id ?? "");
    }
  }, [photos, selectedId]);

  const refresh = async (hasPhoto: boolean) => {
    setRevision((value) => value + 1);
    await onHasPhotoChange(hasPhoto);
  };

  const addFiles = async (file: File | undefined) => {
    if (!file) return;
    try {
      const photo = await compressImage(file);
      const saved = await addPhoto(carId, photo);
      setSelectedId(saved.id);
      await refresh(true);
      setError("");
    } catch {
      setError("Не получилось сохранить фото.");
    }
  };

  const makeCover = async () => {
    if (!selected) return;
    try {
      await setCoverPhoto(carId, selected.id);
      await refresh(true);
      setError("");
    } catch {
      setError("Не получилось выбрать обложку.");
    }
  };

  const removeSelected = async () => {
    if (!selected) return;
    try {
      await deletePhotoById(carId, selected.id);
      const left = photos.filter((photo) => photo.id !== selected.id);
      setSelectedId(left[0]?.id ?? "");
      await refresh(left.length > 0);
      setError("");
    } catch {
      setError("Не получилось удалить фото.");
    }
  };

  return (
    <div className="photo-gallery">
      <VehiclePhoto src={heroSrc} alt={alt} />
      {photos.length > 0 ? (
        <div className="photo-thumbs" role="list">
          {photos.map((photo) => (
            <button
              key={photo.id}
              className={photo.id === selected?.id ? "photo-thumb active" : "photo-thumb"}
              type="button"
              onClick={() => setSelectedId(photo.id)}
              aria-label={photo.cover ? "Обложка" : "Фото машины"}
            >
              <img src={photo.url} alt="" />
            </button>
          ))}
        </div>
      ) : (
        <p className="hint">Загрузите снимок своей машины, чтобы в гараже были видны цвет и обвесы.</p>
      )}
      <label className="ghost-btn photo-add">
        Добавить фото
        <input
          type="file"
          accept="image/*"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            addFiles(file).catch(() => {});
          }}
        />
      </label>
      {selected ? (
        <div className="photo-actions">
          <button className="ghost-btn" type="button" onClick={() => makeCover().catch(() => {})} disabled={selected.cover}>
            {selected.cover ? "Это обложка" : "Сделать обложкой"}
          </button>
          <button className="ghost-btn" type="button" onClick={() => removeSelected().catch(() => {})}>
            Удалить фото
          </button>
        </div>
      ) : null}
      {error ? <p className="status">{error}</p> : null}
    </div>
  );
};
