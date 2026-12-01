import { normaliseAnswer, stripFadas } from './check.js';
import { conjugate } from './conjugate.js';
import {
  SENTENCE_FORMS,
  type LexiconEntry,
  type Person,
  type SentenceForm,
  type Tense,
} from './types.js';

/**
 * Which sentence form an answer belongs to, if it is a correct conjugation of the
 * same verb, tense and person but in a different form from the one asked for
 * (e.g. "fuair siad" typed for the negative). Fadas are ignored so a near-miss
 * still gets the hint. Returns null when the answer matches no other form.
 */
export function detectOtherForm(
  input: string,
  verb: LexiconEntry,
  tense: Tense,
  asked: SentenceForm,
  person: Person,
): SentenceForm | null {
  const typed = stripFadas(normaliseAnswer(input));
  if (!typed) return null;
  for (const form of SENTENCE_FORMS) {
    if (form === asked) continue;
    const answers = conjugate(verb, tense, form, person)?.answers ?? [];
    if (answers.some((a) => stripFadas(normaliseAnswer(a)) === typed)) return form;
  }
  return null;
}
