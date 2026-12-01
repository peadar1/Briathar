import { describe, expect, it } from 'vitest';
import { conjugate, detectOtherForm, getVerb, SENTENCE_FORMS } from '../src/index.js';

const faigh = getVerb('faigh')!;

describe('detectOtherForm', () => {
  it('spots an affirmative answer given for the negative', () => {
    expect(detectOtherForm('fuair siad', faigh, 'past', 'negative', 'pl3')).toBe('affirmative');
  });

  it('spots each form when another was asked', () => {
    for (const asked of SENTENCE_FORMS) {
      for (const given of SENTENCE_FORMS) {
        if (given === asked) continue;
        const answer = conjugate(faigh, 'past', given, 'pl3')!.answers[0]!;
        expect(detectOtherForm(answer, faigh, 'past', asked, 'pl3')).toBe(given);
      }
    }
  });

  it('ignores fadas, case and a trailing question mark', () => {
    expect(detectOtherForm('An Bhfuair Siad?', faigh, 'past', 'affirmative', 'pl3')).toBe(
      'interrogative',
    );
    expect(detectOtherForm('ni bhfuair siad', faigh, 'past', 'affirmative', 'pl3')).toBe(
      'negative',
    );
  });

  it('returns null for the right form, misspellings and blanks', () => {
    expect(detectOtherForm('ní bhfuair siad', faigh, 'past', 'negative', 'pl3')).toBeNull();
    expect(detectOtherForm('fuar siad', faigh, 'past', 'negative', 'pl3')).toBeNull();
    expect(detectOtherForm('', faigh, 'past', 'negative', 'pl3')).toBeNull();
  });
});
