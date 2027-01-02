import type { CatalogViewMode } from "../lib/catalog-ui";
import { VehiclePhoto } from "./VehiclePhoto";

type CarCardContent = {
  classRu: string;
  title: string;
  subtitle: string;
  imageSrc?: string | null;
  imageAlt: string;
  layout?: CatalogViewMode;
};

type CarCardLinkProps = CarCardContent & {
  href: string;
  onClick?: () => void;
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
  layout = "list",
  href,
  onClick,
}: CarCardProps) => {
  const content = (
    <>
      <span className="car-thumb">
        <VehiclePhoto src={imageSrc} alt={imageAlt} />
      </span>
      <span className="car-card-body">
        <span className="car-class">{classRu}</span>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </span>
    </>
  );

  const className = layout === "cards" ? "car-card car-card-grid" : "car-card";

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      {content}
    </button>
  );
};
