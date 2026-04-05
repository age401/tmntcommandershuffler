import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ALL_CARD_IDS, CardId } from '../constants/cards';
import {
  cardIdToScryfallParts,
  delay,
  fetchCardBySetAndCollector,
  fetchCardsCollection,
  pickCardImageUri,
} from '../services/scryfall';

type UriEntry = string | null;

interface CardImageContextValue {
  /** `undefined` = still resolving; `null` = failed; string = image URL */
  getUri: (id: CardId) => UriEntry | undefined;
  prefetchError: string | null;
}

const CardImageContext = createContext<CardImageContextValue | null>(null);

function scryfallCardToId(card: { set: string; collector_number: string }): CardId | null {
  const key = `${card.set}-${card.collector_number}`;
  return (ALL_CARD_IDS as readonly string[]).includes(key) ? (key as CardId) : null;
}

export function CardImageProvider({ children }: { children: React.ReactNode }) {
  const [map, setMap] = useState<Partial<Record<CardId, UriEntry>>>({});
  const [prefetchError, setPrefetchError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const identifiers = ALL_CARD_IDS.map((id) => cardIdToScryfallParts(id));
      const next: Partial<Record<CardId, UriEntry>> = {};

      try {
        const cards = await fetchCardsCollection(identifiers);
        if (cancelled) return;
        for (const c of cards) {
          const id = scryfallCardToId(c);
          if (id) next[id] = pickCardImageUri(c);
        }
      } catch (e) {
        if (cancelled) return;
        setPrefetchError(e instanceof Error ? e.message : 'Scryfall prefetch failed');
      }

      const missing = ALL_CARD_IDS.filter((id) => !(id in next));
      for (const id of missing) {
        if (cancelled) return;
        const { set, collector_number } = cardIdToScryfallParts(id);
        try {
          const card = await fetchCardBySetAndCollector(set, collector_number);
          if (cancelled) return;
          next[id] = pickCardImageUri(card);
        } catch {
          if (cancelled) return;
          next[id] = null;
        }
        await delay(75);
      }

      if (cancelled) return;
      setMap((prev) => ({ ...prev, ...next }));
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const getUri = useCallback(
    (id: CardId) => {
      if (Object.prototype.hasOwnProperty.call(map, id)) {
        return map[id] as UriEntry;
      }
      return undefined;
    },
    [map],
  );

  const value = useMemo(
    () => ({ getUri, prefetchError }),
    [getUri, prefetchError],
  );

  return <CardImageContext.Provider value={value}>{children}</CardImageContext.Provider>;
}

export function useCardImageUri(id: CardId): {
  uri: string | null | undefined;
  loading: boolean;
} {
  const ctx = useContext(CardImageContext);
  if (!ctx) {
    throw new Error('useCardImageUri must be used within CardImageProvider');
  }
  const uri = ctx.getUri(id);
  const loading = uri === undefined;
  return { uri, loading };
}
