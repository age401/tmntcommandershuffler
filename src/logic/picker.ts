import { PICK_OUTCOMES, PickOutcome, CARDS, CardDef } from '../constants/cards';

export interface PickResult {
  outcome: PickOutcome;
  cardDefs: CardDef[];
  label: string;
}

/**
 * Returns one of 27 equally-probable outcomes by picking a uniform
 * random index into the pre-enumerated PICK_OUTCOMES array.
 * Equal probability is guaranteed structurally — not by weighting.
 */
export function pickRandomCommander(): PickResult {
  const index = Math.floor(Math.random() * PICK_OUTCOMES.length);
  const outcome = PICK_OUTCOMES[index];
  const cardDefs = outcome.cards.map((id) => CARDS[id]);
  const label = cardDefs.map((c) => c.name.replace('\n', ' ')).join(' + ');
  return { outcome, cardDefs, label };
}
