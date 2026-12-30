import { useMemo, useState } from 'react';
import {
  GOALS,
  INITIAL_DAY_LOG,
  INITIAL_MEALS,
} from '../data/summaryData';
import type { DayLogItem, MacroTotals, MealEntry } from '../types/nutrition';
import CalorieCard from '../components/summary/CalorieCard';
import MacronutrientsCard from '../components/summary/MacronutrientsCard';
import DayLogCard from '../components/summary/DayLogCard';
import TrainingCard from '../components/summary/TrainingCard';
import VitalsRow from '../components/summary/VitalsRow';
import LogMealModal from '../components/summary/LogMealModal';

export default function SummaryPage() {
  const [meals, setMeals] = useState<MealEntry[]>(INITIAL_MEALS);
  const [dayLogItems, setDayLogItems] = useState<DayLogItem[]>(INITIAL_DAY_LOG);
  const [waterMl, setWaterMl] = useState<number>(1750);
  const [caffeineMg, setCaffeineMg] = useState<number>(140);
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
      {/* Row 1: Daily Calorie Ring (5 cols) + Macronutrients Breakdown (7 cols) */}
      <section
        aria-label="Daily Calories and Macros"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <CalorieCard
          consumed={totals.kcal}
          goal={GOALS.kcal}
          onOpenLogModal={() => setIsLogModalOpen(true)}
        />
        <MacronutrientsCard totals={totals} goals={GOALS} />
      </section>

      {/* Row 2: Day Log (7 cols) + Training (5 cols) */}
      <section
        aria-label="Day Log and Training"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <DayLogCard items={dayLogItems} onToggleItem={handleToggleDayLogItem} />
        <TrainingCard />
      </section>

      {/* Row 3: Water, Sugar, Caffeine, Calcium, Sleep */}
      <VitalsRow
        waterMl={waterMl}
        caffeineMg={caffeineMg}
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
