import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getBreed, type Breed } from "@/data/breeds";

const STORAGE_KEY = "pata-calma:raca";

export type BreedText = {
  breed: Breed | null;
  /** "seu cão" | "seu Shih-tzu" */
  seuCao: string;
  /** "Seu cão" | "Seu Shih-tzu" */
  SeuCao: string;
  /** "cão" | "Shih-tzu" */
  cao: string;
  /** "cães" | "Shih-tzus" */
  caes: string;
  /** "Cães" | "Shih-tzus" (para títulos) */
  Caes: string;
};

type Ctx = BreedText & {
  setBreedId: (id: string | null) => void;
};

const BreedContext = createContext<Ctx | null>(null);

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function BreedProvider({ children }: { children: ReactNode }) {
  const [breedId, setId] = useState<string | null>(() => {
    try {
      // Permite pré-selecionar pela URL: ?raca=shih-tzu (útil para anúncios por raça)
      const fromUrl = new URLSearchParams(window.location.search).get("raca");
      if (fromUrl && getBreed(fromUrl)) {
        localStorage.setItem(STORAGE_KEY, fromUrl);
        return fromUrl;
      }
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const setBreedId = useCallback((id: string | null) => {
    setId(id);
    try {
      if (id) localStorage.setItem(STORAGE_KEY, id);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* armazenamento indisponível */
    }
  }, []);

  // Mantém as abas sincronizadas
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setId(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<Ctx>(() => {
    const breed = getBreed(breedId);
    const cao = breed ? breed.nomeTexto : "cão";
    const caes = breed ? breed.plural : "cães";
    return {
      breed,
      cao,
      caes,
      Caes: cap(caes),
      seuCao: `seu ${cao}`,
      SeuCao: `Seu ${cao}`,
      setBreedId,
    };
  }, [breedId, setBreedId]);

  return <BreedContext.Provider value={value}>{children}</BreedContext.Provider>;
}

export function useBreed() {
  const ctx = useContext(BreedContext);
  if (!ctx) throw new Error("useBreed precisa estar dentro de <BreedProvider>");
  return ctx;
}
