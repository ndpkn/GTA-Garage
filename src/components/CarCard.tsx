import { useState } from "react";

type CarCardContent = {
  classRu: string;
  title: string;
  subtitle: string;
  imageSrc?: string | null;
  imageAlt: string;
};

type CarCardLinkProps = CarCardContent & {
  href: string;
  onClick?: never;
};

type CarCardButtonProps = CarCardContent & {
  href?: never;
  onClick: () => void;
};

type CarCardProps = CarCardLinkProps | CarCardButtonProps;

export const CarCard = ({
  classRu,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  href,
  onClick,
}: CarCardProps) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(imageSrc) && !failed;

  const content = (
    <>
      <span className="car-thumb">
        {showImage ? (
          <img src={imageSrc ?? ""} alt={imageAlt} onError={() => setFailed(true)} />
        ) : (
          <span className="car-thumb-fallback">{classRu}</span>
        )}
      </span>
      <span className="car-card-body">
        <span className="car-class">{classRu}</span>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a className="car-card" href={href}>
        {content}
      </a>
    );
  }

  return (
    <button className="car-card" type="button" onClick={onClick}>
      {content}
    </button>
  );
};
