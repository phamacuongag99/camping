import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChecklistItem, Expense, Trip } from '@/types/models';

const KEYS = {
  trips: '@camping_trips',
  checklist: '@camping_checklist',
  expenses: '@camping_expenses',
  selectedTrip: '@camping_selected_trip',
  onboardingDone: '@camping_onboarding_done',
  customChecklistCategories: '@camping_custom_checklist_categories',
  customExpenseCategories: '@camping_custom_expense_categories',
};

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function write<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function loadTrips(): Promise<Trip[]> {
  return read<Trip[]>(KEYS.trips, []);
}

export async function saveTrips(trips: Trip[]): Promise<void> {
  await write(KEYS.trips, trips);
}

export async function loadChecklist(): Promise<ChecklistItem[]> {
  return read<ChecklistItem[]>(KEYS.checklist, []);
}

export async function saveChecklist(items: ChecklistItem[]): Promise<void> {
  await write(KEYS.checklist, items);
}

export async function loadExpenses(): Promise<Expense[]> {
  return read<Expense[]>(KEYS.expenses, []);
}

export async function saveExpenses(expenses: Expense[]): Promise<void> {
  await write(KEYS.expenses, expenses);
}

export async function loadSelectedTripId(): Promise<string | null> {
  return read<string | null>(KEYS.selectedTrip, null);
}

export async function saveSelectedTripId(tripId: string | null): Promise<void> {
  await write(KEYS.selectedTrip, tripId);
}

export async function loadOnboardingCompleted(): Promise<boolean> {
  return read<boolean>(KEYS.onboardingDone, false);
}

export async function saveOnboardingCompleted(): Promise<void> {
  await write(KEYS.onboardingDone, true);
}

export async function loadCustomChecklistCategories(): Promise<string[]> {
  return read<string[]>(KEYS.customChecklistCategories, []);
}

export async function saveCustomChecklistCategories(categories: string[]): Promise<void> {
  await write(KEYS.customChecklistCategories, categories);
}

export async function loadCustomExpenseCategories(): Promise<string[]> {
  return read<string[]>(KEYS.customExpenseCategories, []);
}

export async function saveCustomExpenseCategories(categories: string[]): Promise<void> {
  await write(KEYS.customExpenseCategories, categories);
}
