// User & Authorization Types
export type UserRole = 'admin' | 'veterinarian' | 'milker' | 'caretaker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
}

// Animal Management Types
export type AnimalStatus = 'lactating' | 'dry' | 'heifer' | 'bull' | 'sold' | 'culled' | 'deceased';
export type AnimalBreed = 'Holstein' | 'Simmental' | 'Jersey' | 'Brown Swiss' | 'Mixed' | 'Other';

export interface Animal {
  id: string;
  earTag: string;
  trEarTag?: string; // TR küpe numarası
  name?: string;
  breed: AnimalBreed;
  birthDate: string;
  motherId?: string;
  fatherId?: string;
  entryDate: string;
  status: AnimalStatus;
  currentGroup?: string;
  location?: string;
  imageUrl?: string;
}

// Group & Location Types
export type GroupType = 'milking' | 'dry' | 'maternity' | 'calf' | 'heifer' | 'bull';

export interface AnimalGroup {
  id: string;
  name: string;
  type: GroupType;
  location: string;
  animalCount: number;
  description?: string;
}

// Reproduction Management Types
export type HeatDetectionMethod = 'observation' | 'automatic' | 'sensor';
export type InseminationStatus = 'first' | 'second' | 'third' | 'fourth_plus';
export type PregnancyStatus = 'pregnant' | 'open' | 'pending_check';
export type BirthDifficulty = 'easy' | 'difficult' | 'cesarean';
export type CalfStatus = 'alive' | 'stillborn';
export type CalfGender = 'male' | 'female';

export interface HeatDetection {
  id: string;
  animalId: string;
  date: string;
  method: HeatDetectionMethod;
  notes?: string;
  detectedBy?: string;
}

export interface Insemination {
  id: string;
  animalId: string;
  date: string;
  bullSemen: string;
  technician: string;
  attemptNumber: InseminationStatus;
  notes?: string;
}

export interface PregnancyCheck {
  id: string;
  animalId: string;
  inseminationId: string;
  checkDate: string;
  status: PregnancyStatus;
  dueDate?: string;
  veterinarian: string;
  notes?: string;
}

export interface Birth {
  id: string;
  animalId: string;
  birthDate: string;
  difficulty: BirthDifficulty;
  calfStatus: CalfStatus;
  calfGender?: CalfGender;
  calfId?: string;
  assistedBy?: string;
  notes?: string;
}

// Milk Production Types
export type MilkingSession = 'morning' | 'afternoon' | 'evening';

export interface MilkRecord {
  id: string;
  animalId: string;
  date: string;
  session: MilkingSession;
  amount: number; // liters
  somaticCellCount?: number;
  fatPercentage?: number;
  proteinPercentage?: number;
  lactosePercentage?: number;
  notes?: string;
}

export interface LactationPeriod {
  id: string;
  animalId: string;
  startDate: string;
  endDate?: string;
  lactationNumber: number;
  totalMilk: number;
  days305Milk?: number; // 305 gün süt hesabı
  peakMilk?: number;
  peakDate?: string;
}

// Feed & Ration Types
export type FeedType = 'corn_silage' | 'sunflower_silage' | 'pea_silage' | 'barley_crushed' | 'hay' | 'concentrate' | 'mineral' | 'other';
export type RationType = 'milking' | 'dry' | 'close_up_dry' | 'heifer' | 'calf';

export interface FeedStock {
  id: string;
  name: string;
  type: FeedType;
  currentAmount: number; // kg
  unit: string;
  costPerUnit: number;
  lastRestockDate: string;
  estimatedFinishDate?: string;
  minThreshold: number;
  notes?: string;
}

export interface RationIngredient {
  feedId: string;
  amount: number; // kg
  percentage: number;
}

export interface Ration {
  id: string;
  name: string;
  type: RationType;
  ingredients: RationIngredient[];
  totalDryMatter: number;
  costPerDay: number;
  notes?: string;
}

export interface FeedConsumption {
  id: string;
  date: string;
  groupId?: string;
  animalId?: string;
  rationId: string;
  amount: number; // kg
  notes?: string;
}

// Health & Treatment Types
export type DiseaseType = 'mastitis' | 'metritis' | 'ketosis' | 'milk_fever' | 'lameness' | 'pneumonia' | 'diarrhea' | 'other';
export type TreatmentStatus = 'active' | 'completed' | 'ongoing';

export interface HealthRecord {
  id: string;
  animalId: string;
  date: string;
  diseaseType: DiseaseType;
  diagnosis: string;
  symptoms: string[];
  severity: 'low' | 'medium' | 'high';
  veterinarian?: string;
  notes?: string;
}

export interface Treatment {
  id: string;
  healthRecordId: string;
  animalId: string;
  startDate: string;
  endDate?: string;
  medication: string;
  dosage: string;
  frequency: string;
  durationDays: number;
  administeredBy: string;
  status: TreatmentStatus;
  milkWithdrawalDays: number;
  milkWithdrawalEndDate: string;
  cost: number;
  notes?: string;
}

export interface MilkWithdrawal {
  id: string;
  animalId: string;
  treatmentId: string;
  startDate: string;
  endDate: string;
  reason: string;
  amountDiscarded: number;
}

// Dry Period Management Types
export interface DryPeriod {
  id: string;
  animalId: string;
  dryOffDate: string;
  expectedCalvingDate: string;
  closeUpStartDate?: string;
  actualCalvingDate?: string;
  durationDays?: number;
  calciumSupplementation: boolean;
  metabolicRiskScore: number; // 1-10
  notes?: string;
}

// Calf Management Types
export interface CalfRecord {
  id: string;
  animalId: string;
  birthDate: string;
  birthWeight?: number;
  colostrumAmount: number; // liters
  colostrumQuality?: 'excellent' | 'good' | 'fair' | 'poor';
  weaningDate?: string;
  heiferTransitionDate?: string;
  notes?: string;
}

export interface CalfFeeding {
  id: string;
  calfId: string;
  date: string;
  milkAmount?: number; // liters
  starterAmount?: number; // kg
  notes?: string;
}

export interface CalfHealth {
  id: string;
  calfId: string;
  date: string;
  condition: 'healthy' | 'diarrhea' | 'pneumonia' | 'other';
  treatment?: string;
  notes?: string;
}

// Economics & Finance Types
export type IncomeType = 'milk_sale' | 'animal_sale' | 'subsidy' | 'other';
export type ExpenseType = 'feed' | 'veterinary' | 'medication' | 'labor' | 'electricity' | 'water' | 'maintenance' | 'other';

export interface Income {
  id: string;
  date: string;
  type: IncomeType;
  amount: number;
  description: string;
  relatedAnimalId?: string;
  notes?: string;
}

export interface Expense {
  id: string;
  date: string;
  type: ExpenseType;
  amount: number;
  description: string;
  relatedAnimalId?: string;
  relatedFeedId?: string;
  notes?: string;
}

export interface ProfitabilityAnalysis {
  animalId: string;
  totalIncome: number;
  totalExpense: number;
  netProfit: number;
  costPerLiter: number;
  incomePerDay: number;
  expensePerDay: number;
}

// Reporting Types
export interface OpenDaysReport {
  animalId: string;
  earTag: string;
  name?: string;
  lastCalvingDate: string;
  openDays: number;
  lastInseminationDate?: string;
  inseminationCount: number;
  status: 'open' | 'pending_check' | 'pregnant';
}

export interface ConceptionRateReport {
  period: string;
  totalInseminations: number;
  successfulInseminations: number;
  conceptionRate: number; // percentage
  byBull: { bullId: string; rate: number }[];
  byTechnician: { technicianName: string; rate: number }[];
}

export interface MilkProductionTrend {
  date: string;
  averageProduction: number;
  totalProduction: number;
  animalCount: number;
  byGroup?: { groupName: string; average: number }[];
}

export interface HerdAgeDistribution {
  ageRange: string;
  count: number;
  percentage: number;
  averageMilk?: number;
}

// Notification Types
export type NotificationType = 
  | 'upcoming_birth' 
  | 'heat_detection' 
  | 'vaccination_due' 
  | 'treatment_end' 
  | 'milk_withdrawal_end'
  | 'feed_stock_low'
  | 'pregnancy_check_due'
  | 'dry_off_due'
  | 'open_days_alert';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  relatedAnimalId?: string;
  relatedGroupId?: string;
  createdAt: string;
  read: boolean;
  actionUrl?: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalAnimals: number;
  milkingCows: number;
  dryCows: number;
  heifers: number;
  calves: number;
  avgDailyMilk: number;
  openCows: number;
  avgOpenDays: number;
  pregnantCows: number;
  upcomingBirths: number;
  activeTreatments: number;
  lowFeedStocks: number;
  todayNotifications: number;
}
