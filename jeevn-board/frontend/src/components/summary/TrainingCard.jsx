import { TRAINING_METRICS } from '../../data/summaryData.js';

export default function TrainingCard() {
  return (
    <article className="lg:col-span-5 h-full bg-light-surface-container-lowest rounded-lg p-card-pad border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Training
        </h2>
      </header>

      <div className="flex flex-col gap-gutter-md">
        {TRAINING_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="bg-light-surface-container-low rounded p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div
                className={`w-9 h-9 rounded-full ${metric.iconBg} flex items-center justify-center ${metric.iconColor} shrink-0`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {metric.icon}
                </span>
              </div>
              <div>
                <span className="font-title text-title-md text-light-on-surface">
                  {metric.title}
                </span>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {metric.subtitle}
                </p>
              </div>
            </div>
            <div className="text-right tabular-nums shrink-0">
              <span className={`font-headline text-headline-md ${metric.valueColor}`}>
                {metric.value}
              </span>{' '}
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {metric.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled
        aria-disabled="true"
        className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant/60 border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-center cursor-not-allowed"
      >
        <span>Training Report</span>
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          arrow_outward
        </span>
      </button>
    </article>
  );
}
