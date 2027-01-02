import { useEffect, useState } from "react";
import { useGarageGallery, type GalleryItem } from "../hooks/useGarageGallery";
import { compressImage } from "../lib/compress-image";
import { clearCachedCoverUrl } from "../lib/photo-cache";
import { addPhoto, deletePhotoById, setCoverPhoto } from "../lib/photos";
import { PhotoLightbox } from "./PhotoLightbox";
import { VehiclePhoto } from "./VehiclePhoto";

const STOCK_PHOTO_ID = "stock";

type PhotoGalleryProps = {
  carId: string;
  fallbackSrc?: string | null;
  alt: string;
  hasPhoto?: boolean;
  initialSrc?: string;
  onHasPhotoChange: (hasPhoto: boolean) => Promise<void>;
};

type GalleryThumb = {
  id: string;
  url: string;
  cover: boolean;
  stock: boolean;
};

const toThumbs = (photos: GalleryItem[], fallbackSrc?: string | null): GalleryThumb[] => {
  const thumbs: GalleryThumb[] = photos.map((photo) => ({
    id: photo.id,
    url: photo.url,
    cover: photo.cover,
    stock: false,
  }));
  if (fallbackSrc) {
    thumbs.push({ id: STOCK_PHOTO_ID, url: fallbackSrc, cover: false, stock: true });
  }
  return thumbs;
};

export const PhotoGallery = ({
  carId,
  fallbackSrc,
  alt,
  hasPhoto = false,
  initialSrc = "",
  onHasPhotoChange,
}: PhotoGalleryProps) => {
  const [revision, setRevision] = useState(0);
  const { photos, loading } = useGarageGallery(carId, revision);
  const [selectedId, setSelectedId] = useState("");
  const [stockPinned, setStockPinned] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [error, setError] = useState("");
  const thumbs = toThumbs(photos, fallbackSrc);
  const selected =
    thumbs.find((photo) => photo.id === selectedId) ??
    (stockPinned ? thumbs.find((photo) => photo.stock) : thumbs.find((photo) => !photo.stock)) ??
    thumbs[0];
  const waitingForOwnPhoto = loading && hasPhoto && photos.length === 0;
  const heroSrc = waitingForOwnPhoto ? initialSrc : selected?.url || fallbackSrc || "";
  const lightboxPhotos = thumbs.map((photo) => ({
    id: photo.id,
    url: photo.url,
    label: photo.stock ? "Скрин каталога" : photo.cover ? "Обложка" : "Фото машины",
  }));
  const lightboxIndex = Math.max(
    0,
    lightboxPhotos.findIndex((photo) => photo.id === selected?.id),
  );

  const openLightbox = () => {
    if (!heroSrc || waitingForOwnPhoto || thumbs.length === 0) return;
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const showLightboxPhoto = (index: number) => {
    const photo = thumbs[index];
    if (!photo) return;
    setStockPinned(photo.stock);
    setSelectedId(photo.id);
  };

  useEffect(() => {
    if (loading) return;
    if (photos.some((photo) => photo.id === selectedId)) return;
    if (stockPinned && fallbackSrc) {
      setSelectedId(STOCK_PHOTO_ID);
      return;
    }
    setSelectedId(photos[0]?.id ?? (fallbackSrc ? STOCK_PHOTO_ID : ""));
  }, [fallbackSrc, loading, photos, selectedId, stockPinned]);

  const refresh = async (nextHasPhoto: boolean) => {
    clearCachedCoverUrl(carId);
    setRevision((value) => value + 1);
    await onHasPhotoChange(nextHasPhoto);
    if (!nextHasPhoto && !fallbackSrc) setLightboxOpen(false);
  };

  const addFiles = async (file: File | undefined) => {
    if (!file) return;
    try {
      const photo = await compressImage(file);
      const saved = await addPhoto(carId, photo);
      setStockPinned(false);
      setSelectedId(saved.id);
      await refresh(true);
      setError("");
    } catch {
      setError("Не получилось сохранить фото.");
    }
  };

  const makeCover = async () => {
    if (!selected || selected.stock) return;
    try {
      await setCoverPhoto(carId, selected.id);
      await refresh(true);
      setError("");
    } catch {
      setError("Не получилось выбрать обложку.");
    }
  };

  const removeSelected = async () => {
    if (!selected || selected.stock) return;
    try {
      await deletePhotoById(carId, selected.id);
      const left = photos.filter((photo) => photo.id !== selected.id);
      setStockPinned(left.length === 0);
      setSelectedId(left[0]?.id ?? (fallbackSrc ? STOCK_PHOTO_ID : ""));
      await refresh(left.length > 0);
      setError("");
    } catch {
      setError("Не получилось удалить фото.");
    }
  };

  return (
    <div className="photo-gallery">
      <button className="photo-hero-btn" type="button" onClick={openLightbox} aria-label="Открыть фото на весь экран">
        <VehiclePhoto src={heroSrc} alt={alt} />
      </button>
      {thumbs.length > 0 ? (
        <div className="photo-thumbs" role="list">
          {thumbs.map((photo) => (
            <button
              key={photo.id}
              className={photo.id === selected?.id ? "photo-thumb active" : "photo-thumb"}
              type="button"
              onClick={() => {
                setStockPinned(photo.stock);
                setSelectedId(photo.id);
              }}
              aria-label={photo.stock ? "Скрин каталога" : photo.cover ? "Обложка" : "Фото машины"}
            >
              <img src={photo.url} alt="" />
            </button>
          ))}
        </div>
      ) : null}
      {!photos.length && !loading ? (
        <p className="hint">Загрузите снимок своей машины, чтобы в гараже были видны цвет и обвесы.</p>
      ) : null}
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
      {selected && !selected.stock ? (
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
      {lightboxOpen ? (
        <PhotoLightbox
          photos={lightboxPhotos}
          index={lightboxIndex}
          alt={alt}
          onClose={closeLightbox}
          onIndexChange={showLightboxPhoto}
        />
      ) : null}
    </div>
  );
};
