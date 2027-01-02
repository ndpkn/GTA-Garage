const coverUrls = new Map<string, string>();

export const getCachedCoverUrl = (carId: string): string => {
  return coverUrls.get(carId) ?? "";
};

export const setCachedCoverUrl = (carId: string, url: string): void => {
  const previous = coverUrls.get(carId);
  if (previous && previous !== url) URL.revokeObjectURL(previous);
  if (url) coverUrls.set(carId, url);
  else coverUrls.delete(carId);
};

export const clearCachedCoverUrl = (carId: string): void => {
  const previous = coverUrls.get(carId);
  if (previous) URL.revokeObjectURL(previous);
  coverUrls.delete(carId);
};
