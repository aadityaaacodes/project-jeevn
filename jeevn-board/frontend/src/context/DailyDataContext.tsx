import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  GOALS,
  INITIAL_DAY_LOG,
  INITIAL_MEALS,
  INITIAL_VITALS,
} from '../data/summaryData';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import type {
  DailyGoals,
  DayLogItem,
  MacroTotals,
  MealEntry,
  VitalsData,
} from '../types/nutrition';

const STORAGE_KEYS = {
  meals: 'jeevn-board.v1.meals',
  dayLog: 'jeevn-board.v1.dayLog',
  waterMl: 'jeevn-board.v1.waterMl',
  caffeineMg: 'jeevn-board.v1.caffeineMg',
} as const;

interface DailyDataContextValue {
  goals: DailyGoals;
  vitals: VitalsData;
  meals: MealEntry[];
  dayLogItems: DayLogItem[];
  waterMl: number;
  caffeineMg: number;
  totals: MacroTotals;
  toggleDayLogItem: (id: number) => void;
  addMeal: (meal: MealEntry) => void;
  addWater: (amountMl?: number) => void;
  addCaffeine: (amountMg?: number) => void;
  isLogModalOpen: boolean;
  openLogModal: () => void;
  closeLogModal: () => void;
}

const DailyDataContext = createContext<DailyDataContextValue | null>(null);

export function DailyDataProvider({ children }: { children: ReactNode }) {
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

  const toggleDayLogItem = (id: number): void => {
    setDayLogItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const addMeal = (meal: MealEntry): void => {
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

  const value = useMemo<DailyDataContextValue>(
    () => ({
      goals: GOALS,
      vitals: INITIAL_VITALS,
      meals,
      dayLogItems,
      waterMl,
      caffeineMg,
      totals,
      toggleDayLogItem,
      addMeal,
      addWater: (amountMl = 250) => setWaterMl((prev) => prev + amountMl),
      addCaffeine: (amountMg = 80) => setCaffeineMg((prev) => prev + amountMg),
      isLogModalOpen,
      openLogModal: () => setIsLogModalOpen(true),
      closeLogModal: () => setIsLogModalOpen(false),
    }),
    [meals, dayLogItems, waterMl, caffeineMg, totals, isLogModalOpen]
  );

  return (
    <DailyDataContext.Provider value={value}>
      {children}
    </DailyDataContext.Provider>
  );
}

export function useDailyData(): DailyDataContextValue {
  const ctx = useContext(DailyDataContext);
  if (!ctx) {
    throw new Error('useDailyData must be used inside DailyDataProvider');
  }
  return ctx;
}
