export type MealCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export type DayLogCategory = 'Supplements' | 'Meals' | 'Water' | 'Sleep';

export type DayLogTabId = 'up-next' | 'completed' | 'Supplements' | 'Meals' | 'Reminders';

export interface DailyGoals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  waterMl: number;
  sugarG: number;
  caffeineMg: number;
  calciumMg: number;
  sleepMin: number;
}

export interface MealEntry {
  id: number;
  category: MealCategory;
  time: string;
  title: string;
  kcal: number;
  p: number;
  c: number;
  f: number;
  fiber: number;
  icon: string;
}

export interface MacroTotals {
  kcal: number;
  p: number;
  c: number;
  f: number;
  fiber: number;
}

export interface DayLogItem {
  id: number;
  category: DayLogCategory;
  title: string;
  detail: string;
  time: string;
  icon: string;
  completed: boolean;
}

export interface TrainingMetric {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  unit: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  valueColor: string;
}

export interface NavSection {
  id: string;
  label: string;
  path: string;
  active: boolean;
}

export interface FooterLinkItem {
  label: string;
  hasArrow?: boolean;
}

export interface SleepSegments {
  deepPct: number;
  lightPct: number;
  remPct: number;
}

export interface VitalsData {
  activeEnergyKcal: number;
  waterMl: number;
  sugarG: number;
  caffeineMg: number;
  calciumMg: number;
  sleepMinutes: number;
  sleepLabel: string;
  sleepSegments: SleepSegments;
}

export interface MockData {
  goals: DailyGoals;
  vitals: VitalsData;
  meals: MealEntry[];
  dayLog: DayLogItem[];
  trainingMetrics: TrainingMetric[];
  navSections: NavSection[];
  footerLinkGroups: FooterLinkGroup[];
}

export interface FooterLinkGroup {
  heading: string;
  items: FooterLinkItem[];
}

export type NutrientAccent = 'primary' | 'secondary' | 'tertiary' | 'fat' | 'success';

export interface NutrientSourceItem {
  time: string;
  label: string;
  amount: string;
}

export interface NutrientEntry {
  id: string;
  name: string;
  value: number;
  goal: number;
  unit: string;
  valueDisplay: string;
  goalDisplay: string;
  remainingDisplay: string;
  goalPctLabel: string;
  detailHeading?: string;
  ringColor: string;
  accent: NutrientAccent;
  ariaLabel: string;
  upcomingSources: NutrientSourceItem[];
  topSources: NutrientSourceItem[];
  trivia?: string;
}

export interface NutritionPageData {
  macronutrients: NutrientEntry[];
  extras: NutrientEntry[];
  vitamins: NutrientEntry[];
  minerals: NutrientEntry[];
}
