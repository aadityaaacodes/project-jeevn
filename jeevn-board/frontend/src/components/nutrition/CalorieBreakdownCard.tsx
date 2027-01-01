import { useState } from 'react';
import ProgressRing from '../summary/ProgressRing';
import type { DailyGoals, MacroTotals, MealEntry } from '../../types/nutrition';

type VizMode = 'nutrients' | 'gross' | 'meals';

interface CalorieBreakdownCardProps {
  totals: MacroTotals;
  goals: DailyGoals;
  meals: MealEntry[];
  activeBurnKcal: number;
  onOpenLogModal: () => void;
}

const MODE_OPTIONS: Array<{ id: VizMode; label: string }> = [
  { id: 'nutrients', label: 'Nutrient Breakdown' },
  { id: 'gross', label: 'Gross' },
  { id: 'meals', label: 'Meal Distribution' },
];

const SECTION_JUMPS = [
  {
    href: '#section-macronutrients',
    label: 'Macros',
    className:
      'bg-light-secondary-tint border-light-secondary/20 text-light-secondary',
  },
  {
    href: '#section-extras',
    label: 'Extras',
    className:
      'bg-macro-fat-container border-macro-fat/20 text-on-macro-fat-container',
  },
  {
    href: '#section-vitamins',
    label: 'Vitamins',
    className:
      'bg-light-tertiary-tint border-light-tertiary/20 text-light-on-tertiary-tint',
  },
  {
    href: '#section-minerals',
    label: 'Minerals',
    className:
      'bg-light-primary-tint border-light-primary/20 text-light-on-primary-tint',
  },
] as const;

function DisabledActionButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant/60 border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-sm cursor-not-allowed"
    >
      <span>{label}</span>
      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
        arrow_outward
      </span>
    </button>
  );
}

export default function CalorieBreakdownCard({
  totals,
  goals,
  meals,
  activeBurnKcal,
  onOpenLogModal,
}: CalorieBreakdownCardProps) {
  const [mode, setMode] = useState<VizMode>('nutrients');

  const consumed = totals.kcal;
  const remaining = Math.max(0, goals.kcal - consumed);
  const proteinKcal = totals.p * 4;
  const carbsKcal = totals.c * 4;
  const fatKcal = totals.f * 9;
  const otherKcal = Math.max(0, consumed - (proteinKcal + carbsKcal + fatKcal));
  const totalMealKcal = Math.max(1, consumed);

  const scrollToSection = (selector: string): void => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="section-calorie-visualizer"
      aria-label="Calorie Visualizer"
      className="flex flex-col gap-gutter-md"
    >
      <article className="bg-light-surface-container-lowest rounded-lg p-card-pad border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Calorie Breakdown
          </h2>
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Calorie breakdown views"
          >
            {MODE_OPTIONS.map((option) => {
              const active = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(option.id)}
                  className={
                    active
                      ? 'rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                      : 'rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="flex flex-col md:flex-row items-center gap-gutter-lg lg:gap-section">
          <ProgressRing
            size={224}
            radius={92}
            strokeWidth={18}
            value={consumed}
            max={goals.kcal}
            color="#D92D4B"
            ariaLabel="Calorie visualization ring"
          >
            <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
              {mode === 'nutrients'
                ? consumed.toLocaleString('en-US')
                : `${consumed.toLocaleString('en-US')} / ${goals.kcal.toLocaleString('en-US')}`}
            </span>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {mode === 'nutrients'
                ? 'kcal split by nutrient'
                : mode === 'meals'
                  ? `kcal across ${meals.length} ${meals.length === 1 ? 'meal' : 'meals'}`
                  : 'kcal eaten'}
            </span>
          </ProgressRing>

          <div className="flex-1 w-full min-w-0 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface">
                {mode === 'nutrients'
                  ? 'Nutrient Breakdown'
                  : mode === 'meals'
                    ? 'Meal Distribution'
                    : 'Gross Energy Summary'}
              </span>
              {mode === 'meals' && (
                <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-tint text-light-secondary px-gutter-md py-gutter-xs font-label text-label-sm tabular-nums">
                  {meals.length} {meals.length === 1 ? 'meal' : 'meals'} logged
                </span>
              )}
              {mode === 'gross' && (
                <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint px-gutter-md py-gutter-xs font-label text-label-sm tabular-nums">
                  {Math.round((consumed / goals.kcal) * 100)}% of target
                </span>
              )}
            </div>

            {mode === 'nutrients' && (
              <>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {[
                    {
                      label: `Protein (${totals.p} g)`,
                      kcal: proteinKcal,
                      color: '#0070EB',
                    },
                    {
                      label: `Carbs (${totals.c} g)`,
                      kcal: carbsKcal,
                      color: '#008366',
                    },
                    {
                      label: `Fat (${totals.f} g)`,
                      kcal: fatKcal,
                      color: '#B45309',
                    },
                    {
                      label: 'Fiber & trace',
                      kcal: otherKcal,
                      color: '#D92D4B',
                    },
                  ].map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-gutter-sm rounded bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
                    >
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-label text-label-md tabular-nums shrink-0">
                        {item.kcal.toLocaleString('en-US')} kcal
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm pt-gutter-xs">
                  {SECTION_JUMPS.map((jump) => (
                    <button
                      key={jump.href}
                      type="button"
                      onClick={() => scrollToSection(jump.href)}
                      className={`rounded border px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity duration-state-change ease-state-change ${jump.className}`}
                    >
                      <span>{jump.label}</span>
                      <span
                        className="material-symbols-outlined text-label-lg"
                        aria-hidden="true"
                      >
                        arrow_outward
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {mode === 'gross' && (
              <>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {[
                    ['Calories Eaten', `${consumed.toLocaleString('en-US')} kcal`],
                    ['Calories Burnt', `${activeBurnKcal.toLocaleString('en-US')} kcal`],
                    ['Remaining', `${remaining.toLocaleString('en-US')} kcal`],
                    ['Target', `${goals.kcal.toLocaleString('en-US')} kcal`],
                  ].map(([label, amount]) => (
                    <li
                      key={label}
                      className="flex items-center justify-between gap-gutter-sm rounded bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
                    >
                      <span>{label}</span>
                      <span className="font-label text-label-md tabular-nums shrink-0">
                        {amount}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={onOpenLogModal}
                    className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                    <span>Log</span>
                  </button>
                  <DisabledActionButton label="Energy Breakdown" />
                  <DisabledActionButton label="Goal Calibration" />
                </div>
              </>
            )}

            {mode === 'meals' && (
              <>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {meals.map((meal) => {
                    const pct = Math.round((meal.kcal / totalMealKcal) * 100);
                    return (
                      <li
                        key={meal.id}
                        className="flex items-center justify-between gap-gutter-sm rounded bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
                      >
                        <div className="flex items-center gap-gutter-sm min-w-0">
                          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                            {meal.time}
                          </span>
                          <span className="truncate">{meal.category}</span>
                        </div>
                        <div className="flex items-center gap-gutter-sm shrink-0">
                          <span className="font-label text-label-sm text-light-secondary tabular-nums">
                            {pct}%
                          </span>
                          <span className="font-label text-label-md tabular-nums">
                            {meal.kcal.toLocaleString('en-US')} kcal
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={onOpenLogModal}
                    className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                    <span>Log</span>
                  </button>
                  <DisabledActionButton label="Consumption Tracker" />
                  <DisabledActionButton label="Meal Planner" />
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
