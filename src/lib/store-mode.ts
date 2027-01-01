export type StoreMode = "local" | "cloud";

let mode: StoreMode = "local";

export const getStoreMode = (): StoreMode => mode;

export const setStoreMode = (next: StoreMode): void => {
  mode = next;
};
