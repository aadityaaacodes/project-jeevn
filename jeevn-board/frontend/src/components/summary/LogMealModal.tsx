import { useState, type FormEvent } from 'react';
import type { MealCategory, MealEntry } from '../../types/nutrition';

const ICON_MAP: Record<MealCategory, string> = {
  Breakfast: 'egg_alt',
  Lunch: 'rice_bowl',
  Dinner: 'dinner_dining',
  Snack: 'nutrition',
};

interface LogMealModalProps {
  open: boolean;
  onClose: () => void;
  onAddMeal: (meal: MealEntry) => void;
}

export default function LogMealModal({
  open,
  onClose,
  onAddMeal,
}: LogMealModalProps) {
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<MealCategory>('Snack');
  const [kcal, setKcal] = useState<string>('280');
  const [protein, setProtein] = useState<string>('18');
  const [carbs, setCarbs] = useState<string>('28');
  const [fat, setFat] = useState<string>('9');

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAddMeal({
      id: Date.now(),
      category,
      time: 'Just now',
      title: trimmed,
      kcal: Number(kcal) || 0,
      p: Number(protein) || 0,
      c: Number(carbs) || 0,
      f: Number(fat) || 0,
      fiber: 0,
      icon: ICON_MAP[category],
    });

    setTitle('');
    setCategory('Snack');
    setKcal('280');
    setProtein('18');
    setCarbs('28');
    setFat('9');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/30">
      <div
        className="bg-light-surface-container-lowest rounded-xl p-card-pad border border-light-outline-variant shadow-[0_12px_36px_rgba(26,27,31,0.14)] w-full max-w-md flex flex-col gap-gutter-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 id="modal-title" className="font-headline text-headline-md text-light-on-surface">
            Log a meal
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="meal-name-input" className="font-label text-label-md text-light-on-surface">
              Meal or food
            </label>
            <input
              id="meal-name-input"
              type="text"
              required
              placeholder="e.g., Turkey avocado wrap"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="meal-category-input" className="font-label text-label-md text-light-on-surface">
                Category
              </label>
              <select
                id="meal-category-input"
                value={category}
                onChange={(e) => setCategory(e.target.value as MealCategory)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="meal-kcal-input" className="font-label text-label-md text-light-on-surface">
                Calories (kcal)
              </label>
              <input
                id="meal-kcal-input"
                type="number"
                min="1"
                max="3000"
                required
                value={kcal}
                onChange={(e) => setKcal(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="meal-protein-input" className="font-label text-label-md text-light-on-surface">
                Protein (g)
              </label>
              <input
                id="meal-protein-input"
                type="number"
                min="0"
                max="300"
                required
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="meal-carbs-input" className="font-label text-label-md text-light-on-surface">
                Carbs (g)
              </label>
              <input
                id="meal-carbs-input"
                type="number"
                min="0"
                max="400"
                required
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="meal-fat-input" className="font-label text-label-md text-light-on-surface">
                Fat (g)
              </label>
              <input
                id="meal-fat-input"
                type="number"
                min="0"
                max="200"
                required
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>

          <footer className="pt-gutter-sm flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-primary-container"
            >
              Add meal
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
