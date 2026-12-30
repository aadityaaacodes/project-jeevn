import rawMockData from './mockData.json';
import type {
  DailyGoals,
  DayLogItem,
  FooterLinkGroup,
  MealEntry,
  MockData,
  NavSection,
  TrainingMetric,
  VitalsData,
} from '../types/nutrition';

const mockData = rawMockData as MockData;

export const GOALS: DailyGoals = mockData.goals;
export const INITIAL_VITALS: VitalsData = mockData.vitals;
export const INITIAL_MEALS: MealEntry[] = mockData.meals;
export const INITIAL_DAY_LOG: DayLogItem[] = mockData.dayLog;
export const TRAINING_METRICS: TrainingMetric[] = mockData.trainingMetrics;
export const NAV_SECTIONS: NavSection[] = mockData.navSections;
export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = mockData.footerLinkGroups;
