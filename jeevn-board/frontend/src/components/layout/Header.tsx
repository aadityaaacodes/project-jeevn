import { useRef, useState, type ChangeEvent } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_SECTIONS } from '../../data/summaryData';

function formatSelectedDate(date: Date): string {
  const isToday =
    date.getFullYear() === 2026 && date.getMonth() === 11 && date.getDate() === 29;
  const shortMonthDay = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  if (isToday) return `Today, ${shortMonthDay}`;
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  return `${weekday}, ${shortMonthDay}`;
}

function toInputDateValue(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function Header() {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 11, 29));
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const shiftDate = (days: number): void => {
    setSelectedDate((prev) => {
      const next = new Date(prev);
      next.setDate(next.getDate() + days);
      return next;
    });
  };

  const openDatePicker = (): void => {
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      input.showPicker();
    } else {
      input.click();
    }
  };

  const handleDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (!event.target.value) return;
    const [y, m, d] = event.target.value.split('-').map(Number);
    setSelectedDate(new Date(y, m - 1, d));
  };

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
        {/* Brand Mark & Primary Title */}
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-full bg-light-primary-tint flex items-center justify-center text-light-primary shrink-0">
            <span
              className="material-symbols-outlined text-headline-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              jeevn-board
            </h1>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                Last synced Today, Dec 29 · 6:08 PM
              </span>
            </div>
          </div>
        </div>

        {/* Date Navigation & Section Switcher */}
        <div className="flex flex-wrap items-center gap-gutter-md">
          {/* Date Stepper + Calendar Picker */}
          <div className="flex items-center gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs bg-light-surface-container-low rounded-full p-gutter-xs border border-light-outline-variant">
              <button
                type="button"
                aria-label="Previous day"
                onClick={() => shiftDate(-1)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <span className="font-label text-label-lg text-light-on-surface px-gutter-md tabular-nums">
                {formatSelectedDate(selectedDate)}
              </span>
              <button
                type="button"
                aria-label="Next day"
                onClick={() => shiftDate(1)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-label="Pick a date"
                onClick={openDatePicker}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
              </button>
              <input
                ref={dateInputRef}
                type="date"
                value={toInputDateValue(selectedDate)}
                onChange={handleDateChange}
                aria-label="Select date"
                className="sr-only"
                tabIndex={-1}
              />
            </div>
          </div>

          {/* Section Switcher — Summary and Nutrition active; remaining tabs disabled for now */}
          <nav aria-label="Dashboard sections">
            <div className="inline-flex flex-wrap items-center gap-gutter-xs rounded-full bg-light-surface-container-low p-gutter-xs border border-light-outline-variant">
              {NAV_SECTIONS.map((section) =>
                section.active ? (
                  <NavLink
                    key={section.id}
                    to={section.path}
                    end={section.path === '/'}
                    className={({ isActive }) =>
                      isActive
                        ? 'rounded-full bg-light-surface-container-lowest text-light-on-surface px-gutter-md py-gutter-xs shadow-[0_1px_4px_rgba(26,27,31,0.06)] font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                        : 'rounded-full text-light-on-surface-variant px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change ease-state-change hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                    }
                  >
                    {section.label}
                  </NavLink>
                ) : (
                  <span
                    key={section.id}
                    aria-disabled="true"
                    className="rounded-full text-light-on-surface-variant/60 px-gutter-md py-gutter-xs font-label text-label-md cursor-not-allowed select-none"
                  >
                    {section.label}
                  </span>
                )
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
