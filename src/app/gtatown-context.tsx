import { createContext, use, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadGtaTown, matchTownEntries, type GtaTownEntry, type GtaTownStatus } from "../lib/gtatown";

export type GtaTownContextValue = {
  status: GtaTownStatus;
  byCatalogId: Record<string, GtaTownEntry>;
};

export const GtaTownContext = createContext<GtaTownContextValue | null>(null);

export const GtaTownProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<GtaTownStatus>("loading");
  const [byCatalogId, setByCatalogId] = useState<Record<string, GtaTownEntry>>({});

  useEffect(() => {
    let alive = true;
    loadGtaTown().then(({ document, status: nextStatus }) => {
      if (!alive) return;
      setByCatalogId(matchTownEntries(document.entries));
      setStatus(nextStatus);
    });
    return () => {
      alive = false;
    };
  }, []);

  const value = useMemo(() => ({ status, byCatalogId }), [status, byCatalogId]);
  return <GtaTownContext value={value}>{children}</GtaTownContext>;
};

export const useGtaTown = (): GtaTownContextValue => {
  const town = use(GtaTownContext);
  if (!town) {
    throw new Error("GtaTownContext is missing");
  }
  return town;
};
