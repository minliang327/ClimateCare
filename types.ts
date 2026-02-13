
export enum RiskCategory {
  COLD_EXTREME = 'Cold-Extreme',
  COLD_MOD = 'Cold-Mod',
  COLD_LOW = 'Cold-Low',
  HEAT_LOW = 'Heat-Low',
  HEAT_MOD = 'Heat-Mod',
  HEAT_HIGH = 'Heat-High',
  HEAT_EXTREME = 'Heat-Extreme'
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windLevel: number;
  windSpeed: number;
}

export interface DerivedIndicators {
  heatIndex: number | null;
  windChill: number | null;
  riskLevel: number; // 1-7
  riskCategory: RiskCategory;
}

export interface Meal {
  name: string;
  benefit: string;
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  supplement: Meal;
}

export interface DressingInfo {
  indoor: string[];
  outdoor: string[];
  diet: string[]; // Keep for compatibility/fallback
  recipe: {
    name: string;
    description: string;
  };
  warning?: string;
}

export interface AIResponse {
  advice: string;
  mealPlan: MealPlan;
}
