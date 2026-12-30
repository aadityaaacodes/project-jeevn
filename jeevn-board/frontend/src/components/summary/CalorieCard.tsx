import ProgressRing from './ProgressRing';

interface CalorieCardProps {
  consumed: number;
  goal: number;
  activeEnergyKcal: number;
  onOpenLogModal: () => void;
}

export default function CalorieCard({
  consumed,
  goal,
  activeEnergyKcal,
  onOpenLogModal,
}: CalorieCardProps) {
  const remaining = goal - consumed;
  const isOnTrack = consumed <= goal;

  return (
    <article className="lg:col-span-5 h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Calories Consumed
        </h2>
        <span
          role="status"
          className={
            isOnTrack
              ? 'inline-flex items-center gap-gutter-xs rounded-full bg-success-container text-on-success-container px-gutter-md py-gutter-xs font-label text-label-sm shrink-0'
              : 'inline-flex items-center gap-gutter-xs rounded-full bg-warning-container text-on-warning-container px-gutter-md py-gutter-xs font-label text-label-sm shrink-0'
          }
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${isOnTrack ? 'bg-success' : 'bg-warning'}`}
            aria-hidden="true"
          />
          <span>
            {isOnTrack ? 'On track' : `${Math.abs(remaining).toLocaleString('en-US')} over`}
          </span>
        </span>
      </header>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <ProgressRing
          size={224}
          radius={92}
          strokeWidth={18}
          value={consumed}
          max={goal}
          color="#D92D4B"
          ariaLabel="Calories consumed progress"
        >
          <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
            {consumed.toLocaleString('en-US')} / {goal.toLocaleString('en-US')}
          </span>
          <span className="font-label text-label-md text-light-on-surface-variant">
            kcal eaten
          </span>
        </ProgressRing>

        <div className="w-full sm:flex-1 flex flex-col items-stretch justify-center gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenLogModal}
            className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Log</span>
          </button>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant/60 border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-sm text-center cursor-not-allowed"
          >
            <span>Caloric Breakdown</span>
            <span
              className="material-symbols-outlined text-label-lg"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </button>
        </div>
      </div>

      <footer className="bg-light-surface-container-low rounded p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-title-lg text-light-primary"
            aria-hidden="true"
          >
            local_fire_department
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Active energy burned today
          </span>
        </div>
        <span className="font-label text-label-lg text-light-on-surface tabular-nums">
          {activeEnergyKcal.toLocaleString('en-US')} kcal
        </span>
      </footer>
    </article>
  );
}
