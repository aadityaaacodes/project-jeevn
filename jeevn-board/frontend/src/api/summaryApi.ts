import {
  GOALS,
  INITIAL_DAY_LOG,
  INITIAL_MEALS,
  INITIAL_VITALS,
  TRAINING_METRICS,
} from '../data/summaryData';
import type {
  DailyGoals,
  DayLogItem,
  MealEntry,
  TrainingMetric,
  VitalsData,
} from '../types/nutrition';

export interface SummaryResponse {
  goals: DailyGoals;
  vitals: VitalsData;
  meals: MealEntry[];
  dayLog: DayLogItem[];
  trainingMetrics: TrainingMetric[];
}

/**
 * Fetches daily summary data.
 * Currently returns local mockData.json; swap the body for `apiRequest<SummaryResponse>('/api/summary?date=...')`
 * once the backend is connected.
 */
export async function fetchSummary(_date: string): Promise<SummaryResponse> {
  return {
    goals: GOALS,
    vitals: INITIAL_VITALS,
    meals: INITIAL_MEALS,
    dayLog: INITIAL_DAY_LOG,
    trainingMetrics: TRAINING_METRICS,
  };
}
