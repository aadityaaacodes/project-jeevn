import type { CSSProperties } from 'react';
import ProgressRing from '../summary/ProgressRing';
import type { NutrientAccent, NutrientEntry } from '../../types/nutrition';

const ACCENT_STYLES: Record<
  NutrientAccent,
  { pctText: string; remBg: string; remText: string }
> = {
  primary: {
    pctText: 'text-light-primary',
    remBg: 'bg-light-primary-tint shadow-[0_0_14px_rgba(217,45,75,0.22)]',
    remText: 'text-light-on-primary-tint',
  },
  secondary: {
    pctText: 'text-light-secondary',
    remBg: 'bg-light-secondary-tint shadow-[0_0_14px_rgba(0,112,235,0.22)]',
    remText: 'text-light-secondary',
  },
  tertiary: {
    pctText: 'text-light-on-tertiary-tint',
    remBg: 'bg-light-tertiary-tint shadow-[0_0_14px_rgba(0,131,102,0.22)]',
    remText: 'text-light-on-tertiary-tint',
  },
  fat: {
    pctText: 'text-on-macro-fat-container',
    remBg: 'bg-macro-fat-container shadow-[0_0_14px_rgba(180,83,9,0.22)]',
    remText: 'text-on-macro-fat-container',
  },
  success: {
    pctText: 'text-on-success-container',
    remBg: 'bg-success-container shadow-[0_0_14px_rgba(21,128,61,0.22)]',
    remText: 'text-on-success-container',
  },
};

interface NutrientCardProps {
  nutrient: NutrientEntry;
  expanded: boolean;
  expCol?: number;
  expRow?: number;
  onToggle: () => void;
  onClose: () => void;
}

export default function NutrientCard({
  nutrient,
  expanded,
  expCol,
  expRow,
  onToggle,
  onClose,
}: NutrientCardProps) {
  const accentStyle = ACCENT_STYLES[nutrient.accent];
  const cardStyle =
    expanded && expCol !== undefined && expRow !== undefined
      ? ({ '--exp-col': String(expCol), '--exp-row': String(expRow) } as CSSProperties)
      : undefined;

  return (
    <article
      data-expanded={expanded ? 'true' : 'false'}
      style={cardStyle}
      className={`nutrient-card h-full bg-light-surface-container-lowest rounded-lg p-card-pad border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-lg ${
        expanded ? 'sm:col-span-2' : ''
      }`}
    >
      <div className="relative flex items-center justify-between gap-gutter-sm min-h-[32px]">
        <h3>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={onToggle}
            className="text-left font-title text-title-lg text-light-on-surface underline decoration-light-outline underline-offset-4 hover:text-light-primary hover:decoration-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm transition-colors duration-state-change ease-state-change"
          >
            {nutrient.name}
          </button>
        </h3>

        {expanded && (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-0 inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              close
            </span>
            <span>Close</span>
          </button>
        )}
      </div>

      <div className="nutrient-card-body flex flex-col gap-gutter-lg">
        <div
          className={`flex items-center gap-gutter-lg ${
            expanded ? 'justify-start' : 'justify-center'
          }`}
        >
          <ProgressRing
            size={128}
            radius={52}
            strokeWidth={11}
            value={nutrient.value}
            max={nutrient.goal}
            color={nutrient.ringColor}
            ariaLabel={nutrient.ariaLabel}
          >
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {nutrient.valueDisplay}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {nutrient.goalDisplay}
            </span>
          </ProgressRing>

          {expanded && nutrient.upcomingSources.length > 0 && (
            <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Upcoming Sources
              </span>
              <ul className="flex flex-col gap-gutter-xs">
                {nutrient.upcomingSources.map((src, idx) => (
                  <li
                    key={`${src.time}-${src.label}-${idx}`}
                    className="flex items-center justify-between gap-gutter-sm rounded bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-label-md text-light-on-surface"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                        {src.time}
                      </span>
                      <span className="truncate">{src.label}</span>
                    </div>
                    <span className="font-label text-label-sm tabular-nums shrink-0">
                      {src.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {expanded && nutrient.trivia && (
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm flex items-start justify-between gap-gutter-md">
            <p className="font-body text-label-md text-light-on-surface-variant">
              {nutrient.trivia}
            </p>
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant/60 shrink-0 cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_outward
              </span>
            </span>
          </div>
        )}

        {expanded && (
          <div className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">
                {nutrient.detailHeading ?? 'Top Sources Today'}
              </span>
              <span className={`font-label text-label-sm tabular-nums ${accentStyle.pctText}`}>
                {nutrient.goalPctLabel}
              </span>
            </div>

            <ul className="flex flex-col gap-gutter-xs">
              {nutrient.topSources.map((src, idx) => (
                <li
                  key={`${src.time}-${src.label}-${idx}`}
                  className="flex items-center justify-between gap-gutter-sm rounded bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                      {src.time}
                    </span>
                    <span className="truncate">{src.label}</span>
                  </div>
                  <span className="font-label text-label-md tabular-nums shrink-0">
                    {src.amount}
                  </span>
                </li>
              ))}
            </ul>

            <div
              className={`rounded px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm ${accentStyle.remBg}`}
            >
              <span className={`font-label text-label-sm ${accentStyle.remText}`}>
                Remaining
              </span>
              <span className={`font-label text-label-md tabular-nums ${accentStyle.remText}`}>
                {nutrient.remainingDisplay}
              </span>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
