import { useState } from 'react';
import type { DayLogItem, DayLogTabId } from '../../types/nutrition';

interface DayLogTab {
  id: DayLogTabId;
  label: string;
}

const TABS: DayLogTab[] = [
  { id: 'up-next', label: 'Up next' },
  { id: 'completed', label: 'Completed' },
  { id: 'Supplements', label: 'Supplements' },
  { id: 'Meals', label: 'Meals' },
  { id: 'Reminders', label: 'Reminders' },
];

interface DayLogCardProps {
  items: DayLogItem[];
  onToggleItem: (id: number) => void;
}

export default function DayLogCard({ items, onToggleItem }: DayLogCardProps) {
  const [activeTab, setActiveTab] = useState<DayLogTabId>('up-next');

  const upNextItems = items.filter((i) => !i.completed);
  const completedItems = items.filter((i) => i.completed);

  const visibleItems: DayLogItem[] = (() => {
    if (activeTab === 'up-next') return upNextItems;
    if (activeTab === 'completed') return completedItems;
    if (activeTab === 'Reminders') {
      return items.filter((i) => i.category === 'Water' || i.category === 'Sleep');
    }
    return items.filter((i) => i.category === activeTab);
  })();

  const getTabLabel = (tab: DayLogTab): string => {
    if (tab.id === 'up-next') return `${tab.label} (${upNextItems.length})`;
    if (tab.id === 'completed') return `${tab.label} (${completedItems.length})`;
    return tab.label;
  };

  return (
    <article className="lg:col-span-7 lg:h-[384px] bg-light-surface-container-lowest rounded-lg p-card-pad border border-light-outline-variant shadow-[0_2px_12px_rgba(26,27,31,0.04)] flex flex-col gap-gutter-lg overflow-hidden">
      <header className="flex flex-wrap items-start justify-between gap-gutter-md shrink-0">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Day Log
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {completedItems.length} of {items.length} completed
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Day log sections"
          className="inline-flex flex-wrap items-center gap-gutter-xs rounded-full bg-light-surface-container-low p-gutter-xs border border-light-outline-variant"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={
                  isActive
                    ? 'rounded-full bg-light-surface-container-lowest text-light-on-surface px-gutter-md py-gutter-xs shadow-[0_1px_4px_rgba(26,27,31,0.06)] font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                    : 'rounded-full text-light-on-surface-variant px-gutter-md py-gutter-xs font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                }
              >
                {getTabLabel(tab)}
              </button>
            );
          })}
        </div>
      </header>

      <div
        role="tabpanel"
        className="flex-1 min-h-0 overflow-y-auto pr-gutter-xs flex flex-col divide-y divide-light-outline-variant"
      >
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => {
            const isDone = item.completed;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isDone}
                onClick={() => onToggleItem(item.id)}
                className="w-full text-left py-gutter-md flex items-center justify-between gap-gutter-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span
                    aria-hidden="true"
                    className={
                      isDone
                        ? 'w-5 h-5 rounded-full bg-success text-light-on-primary flex items-center justify-center shrink-0'
                        : 'w-5 h-5 rounded-full border-2 border-light-outline bg-light-surface-container-lowest flex items-center justify-center shrink-0 group-hover:border-light-primary'
                    }
                  >
                    {isDone && (
                      <span className="material-symbols-outlined text-label-md">
                        check
                      </span>
                    )}
                  </span>

                  <div
                    className={
                      isDone
                        ? 'w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant shrink-0'
                        : 'w-9 h-9 rounded-full bg-light-primary-tint flex items-center justify-center text-light-primary shrink-0'
                    }
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span
                      className={
                        isDone
                          ? 'font-title text-title-md text-light-on-surface-variant line-through'
                          : 'font-title text-title-md text-light-on-surface'
                      }
                    >
                      {item.title}
                    </span>
                    <p
                      className={
                        isDone
                          ? 'font-body text-body-md text-light-on-surface-variant line-through'
                          : 'font-body text-body-md text-light-on-surface-variant'
                      }
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>

                <span
                  className={
                    isDone
                      ? 'font-label text-label-sm text-light-on-surface-variant line-through tabular-nums shrink-0'
                      : 'font-label text-label-sm text-light-primary bg-light-primary-tint px-gutter-md py-gutter-xs rounded-full shadow-[0_0_12px_rgba(217,45,75,0.24)] tabular-nums shrink-0'
                  }
                >
                  {item.time}
                </span>
              </button>
            );
          })
        ) : (
          <p className="py-gutter-md font-body text-body-md text-light-on-surface-variant">
            {activeTab === 'up-next'
              ? 'All reminders completed for today.'
              : 'No items in this section yet.'}
          </p>
        )}
      </div>
    </article>
  );
}
