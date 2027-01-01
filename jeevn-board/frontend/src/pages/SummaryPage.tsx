import { useDailyData } from '../context/DailyDataContext';
import CalorieCard from '../components/summary/CalorieCard';
import MacronutrientsCard from '../components/summary/MacronutrientsCard';
import DayLogCard from '../components/summary/DayLogCard';
import TrainingCard from '../components/summary/TrainingCard';
import VitalsRow from '../components/summary/VitalsRow';
import LogMealModal from '../components/summary/LogMealModal';

export default function SummaryPage() {
  const {
    goals,
    vitals,
    dayLogItems,
    waterMl,
    caffeineMg,
    totals,
    toggleDayLogItem,
    addMeal,
    addWater,
    addCaffeine,
    isLogModalOpen,
    openLogModal,
    closeLogModal,
  } = useDailyData();

  return (
    <>
      {/* Row 1: Daily Calorie Ring (5 cols) + Day Log (7 cols) */}
      <section
        aria-label="Daily Calories and Day Log"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <CalorieCard
          consumed={totals.kcal}
          goal={goals.kcal}
          activeEnergyKcal={vitals.activeEnergyKcal}
          onOpenLogModal={openLogModal}
        />
        <DayLogCard items={dayLogItems} onToggleItem={toggleDayLogItem} />
      </section>

      {/* Row 2: Macronutrients Breakdown (7 cols) + Training (5 cols) */}
      <section
        aria-label="Macronutrients and Training"
        className="grid grid-cols-1 lg:grid-cols-12 gap-grid-gap items-stretch"
      >
        <MacronutrientsCard totals={totals} goals={goals} />
        <TrainingCard />
      </section>

      {/* Row 3: Water, Sugar, Caffeine, Calcium, Sleep */}
      <VitalsRow
        waterMl={waterMl}
        caffeineMg={caffeineMg}
        vitals={vitals}
        goals={goals}
        onAddWater={() => addWater(250)}
        onAddCaffeine={() => addCaffeine(80)}
      />

      <LogMealModal
        open={isLogModalOpen}
        onClose={closeLogModal}
        onAddMeal={addMeal}
      />
    </>
  );
}
