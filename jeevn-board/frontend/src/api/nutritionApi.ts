import { NUTRITION_DATA } from '../data/nutritionData';
import type { NutritionPageData } from '../types/nutrition';

/**
 * Fetches full daily nutrition breakdown (macros, extras, vitamins, minerals).
 * Currently returns local nutritionMockData.json; swap for `apiRequest<NutritionPageData>('/api/nutrition?date=...')`
 * once the backend is connected.
 */
export async function fetchNutrition(_date: string): Promise<NutritionPageData> {
  return NUTRITION_DATA;
}
