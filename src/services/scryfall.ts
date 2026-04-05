/**
 * Scryfall REST API — https://scryfall.com/docs/api
 * Required: accurate User-Agent and Accept header on every request.
 */

const API = 'https://api.scryfall.com';

/** Per Scryfall docs: describe the app, not a generic library UA. */
export const SCRYFALL_USER_AGENT = 'TurtlePowerCommanderShuffler/1.0';

const jsonHeaders: HeadersInit = {
  Accept: 'application/json',
  'User-Agent': SCRYFALL_USER_AGENT,
};

export interface ScryfallImageUris {
  small?: string;
  normal?: string;
  large?: string;
  png?: string;
}

export interface ScryfallCardFace {
  image_uris?: ScryfallImageUris;
}

export interface ScryfallCard {
  object: string;
  set: string;
  collector_number: string;
  layout?: string;
  image_uris?: ScryfallImageUris;
  card_faces?: ScryfallCardFace[];
}

interface CollectionResponse {
  object: string;
  data: ScryfallCard[];
  not_found?: unknown[];
}

export function pickCardImageUri(card: ScryfallCard): string | null {
  const top = card.image_uris;
  if (top) {
    return top.large ?? top.normal ?? top.png ?? top.small ?? null;
  }
  const face0 = card.card_faces?.[0]?.image_uris;
  if (face0) {
    return face0.large ?? face0.normal ?? face0.png ?? face0.small ?? null;
  }
  return null;
}

export function cardIdToScryfallParts(id: string): { set: string; collector_number: string } {
  const i = id.lastIndexOf('-');
  return {
    set: id.slice(0, i),
    collector_number: id.slice(i + 1),
  };
}

async function readJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Scryfall HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json() as Promise<T>;
}

/** POST /cards/collection — up to 75 identifiers per request. */
export async function fetchCardsCollection(
  identifiers: { set: string; collector_number: string }[],
): Promise<ScryfallCard[]> {
  const res = await fetch(`${API}/cards/collection`, {
    method: 'POST',
    headers: {
      ...jsonHeaders,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ identifiers }),
  });
  const body = await readJson<CollectionResponse>(res);
  if (body.object !== 'list' || !Array.isArray(body.data)) {
    throw new Error('Unexpected Scryfall collection response');
  }
  return body.data;
}

/** GET /cards/:set/:collector_number — fallback for a single card. */
export async function fetchCardBySetAndCollector(
  set: string,
  collectorNumber: string,
): Promise<ScryfallCard> {
  const encodedSet = encodeURIComponent(set);
  const encodedNum = encodeURIComponent(collectorNumber);
  const res = await fetch(`${API}/cards/${encodedSet}/${encodedNum}`, {
    headers: jsonHeaders,
  });
  return readJson<ScryfallCard>(res);
}

/** Gentle delay between sequential requests (Scryfall rate guidance for scripts). */
export function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
