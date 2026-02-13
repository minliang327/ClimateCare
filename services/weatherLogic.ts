
import { WIND_SPEED_MAP } from '../constants';
import { WeatherData, DerivedIndicators, RiskCategory } from '../types';

export const calculateDerivedIndicators = (data: WeatherData): DerivedIndicators => {
  const { temperature: T, humidity: RH, windLevel: WL, windSpeed: V } = data;
  
  let HI: number | null = null;
  let WC: number | null = null;

  // 1. 高温体感 (Heat Index) - 仅在气温高于 26.7°C 时有意义
  if (T >= 26) {
    HI = T + 0.33 * RH - 0.70 * WL - 4.00;
  }
  
  // 2. 风寒指数 (Wind Chill) - 仅在气温低于 15°C 且有风时有意义
  if (T <= 15) {
    const Vx = Math.pow(V, 0.16);
    // 经典风寒公式
    WC = 13.12 + 0.6215 * T - 11.37 * Vx + 0.3965 * T * Vx;
  }

  let category: RiskCategory;
  let level: number;

  // 决策逻辑
  if (T <= 15) {
    const feel = WC !== null ? WC : T;
    if (feel < -10) {
      category = RiskCategory.COLD_EXTREME;
      level = 3;
    } else if (feel < 0) {
      category = RiskCategory.COLD_MOD;
      level = 2;
    } else {
      category = RiskCategory.COLD_LOW;
      level = 1;
    }
  } else if (T >= 26) {
    const feel = HI !== null ? HI : T;
    if (feel >= 40) {
      category = RiskCategory.HEAT_EXTREME;
      level = 7;
    } else if (feel >= 35) {
      category = RiskCategory.HEAT_HIGH;
      level = 6;
    } else if (feel >= 30) {
      category = RiskCategory.HEAT_MOD;
      level = 5;
    } else {
      category = RiskCategory.HEAT_LOW;
      level = 4;
    }
  } else {
    // 舒适区间 15 - 26
    category = RiskCategory.HEAT_LOW;
    level = 4;
  }

  return {
    heatIndex: HI,
    windChill: WC,
    riskLevel: level,
    riskCategory: category
  };
};

export const getWindSpeedFromLevel = (level: number): number => {
  return WIND_SPEED_MAP[level] || 0.1;
};
