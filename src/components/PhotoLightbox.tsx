import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { VehiclePhoto } from "./VehiclePhoto";

export type LightboxPhoto = {
  id: string;
  url: string;
  label: string;
};

type PhotoLightboxProps = {
  photos: LightboxPhoto[];
  index: number;
  alt: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

const SWIPE_THRESHOLD = 40;

export const PhotoLightbox = ({ photos, index, alt, onClose, onIndexChange }: PhotoLightboxProps) => {
  const photo = photos[index];
  const touchStartX = useRef(0);
  const hasMany = photos.length > 1;

  const showPrevious = () => {
    if (!hasMany) return;
    onIndexChange((index - 1 + photos.length) % photos.length);
  };

  const showNext = () => {
    if (!hasMany) return;
    onIndexChange((index + 1) % photos.length);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, photos.length, onClose, onIndexChange]);

  if (!photo) return null;

  return createPortal(
    <div
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Полноэкранное фото"
      onClick={onClose}
    >
      <button className="icon-btn photo-lightbox-close" type="button" aria-label="Закрыть" onClick={onClose}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"
          />
        </svg>
      </button>

      {hasMany ? (
        <button
          className="icon-btn photo-lightbox-nav prev"
          type="button"
          aria-label="Предыдущее фото"
          onClick={(event) => {
            event.stopPropagation();
            showPrevious();
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z" />
          </svg>
        </button>
      ) : null}

      <div
        className="photo-lightbox-stage"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0]?.clientX ?? 0;
        }}
        onTouchEnd={(event) => {
          const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (delta > SWIPE_THRESHOLD) showPrevious();
          if (delta < -SWIPE_THRESHOLD) showNext();
        }}
      >
        <VehiclePhoto src={photo.url} alt={alt} />
        <p className="photo-lightbox-caption">
          {photo.label}
          {hasMany ? ` · ${index + 1} / ${photos.length}` : ""}
        </p>
      </div>

      {hasMany ? (
        <button
          className="icon-btn photo-lightbox-nav next"
          type="button"
          aria-label="Следующее фото"
          onClick={(event) => {
            event.stopPropagation();
            showNext();
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4L13.2 12z" />
          </svg>
        </button>
      ) : null}
    </div>,
    document.body,
  );
};
