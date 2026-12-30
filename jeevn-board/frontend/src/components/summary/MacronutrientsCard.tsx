import type { DailyGoals, MacroTotals } from '../../types/nutrition';

interface MacronutrientsCardProps {
  totals: MacroTotals;
  goals: DailyGoals;
}

interface MacroRowConfig {
  label: string;
  ariaLabel: string;
  value: number;
  goal: number;
  dotClass: string;
  barClass: string;
  badgeClass: string;
}

export default function MacronutrientsCard({
  totals,
  goals,
}: MacronutrientsCardProps) {
  const totalGrams = totals.p + totals.c + totals.f;

  const rows: MacroRowConfig[] = [
    {
      label: 'Protein',
      ariaLabel: 'Protein progress',
      value: totals.p,
      goal: goals.protein,
      dotClass: 'bg-light-secondary-container',
      barClass: 'bg-light-secondary-container',
      badgeClass: 'text-light-secondary bg-light-secondary-tint',
    },
    {
      label: 'Carbs',
      ariaLabel: 'Carbohydrates progress',
      value: totals.c,
      goal: goals.carbs,
      dotClass: 'bg-light-tertiary-container',
      barClass: 'bg-light-tertiary-container',
      badgeClass: 'text-light-on-tertiary-tint bg-light-tertiary-tint',
    },
    {
      label: 'Fat',
      ariaLabel: 'Dietary fat progress',
      value: totals.f,
      goal: goals.fat,
      dotClass: 'bg-macro-fat',
      barClass: 'bg-macro-fat',
      badgeClass: 'text-on-macro-fat-container bg-macro-fat-container',
    },
    {
      label: 'Fiber',
      ariaLabel: 'Dietary fiber progress',
      value: totals.fiber,
      goal: goals.fiber,
      dotClass: 'bg-success',
      barClass: 'bg-success',
      badgeClass: 'text-on-success-container bg-success-container',
    },
  ];

  return (
    <article className="lg:col-span-7 h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Macronutrients
        </h2>
        <span className="font-label text-label-md text-light-on-surface-variant bg-light-surface-container-low px-gutter-md py-gutter-xs rounded-full tabular-nums">
          {totalGrams} g total logged
        </span>
      </header>

      <div className="flex-1 flex flex-col justify-evenly gap-gutter-md">
        {rows.map((row) => {
          const pct = Math.round((row.value / row.goal) * 100);
          return (
            <div key={row.label} className="flex flex-col gap-gutter-xs">
              <div className="flex items-baseline justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className={`w-3 h-3 rounded-full ${row.dotClass}`} aria-hidden="true" />
                  <span className="font-title text-title-md text-light-on-surface">
                    {row.label}
                  </span>
                  <span
                    className={`font-label text-label-sm ${row.badgeClass} px-gutter-sm py-gutter-xs rounded-full tabular-nums`}
                  >
                    {pct}%
                  </span>
                </div>
                <div className="flex items-baseline gap-gutter-xs tabular-nums">
                  <span className="font-title text-title-lg text-light-on-surface">
                    {row.value} g
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    / {row.goal} g
                  </span>
                </div>
              </div>
              <div
                className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden"
                role="progressbar"
                aria-label={row.ariaLabel}
                aria-valuenow={row.value}
                aria-valuemin={0}
                aria-valuemax={row.goal}
              >
                <div
                  className={`h-full rounded-full ${row.barClass} transition-all duration-surface-enter`}
                  style={{ width: `${Math.min(100, pct)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
