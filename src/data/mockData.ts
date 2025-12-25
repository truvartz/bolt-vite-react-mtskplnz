import { 
  Animal, 
  AnimalGroup, 
  MilkRecord, 
  HealthRecord, 
  Treatment,
  FeedStock,
  Ration,
  Insemination,
  PregnancyCheck,
  Birth,
  DashboardStats,
  Notification,
  Income,
  Expense,
  DryPeriod,
  CalfRecord
} from '../types';

// Mock Animals
export const mockAnimals: Animal[] = [
  {
    id: '1',
    earTag: 'TR-001',
    trEarTag: 'TR123456789',
    name: 'Bella',
    breed: 'Holstein',
    birthDate: '2020-03-15',
    entryDate: '2020-03-15',
    status: 'lactating',
    currentGroup: 'group-1',
    location: 'Barn 1 - Stall 12'
  },
  {
    id: '2',
    earTag: 'TR-002',
    name: 'Daisy',
    breed: 'Simmental',
    birthDate: '2019-07-20',
    motherId: '15',
    entryDate: '2019-07-20',
    status: 'lactating',
    currentGroup: 'group-1',
    location: 'Barn 1 - Stall 13'
  },
  {
    id: '3',
    earTag: 'TR-003',
    name: 'Luna',
    breed: 'Holstein',
    birthDate: '2021-01-10',
    entryDate: '2021-01-10',
    status: 'dry',
    currentGroup: 'group-2',
    location: 'Barn 2 - Stall 5'
  },
  {
    id: '4',
    earTag: 'TR-004',
    name: 'Rose',
    breed: 'Jersey',
    birthDate: '2022-05-18',
    entryDate: '2022-05-18',
    status: 'heifer',
    currentGroup: 'group-4',
    location: 'Heifer Pen 1'
  },
  {
    id: '5',
    earTag: 'TR-005',
    name: 'Star',
    breed: 'Holstein',
    birthDate: '2020-11-25',
    motherId: '1',
    entryDate: '2020-11-25',
    status: 'lactating',
    currentGroup: 'group-1',
    location: 'Barn 1 - Stall 14'
  }
];

// Mock Animal Groups
export const mockGroups: AnimalGroup[] = [
  {
    id: 'group-1',
    name: 'High Production Group',
    type: 'milking',
    location: 'Barn 1',
    animalCount: 45,
    description: 'High producing lactating cows'
  },
  {
    id: 'group-2',
    name: 'Dry Cow Group',
    type: 'dry',
    location: 'Barn 2',
    animalCount: 12,
    description: 'Dry period cows'
  },
  {
    id: 'group-3',
    name: 'Maternity',
    type: 'maternity',
    location: 'Maternity Barn',
    animalCount: 5,
    description: 'Close to calving'
  },
  {
    id: 'group-4',
    name: 'Heifers',
    type: 'heifer',
    location: 'Heifer Pens',
    animalCount: 18,
    description: 'Young heifers'
  },
  {
    id: 'group-5',
    name: 'Calves',
    type: 'calf',
    location: 'Calf Hutches',
    animalCount: 22,
    description: 'Newborn and young calves'
  }
];

// Mock Milk Records
export const mockMilkRecords: MilkRecord[] = [
  {
    id: 'm1',
    animalId: '1',
    date: '2024-12-25',
    session: 'morning',
    amount: 28.5,
    somaticCellCount: 180000,
    fatPercentage: 3.8,
    proteinPercentage: 3.2
  },
  {
    id: 'm2',
    animalId: '1',
    date: '2024-12-25',
    session: 'evening',
    amount: 26.3,
    somaticCellCount: 175000,
    fatPercentage: 3.9,
    proteinPercentage: 3.3
  },
  {
    id: 'm3',
    animalId: '2',
    date: '2024-12-25',
    session: 'morning',
    amount: 32.1,
    somaticCellCount: 120000,
    fatPercentage: 4.1,
    proteinPercentage: 3.4
  }
];

// Mock Health Records
export const mockHealthRecords: HealthRecord[] = [
  {
    id: 'h1',
    animalId: '2',
    date: '2024-12-20',
    diseaseType: 'mastitis',
    diagnosis: 'Clinical mastitis in right front quarter',
    symptoms: ['Swelling', 'Abnormal milk', 'Heat'],
    severity: 'medium',
    veterinarian: 'Dr. Smith'
  },
  {
    id: 'h2',
    animalId: '1',
    date: '2024-12-15',
    diseaseType: 'lameness',
    diagnosis: 'Mild lameness in left hind leg',
    symptoms: ['Limping', 'Reduced activity'],
    severity: 'low'
  }
];

// Mock Treatments
export const mockTreatments: Treatment[] = [
  {
    id: 't1',
    healthRecordId: 'h1',
    animalId: '2',
    startDate: '2024-12-20',
    endDate: '2024-12-27',
    medication: 'Ceftiofur',
    dosage: '2mg/kg',
    frequency: 'Once daily',
    durationDays: 7,
    administeredBy: 'Dr. Smith',
    status: 'ongoing',
    milkWithdrawalDays: 4,
    milkWithdrawalEndDate: '2024-12-24',
    cost: 250
  }
];

// Mock Feed Stocks
export const mockFeedStocks: FeedStock[] = [
  {
    id: 'f1',
    name: 'Corn Silage',
    type: 'corn_silage',
    currentAmount: 25000,
    unit: 'kg',
    costPerUnit: 0.15,
    lastRestockDate: '2024-12-01',
    estimatedFinishDate: '2025-02-15',
    minThreshold: 5000
  },
  {
    id: 'f2',
    name: 'Sunflower Silage',
    type: 'sunflower_silage',
    currentAmount: 8000,
    unit: 'kg',
    costPerUnit: 0.12,
    lastRestockDate: '2024-11-15',
    estimatedFinishDate: '2025-01-20',
    minThreshold: 3000
  },
  {
    id: 'f3',
    name: 'Hay',
    type: 'hay',
    currentAmount: 2500,
    unit: 'kg',
    costPerUnit: 0.25,
    lastRestockDate: '2024-12-10',
    estimatedFinishDate: '2025-01-05',
    minThreshold: 1000,
    notes: 'Running low - need to reorder soon'
  },
  {
    id: 'f4',
    name: 'Concentrate Mix',
    type: 'concentrate',
    currentAmount: 4500,
    unit: 'kg',
    costPerUnit: 0.45,
    lastRestockDate: '2024-12-20',
    estimatedFinishDate: '2025-02-01',
    minThreshold: 2000
  }
];

// Mock Rations
export const mockRations: Ration[] = [
  {
    id: 'r1',
    name: 'High Production Ration',
    type: 'milking',
    ingredients: [
      { feedId: 'f1', amount: 25, percentage: 50 },
      { feedId: 'f2', amount: 10, percentage: 20 },
      { feedId: 'f4', amount: 15, percentage: 30 }
    ],
    totalDryMatter: 22,
    costPerDay: 8.5
  },
  {
    id: 'r2',
    name: 'Dry Cow Ration',
    type: 'dry',
    ingredients: [
      { feedId: 'f1', amount: 15, percentage: 60 },
      { feedId: 'f3', amount: 10, percentage: 40 }
    ],
    totalDryMatter: 12,
    costPerDay: 4.2
  }
];

// Mock Inseminations
export const mockInseminations: Insemination[] = [
  {
    id: 'i1',
    animalId: '1',
    date: '2024-11-15',
    bullSemen: 'Holstein Elite #12345',
    technician: 'John Doe',
    attemptNumber: 'first'
  },
  {
    id: 'i2',
    animalId: '5',
    date: '2024-12-01',
    bullSemen: 'Simmental Champion #67890',
    technician: 'Jane Smith',
    attemptNumber: 'second'
  }
];

// Mock Pregnancy Checks
export const mockPregnancyChecks: PregnancyCheck[] = [
  {
    id: 'p1',
    animalId: '1',
    inseminationId: 'i1',
    checkDate: '2024-12-20',
    status: 'pregnant',
    dueDate: '2025-08-23',
    veterinarian: 'Dr. Johnson'
  }
];

// Mock Births
export const mockBirths: Birth[] = [
  {
    id: 'b1',
    animalId: '2',
    birthDate: '2024-12-15',
    difficulty: 'easy',
    calfStatus: 'alive',
    calfGender: 'female',
    calfId: '4',
    assistedBy: 'Caretaker Team'
  }
];

// Mock Dry Periods
export const mockDryPeriods: DryPeriod[] = [
  {
    id: 'dp1',
    animalId: '3',
    dryOffDate: '2024-11-01',
    expectedCalvingDate: '2025-02-01',
    closeUpStartDate: '2025-01-15',
    durationDays: 60,
    calciumSupplementation: true,
    metabolicRiskScore: 3
  }
];

// Mock Calf Records
export const mockCalfRecords: CalfRecord[] = [
  {
    id: 'c1',
    animalId: '4',
    birthDate: '2024-12-15',
    birthWeight: 38,
    colostrumAmount: 4,
    colostrumQuality: 'excellent',
    notes: 'Strong and healthy calf'
  }
];

// Mock Income
export const mockIncome: Income[] = [
  {
    id: 'inc1',
    date: '2024-12-20',
    type: 'milk_sale',
    amount: 15000,
    description: 'December milk sales - Week 3'
  },
  {
    id: 'inc2',
    date: '2024-12-15',
    type: 'animal_sale',
    amount: 12000,
    description: 'Sold 2 heifers',
    relatedAnimalId: '10'
  }
];

// Mock Expenses
export const mockExpenses: Expense[] = [
  {
    id: 'exp1',
    date: '2024-12-20',
    type: 'feed',
    amount: 3500,
    description: 'Feed purchase',
    relatedFeedId: 'f1'
  },
  {
    id: 'exp2',
    date: '2024-12-18',
    type: 'veterinary',
    amount: 800,
    description: 'Veterinary services'
  },
  {
    id: 'exp3',
    date: '2024-12-22',
    type: 'medication',
    amount: 450,
    description: 'Medications and treatments'
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'upcoming_birth',
    priority: 'high',
    title: 'Upcoming Birth',
    message: 'Luna (TR-003) is expected to calve in 5 days',
    relatedAnimalId: '3',
    createdAt: '2024-12-25T08:00:00Z',
    read: false
  },
  {
    id: 'n2',
    type: 'feed_stock_low',
    priority: 'medium',
    title: 'Low Feed Stock',
    message: 'Hay stock is below threshold (2500kg remaining)',
    createdAt: '2024-12-25T09:30:00Z',
    read: false
  },
  {
    id: 'n3',
    type: 'milk_withdrawal_end',
    priority: 'urgent',
    title: 'Milk Withdrawal Period Ending',
    message: 'Daisy (TR-002) can return to milk tank tomorrow',
    relatedAnimalId: '2',
    createdAt: '2024-12-25T10:00:00Z',
    read: false
  },
  {
    id: 'n4',
    type: 'open_days_alert',
    priority: 'medium',
    title: 'High Open Days',
    message: 'Star (TR-005) has 85 open days - breeding recommended',
    relatedAnimalId: '5',
    createdAt: '2024-12-24T14:00:00Z',
    read: true
  }
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalAnimals: 102,
  milkingCows: 45,
  dryCows: 12,
  heifers: 18,
  calves: 22,
  avgDailyMilk: 1350,
  openCows: 8,
  avgOpenDays: 65,
  pregnantCows: 32,
  upcomingBirths: 5,
  activeTreatments: 3,
  lowFeedStocks: 1,
  todayNotifications: 3
};
