
export interface AuditInputs {
  currentAge: number;
  gender: 'male' | 'female';
  stressLevel: 'low' | 'moderate' | 'high';
  sittingHours: number;
  sleepHours: number;
  manualHoursPerWeek: number;
  hourlyValue: number;
}

export interface AuditResults {
  predictedAge: number;
  activeAgeCap: number;
  yearsUntilEndActive: number;
  totalDaysRemaining: number;
  daysWastedTotal: number;
  yearsWastedTotal: number;
  yearsSleepingTotal: number;
  yearsFreedomTotal: number;
  moneyLostTotal: number;
  wasteRatio: number;
}

export interface GeminAdvice {
  summary: string;
  recommendations: string[];
}
