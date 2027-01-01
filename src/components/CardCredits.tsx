type CardCreditsProps = {
  imagePage?: string | null;
  townUrl?: string | null;
};

export const CardCredits = ({ imagePage, townUrl }: CardCreditsProps) => {
  if (!imagePage && !townUrl) return null;

  return (
    <p className="card-credits">
      {imagePage ? (
        <a href={imagePage} target="_blank" rel="noreferrer">
          Скриншот: GTA 6 Wiki
        </a>
      ) : null}
      {townUrl ? (
        <a href={townUrl} target="_blank" rel="noreferrer">
          Data: GTA Town
        </a>
      ) : null}
    </p>
  );
};
