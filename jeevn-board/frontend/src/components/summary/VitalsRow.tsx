import type { DailyGoals, VitalsData } from '../../types/nutrition';
import ProgressRing from './ProgressRing';

interface ReportButtonProps {
  label: string;
}

function ReportButton({ label }: ReportButtonProps) {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant/60 border border-light-outline-variant px-gutter-sm py-gutter-sm font-label text-label-sm text-center cursor-not-allowed"
    >
      <span>{label}</span>
      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
        arrow_outward
      </span>
    </button>
  );
}

interface VitalsRowProps {
  waterMl: number;
  caffeineMg: number;
  vitals: VitalsData;
  goals: DailyGoals;
  onAddWater: () => void;
  onAddCaffeine: () => void;
}

export default function VitalsRow({
  waterMl,
  caffeineMg,
  vitals,
  goals,
  onAddWater,
  onAddCaffeine,
}: VitalsRowProps) {
  return (
    <section
      aria-label="Daily Vitals and Intake"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-grid-gap items-stretch"
    >
      {/* Water Intake */}
      <article className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-8 h-8 rounded-full bg-light-secondary-tint flex items-center justify-center text-light-secondary shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                water_drop
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">Water</h3>
          </div>
          <button
            type="button"
            onClick={onAddWater}
            className="rounded-full bg-light-secondary-tint text-light-secondary px-gutter-sm py-gutter-xs font-label text-label-sm tabular-nums transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary shrink-0"
          >
            +250 ml
          </button>
        </div>

        <div className="flex items-center justify-center">
          <ProgressRing
            size={112}
            radius={45}
            strokeWidth={10}
            value={waterMl}
            max={goals.waterMl}
            color="#0070EB"
            ariaLabel="Water intake progress"
          >
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              {waterMl.toLocaleString('en-US')}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              / {goals.waterMl.toLocaleString('en-US')} ml
            </span>
          </ProgressRing>
        </div>

        <ReportButton label="Water Report" />
      </article>

      {/* Sugar Intake */}
      <article className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-8 h-8 rounded-full bg-macro-fat-container flex items-center justify-center text-on-macro-fat-container shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              icecream
            </span>
          </div>
          <h3 className="font-title text-title-md text-light-on-surface">
            Sugar Intake
          </h3>
        </div>

        <div className="flex items-center justify-center">
          <ProgressRing
            size={112}
            radius={45}
            strokeWidth={10}
            value={vitals.sugarG}
            max={goals.sugarG}
            color="#B45309"
            ariaLabel="Sugar intake progress"
          >
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              {vitals.sugarG} g
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              / {goals.sugarG} g
            </span>
          </ProgressRing>
        </div>

        <ReportButton label="Sugar Report" />
      </article>

      {/* Caffeine Intake */}
      <article className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-8 h-8 rounded-full bg-light-primary-tint flex items-center justify-center text-light-primary shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                local_cafe
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">
              Caffeine
            </h3>
          </div>
          <button
            type="button"
            onClick={onAddCaffeine}
            className="rounded-full bg-light-primary-tint text-light-primary px-gutter-sm py-gutter-xs font-label text-label-sm tabular-nums transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0"
          >
            +80 mg
          </button>
        </div>

        <div className="flex items-center justify-center">
          <ProgressRing
            size={112}
            radius={45}
            strokeWidth={10}
            value={caffeineMg}
            max={goals.caffeineMg}
            color="#D92D4B"
            ariaLabel="Caffeine intake progress"
          >
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              {caffeineMg.toLocaleString('en-US')} mg
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              / {goals.caffeineMg} mg
            </span>
          </ProgressRing>
        </div>

        <ReportButton label="Caffeine Report" />
      </article>

      {/* Calcium Intake */}
      <article className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-8 h-8 rounded-full bg-success-container flex items-center justify-center text-on-success-container shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              health_and_safety
            </span>
          </div>
          <h3 className="font-title text-title-md text-light-on-surface">
            Calcium Intake
          </h3>
        </div>

        <div className="flex items-center justify-center">
          <ProgressRing
            size={112}
            radius={45}
            strokeWidth={10}
            value={vitals.calciumMg}
            max={goals.calciumMg}
            color="#15803D"
            ariaLabel="Calcium intake progress"
          >
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              {vitals.calciumMg.toLocaleString('en-US')} mg
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              / {goals.calciumMg.toLocaleString('en-US')}
            </span>
          </ProgressRing>
        </div>

        <ReportButton label="Micronutrient Report" />
      </article>

      {/* Sleep Report */}
      <article className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-8 h-8 rounded-full bg-light-secondary-tint flex items-center justify-center text-light-secondary shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              bedtime
            </span>
          </div>
          <h3 className="font-title text-title-md text-light-on-surface">
            Sleep Report
          </h3>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-baseline gap-gutter-xs tabular-nums">
            <span className="font-headline text-headline-md text-light-on-surface">
              {vitals.sleepLabel}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              / {Math.round(goals.sleepMin / 60)}h
            </span>
          </div>
          <div
            className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden flex"
            role="progressbar"
            aria-label="Sleep report duration"
            aria-valuenow={vitals.sleepMinutes}
            aria-valuemin={0}
            aria-valuemax={goals.sleepMin}
          >
            <div
              className="h-full bg-light-secondary"
              style={{ width: `${vitals.sleepSegments.deepPct}%` }}
            />
            <div
              className="h-full bg-light-secondary-container"
              style={{ width: `${vitals.sleepSegments.lightPct}%` }}
            />
            <div
              className="h-full bg-light-tertiary-container"
              style={{ width: `${vitals.sleepSegments.remPct}%` }}
            />
          </div>
        </div>

        <ReportButton label="Sleep Report" />
      </article>
    </section>
  );
}
