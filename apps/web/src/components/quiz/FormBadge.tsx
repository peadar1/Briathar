import { FORM_LABELS, type SentenceForm } from '@briathra/conjugator';
import type { CSSProperties } from 'react';
import { cn } from '../../lib/utils';

const GLYPHS: Record<SentenceForm, string> = {
  affirmative: '+',
  negative: '−',
  interrogative: '?',
  negativeInterrogative: '−?',
};

/**
 * CSS variables (`--form`, `--form-soft`) for a sentence form's colour, for use with `border-(--form)` etc.
 * Also recolours the focus outline (`--ring`) inside the element.
 */
export function formColorVars(form: SentenceForm): CSSProperties {
  return {
    '--form': `var(--form-${form})`,
    '--form-soft': `var(--form-${form}-soft)`,
    '--ring': `var(--form-${form})`,
  } as CSSProperties;
}

/** A coloured, symbol-marked label for a sentence form, so the form can't be mistaken for the other tags. */
export function FormBadge({
  form,
  showEnglish,
  size = 'md',
  className,
}: {
  form: SentenceForm;
  showEnglish: boolean;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const label = FORM_LABELS[form];
  return (
    <span
      style={formColorVars(form)}
      data-form={form}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg border-2 border-(--form) bg-(--form-soft) text-(--form)',
        size === 'md' ? 'px-3 py-1.5' : 'px-2 py-0.5',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full bg-(--form) font-bold leading-none text-(--form-soft)',
          size === 'md' ? 'h-7 min-w-7 px-1 text-base' : 'h-5 min-w-5 px-0.5 text-xs',
        )}
      >
        {GLYPHS[form]}
      </span>
      <span className="inline-flex flex-col items-start leading-tight">
        <span className={cn('font-semibold', size === 'md' ? 'text-sm' : 'text-xs')}>
          <span lang="ga">{label.ga}</span>
          {showEnglish && size === 'sm' && (
            <span className="font-normal opacity-80"> · {label.en}</span>
          )}
        </span>
        {showEnglish && size === 'md' && (
          <span className="text-[0.7rem] opacity-80">{label.en}</span>
        )}
      </span>
    </span>
  );
}
