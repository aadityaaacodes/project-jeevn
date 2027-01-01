import { useMemo } from 'react';
import { NUTRITION_DATA } from '../data/nutritionData';
import { useDailyData } from '../context/DailyDataContext';
import CalorieBreakdownCard from '../components/nutrition/CalorieBreakdownCard';
import NutrientGridSection from '../components/nutrition/NutrientGridSection';
import LogMealModal from '../components/summary/LogMealModal';
import type { NutrientEntry } from '../types/nutrition';

function withLiveValues(
  item: NutrientEntry,
  liveValue: number,
  goal: number,
  unit: string,
  format: (n: number) => string = (n) => n.toLocaleString('en-US')
): NutrientEntry {
  const remaining = Math.max(0, goal - liveValue);
  const pct = goal > 0 ? Math.round((liveValue / goal) * 100) : 0;
  const suffix = item.goalPctLabel.includes('cap') ? 'daily cap' : 'daily goal';

  return {
    ...item,
    value: liveValue,
    goal,
    valueDisplay: `${format(liveValue)} ${unit}`,
    goalDisplay: `/ ${format(goal)} ${unit}`,
    remainingDisplay: `${format(remaining)} ${unit}`,
    goalPctLabel: `${pct}% of ${suffix}`,
  };
}

export default function NutritionPage() {
  const {
    goals,
    vitals,
    meals,
    totals,
    waterMl,
    caffeineMg,
    addMeal,
    isLogModalOpen,
    openLogModal,
    closeLogModal,
  } = useDailyData();

  const macronutrients = useMemo<NutrientEntry[]>(
    () =>
      NUTRITION_DATA.macronutrients.map((item) => {
        if (item.id === 'protein') return withLiveValues(item, totals.p, goals.protein, 'g');
        if (item.id === 'carbs') return withLiveValues(item, totals.c, goals.carbs, 'g');
        if (item.id === 'fat') return withLiveValues(item, totals.f, goals.fat, 'g');
        if (item.id === 'fiber') return withLiveValues(item, totals.fiber, goals.fiber, 'g');
        return item;
      }),
    [totals, goals]
  );

  const extras = useMemo<NutrientEntry[]>(
    () =>
      NUTRITION_DATA.extras.map((item) => {
        if (item.id === 'caffeine') {
          return withLiveValues(item, caffeineMg, goals.caffeineMg, 'mg');
        }
        if (item.id === 'water') {
          const waterL = Number((waterMl / 1000).toFixed(2));
          const goalL = Number((goals.waterMl / 1000).toFixed(2));
          return withLiveValues(item, waterL, goalL, 'L', (n) => n.toString());
        }
        return item;
      }),
    [waterMl, caffeineMg, goals]
  );

  return (
    <>
      <CalorieBreakdownCard
        totals={totals}
        goals={goals}
        meals={meals}
        activeBurnKcal={vitals.activeEnergyKcal}
        onOpenLogModal={openLogModal}
      />

      <NutrientGridSection
        id="section-macronutrients"
        title="Macronutrients"
        items={macronutrients}
      />

      <NutrientGridSection id="section-extras" title="Extras" items={extras} />

      <NutrientGridSection
        id="section-vitamins"
        title="Vitamins"
        items={NUTRITION_DATA.vitamins}
      />

      <NutrientGridSection
        id="section-minerals"
        title="Minerals"
        items={NUTRITION_DATA.minerals}
      />

      <LogMealModal
        open={isLogModalOpen}
        onClose={closeLogModal}
        onAddMeal={addMeal}
      />
    </>
  );
}
