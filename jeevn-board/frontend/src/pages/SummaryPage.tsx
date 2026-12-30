import { useMemo, useState } from 'react';
import {
  GOALS,
  INITIAL_DAY_LOG,
  INITIAL_MEALS,
  INITIAL_VITALS,
} from '../data/summaryData';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import type { DayLogItem, MacroTotals, MealEntry } from '../types/nutrition';
import CalorieCard from '../components/summary/CalorieCard';
import MacronutrientsCard from '../components/summary/MacronutrientsCard';
import DayLogCard from '../components/summary/DayLogCard';
import TrainingCard from '../components/summary/TrainingCard';
import VitalsRow from '../components/summary/VitalsRow';
import LogMealModal from '../components/summary/LogMealModal';

const STORAGE_KEYS = {
  meals: 'jeevn-board.v1.meals',
  dayLog: 'jeevn-board.v1.dayLog',
  waterMl: 'jeevn-board.v1.waterMl',
  caffeineMg: 'jeevn-board.v1.caffeineMg',
} as const;

export default function SummaryPage() {
  const [meals, setMeals] = useLocalStorageState<MealEntry[]>(
    STORAGE_KEYS.meals,
    INITIAL_MEALS
  );
  const [dayLogItems, setDayLogItems] = useLocalStorageState<DayLogItem[]>(
    STORAGE_KEYS.dayLog,
    INITIAL_DAY_LOG
  );
  const [waterMl, setWaterMl] = useLocalStorageState<number>(
    STORAGE_KEYS.waterMl,
    INITIAL_VITALS.waterMl
  );
  const [caffeineMg, setCaffeineMg] = useLocalStorageState<number>(
    STORAGE_KEYS.caffeineMg,
    INITIAL_VITALS.caffeineMg
  );
  const [isLogModalOpen, setIsLogModalOpen] = useState<boolean>(false);

  const totals = useMemo<MacroTotals>(
    () =>
      meals.reduce<MacroTotals>(
        (acc, meal) => {
          acc.kcal += meal.kcal;
          acc.p += meal.p;
          acc.c += meal.c;
          acc.f += meal.f;
          acc.fiber += meal.fiber;
          return acc;
        },
        { kcal: 0, p: 0, c: 0, f: 0, fiber: 0 }
      ),
    [meals]
  );

  const handleToggleDayLogItem = (id: number): void => {
    setDayLogItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAddMeal = (meal: MealEntry): void => {
    setMeals((prev) => [...prev, meal]);
    setDayLogItems((prev) => [
      ...prev,
      {
        id: meal.id + 1,
        category: 'Meals',
        title: `${meal.title} (${meal.kcal.toLocaleString('en-US')} kcal)`,
        detail: `${meal.category} · Meals`,
        time: 'Just now',
        icon: meal.icon,
        completed: true,
      },
    ]);
  };

  return (
    <>
      {/* Row 1: Daily Calorie Ring (5 cols) + Day Log (7 cols) */}
      <section
        aria-label="Daily Calories and Day Log"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <CalorieCard
          consumed={totals.kcal}
          goal={GOALS.kcal}
          activeEnergyKcal={INITIAL_VITALS.activeEnergyKcal}
          onOpenLogModal={() => setIsLogModalOpen(true)}
        />
        <DayLogCard items={dayLogItems} onToggleItem={handleToggleDayLogItem} />
      </section>

      {/* Row 2: Macronutrients Breakdown (7 cols) + Training (5 cols) */}
      <section
        aria-label="Macronutrients and Training"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <MacronutrientsCard totals={totals} goals={GOALS} />
        <TrainingCard />
      </section>

      {/* Row 3: Water, Sugar, Caffeine, Calcium, Sleep */}
      <VitalsRow
        waterMl={waterMl}
        caffeineMg={caffeineMg}
        vitals={INITIAL_VITALS}
        goals={GOALS}
        onAddWater={() => setWaterMl((prev) => prev + 250)}
        onAddCaffeine={() => setCaffeineMg((prev) => prev + 80)}
      />

      <LogMealModal
        open={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        onAddMeal={handleAddMeal}
      />
    </>
  );
}
