export type CardId =
  | 'tmc-1' | 'tmc-2' | 'tmc-3' | 'tmc-4' | 'tmc-5' | 'tmc-6'
  | 'tmc-9' | 'tmc-10' | 'tmc-12' | 'tmc-13' | 'tmc-14' | 'tmc-15'
  | 'tmc-19' | 'tmc-20' | 'tmc-22' | 'tmc-27' | 'tmc-28' | 'tmc-30'
  | 'tmc-33';

export interface CardDef {
  id: CardId;
  name: string;
  accentColor?: string;
}

/**
 * Card art is loaded at runtime from Scryfall (set `tmc`, collector = suffix of id).
 * @see https://scryfall.com/docs/api
 */
export const CARDS: Record<CardId, CardDef> = {
  'tmc-1':  { id: 'tmc-1',  name: 'Leonardo',       accentColor: '#3B82F6' },
  'tmc-2':  { id: 'tmc-2',  name: 'Donatello',      accentColor: '#A855F7' },
  'tmc-3':  { id: 'tmc-3',  name: 'Splinter' },
  'tmc-4':  { id: 'tmc-4',  name: 'Raphael',        accentColor: '#EF4444' },
  'tmc-5':  { id: 'tmc-5',  name: 'Michelangelo',   accentColor: '#F97316' },
  'tmc-6':  { id: 'tmc-6',  name: 'Heroes in a\nHalf-Shell' },
  'tmc-9':  { id: 'tmc-9',  name: "April O'Neil" },
  'tmc-10': { id: 'tmc-10', name: 'Baxter' },
  'tmc-12': { id: 'tmc-12', name: 'Irma' },
  'tmc-13': { id: 'tmc-13', name: 'Krang' },
  'tmc-14': { id: 'tmc-14', name: 'Ray Fillet' },
  'tmc-15': { id: 'tmc-15', name: 'Bebop' },
  'tmc-19': { id: 'tmc-19', name: 'Rat King' },
  'tmc-20': { id: 'tmc-20', name: 'Shredder' },
  'tmc-22': { id: 'tmc-22', name: 'Casey Jones' },
  'tmc-27': { id: 'tmc-27', name: 'Tempestra' },
  'tmc-28': { id: 'tmc-28', name: 'Tokka & Rahzar' },
  'tmc-30': { id: 'tmc-30', name: 'Leatherhead' },
  'tmc-33': { id: 'tmc-33', name: 'Rocksteady' },
};

export const ALL_CARD_IDS = Object.keys(CARDS) as CardId[];

export type PickType = 'solo' | 'fixed-pair' | 'partner-pair';

export interface PickOutcome {
  type: PickType;
  cards: CardId[];
}

/*
 * Commander pick model (Turtle Power! precon): each legal configuration is one
 * outcome with equal probability — 11 solo + 1 Partner with pair + C(6,2) Character
 * Select pairs = 27 total. When adding or removing legends, assign each to exactly one
 * of: SOLO_IDS, PARTNER_IDS (Character Select), or the fixed Partner with pair only
 * (never also as solo).
 */
// Cards with Partner—Character Select (any two can be paired)
const PARTNER_IDS: CardId[] = ['tmc-1', 'tmc-2', 'tmc-3', 'tmc-4', 'tmc-5', 'tmc-9'];

// Cards with no partner ability (solo commander only)
const SOLO_IDS: CardId[] = [
  'tmc-6', 'tmc-10', 'tmc-12', 'tmc-13', 'tmc-14',
  'tmc-19', 'tmc-20', 'tmc-22', 'tmc-27', 'tmc-28', 'tmc-30',
];

function buildOutcomes(): PickOutcome[] {
  const outcomes: PickOutcome[] = [];

  // 11 solo outcomes
  for (const id of SOLO_IDS) {
    outcomes.push({ type: 'solo', cards: [id] });
  }

  // 1 fixed-pair outcome: Bebop + Rocksteady always together
  outcomes.push({ type: 'fixed-pair', cards: ['tmc-15', 'tmc-33'] });

  // 15 partner-pair outcomes: C(6,2) = 15
  for (let i = 0; i < PARTNER_IDS.length; i++) {
    for (let j = i + 1; j < PARTNER_IDS.length; j++) {
      outcomes.push({ type: 'partner-pair', cards: [PARTNER_IDS[i], PARTNER_IDS[j]] });
    }
  }

  return outcomes;
}

export const PICK_OUTCOMES: PickOutcome[] = buildOutcomes();
// PICK_OUTCOMES.length === 27 (11 solo + 1 fixed-pair + 15 partner-pairs)
