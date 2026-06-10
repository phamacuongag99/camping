import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ChecklistItem, Expense, Trip } from '@/types/models';
import * as storage from '@/services/storage';
import { generateId } from '@/utils/id';
import {
  DEFAULT_CHECKLIST_CATEGORIES,
  DEFAULT_EXPENSE_CATEGORIES,
  mergeCategories,
} from '@/constants/categories';

interface DataContextValue {
  loading: boolean;
  trips: Trip[];
  checklist: ChecklistItem[];
  expenses: Expense[];
  selectedTripId: string | null;
  setSelectedTripId: (id: string | null) => void;
  addTrip: (trip: Omit<Trip, 'id'>) => Promise<void>;
  updateTrip: (trip: Trip) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
  addChecklistItem: (item: Omit<ChecklistItem, 'id'>) => Promise<void>;
  updateChecklistItem: (item: ChecklistItem) => Promise<void>;
  deleteChecklistItem: (id: string) => Promise<void>;
  toggleChecklistItem: (id: string) => Promise<void>;
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  updateExpense: (expense: Expense) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  totalTrips: number;
  upcomingTrips: Trip[];
  totalExpenses: number;
  checklistProgress: number;
  tripExpenses: (tripId: string) => number;
  tripChecklistProgress: (tripId: string) => number;
  checklistCategories: string[];
  expenseCategories: string[];
  customChecklistCategories: string[];
  customExpenseCategories: string[];
  addChecklistCategory: (name: string) => Promise<boolean>;
  addExpenseCategory: (name: string) => Promise<boolean>;
  deleteChecklistCategory: (name: string) => Promise<void>;
  deleteExpenseCategory: (name: string) => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedTripId, setSelectedTripIdState] = useState<string | null>(null);
  const [customChecklistCategories, setCustomChecklistCategories] = useState<string[]>([]);
  const [customExpenseCategories, setCustomExpenseCategories] = useState<string[]>([]);

  useEffect(() => {
    async function init() {
      const [
        loadedTrips,
        loadedChecklist,
        loadedExpenses,
        loadedSelected,
        loadedCustomChecklist,
        loadedCustomExpense,
      ] = await Promise.all([
        storage.loadTrips(),
        storage.loadChecklist(),
        storage.loadExpenses(),
        storage.loadSelectedTripId(),
        storage.loadCustomChecklistCategories(),
        storage.loadCustomExpenseCategories(),
      ]);
      setTrips(loadedTrips);
      setChecklist(loadedChecklist);
      setExpenses(loadedExpenses);
      setCustomChecklistCategories(loadedCustomChecklist);
      setCustomExpenseCategories(loadedCustomExpense);
      setSelectedTripIdState(
        loadedSelected && loadedTrips.some((t) => t.id === loadedSelected)
          ? loadedSelected
          : loadedTrips[0]?.id ?? null
      );
      setLoading(false);
    }
    init();
  }, []);

  const setSelectedTripId = useCallback(async (id: string | null) => {
    setSelectedTripIdState(id);
    await storage.saveSelectedTripId(id);
  }, []);

  const addTrip = useCallback(async (trip: Omit<Trip, 'id'>) => {
    const newTrip: Trip = { ...trip, id: generateId() };
    const updated = [...trips, newTrip];
    setTrips(updated);
    await storage.saveTrips(updated);
    if (!selectedTripId) {
      await setSelectedTripId(newTrip.id);
    }
  }, [trips, selectedTripId, setSelectedTripId]);

  const updateTrip = useCallback(async (trip: Trip) => {
    const updated = trips.map((t) => (t.id === trip.id ? trip : t));
    setTrips(updated);
    await storage.saveTrips(updated);
  }, [trips]);

  const deleteTrip = useCallback(async (id: string) => {
    const updatedTrips = trips.filter((t) => t.id !== id);
    const updatedChecklist = checklist.filter((c) => c.tripId !== id);
    const updatedExpenses = expenses.filter((e) => e.tripId !== id);
    setTrips(updatedTrips);
    setChecklist(updatedChecklist);
    setExpenses(updatedExpenses);
    await Promise.all([
      storage.saveTrips(updatedTrips),
      storage.saveChecklist(updatedChecklist),
      storage.saveExpenses(updatedExpenses),
    ]);
    if (selectedTripId === id) {
      await setSelectedTripId(updatedTrips[0]?.id ?? null);
    }
  }, [trips, checklist, expenses, selectedTripId, setSelectedTripId]);

  const addChecklistItem = useCallback(async (item: Omit<ChecklistItem, 'id'>) => {
    const newItem: ChecklistItem = { ...item, id: generateId() };
    const updated = [...checklist, newItem];
    setChecklist(updated);
    await storage.saveChecklist(updated);
  }, [checklist]);

  const updateChecklistItem = useCallback(async (item: ChecklistItem) => {
    const updated = checklist.map((c) => (c.id === item.id ? item : c));
    setChecklist(updated);
    await storage.saveChecklist(updated);
  }, [checklist]);

  const deleteChecklistItem = useCallback(async (id: string) => {
    const updated = checklist.filter((c) => c.id !== id);
    setChecklist(updated);
    await storage.saveChecklist(updated);
  }, [checklist]);

  const toggleChecklistItem = useCallback(async (id: string) => {
    const updated = checklist.map((c) =>
      c.id === id ? { ...c, completed: !c.completed } : c
    );
    setChecklist(updated);
    await storage.saveChecklist(updated);
  }, [checklist]);

  const addExpense = useCallback(async (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = { ...expense, id: generateId() };
    const updated = [...expenses, newExpense];
    setExpenses(updated);
    await storage.saveExpenses(updated);
  }, [expenses]);

  const updateExpense = useCallback(async (expense: Expense) => {
    const updated = expenses.map((e) => (e.id === expense.id ? expense : e));
    setExpenses(updated);
    await storage.saveExpenses(updated);
  }, [expenses]);

  const deleteExpense = useCallback(async (id: string) => {
    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
    await storage.saveExpenses(updated);
  }, [expenses]);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const upcomingTrips = useMemo(() => {
    return trips
      .filter((t) => new Date(t.endDate) >= today)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [trips, today]);

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const checklistProgress = useMemo(() => {
    if (checklist.length === 0) return 0;
    const completed = checklist.filter((c) => c.completed).length;
    return Math.round((completed / checklist.length) * 100);
  }, [checklist]);

  const tripExpenses = useCallback((tripId: string) => {
    return expenses
      .filter((e) => e.tripId === tripId)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const tripChecklistProgress = useCallback((tripId: string) => {
    const items = checklist.filter((c) => c.tripId === tripId);
    if (items.length === 0) return 0;
    const completed = items.filter((c) => c.completed).length;
    return Math.round((completed / items.length) * 100);
  }, [checklist]);

  const checklistCategories = useMemo(() => {
    const used = checklist.map((c) => c.category);
    return mergeCategories(DEFAULT_CHECKLIST_CATEGORIES, customChecklistCategories, used);
  }, [checklist, customChecklistCategories]);

  const expenseCategories = useMemo(() => {
    const used = expenses.map((e) => e.category);
    return mergeCategories(DEFAULT_EXPENSE_CATEGORIES, customExpenseCategories, used);
  }, [expenses, customExpenseCategories]);

  const addChecklistCategory = useCallback(async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    const all = mergeCategories(DEFAULT_CHECKLIST_CATEGORIES, customChecklistCategories);
    if (all.some((c) => c.toLowerCase() === trimmed.toLowerCase())) return false;
    const updated = [...customChecklistCategories, trimmed];
    setCustomChecklistCategories(updated);
    await storage.saveCustomChecklistCategories(updated);
    return true;
  }, [customChecklistCategories]);

  const addExpenseCategory = useCallback(async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    const all = mergeCategories(DEFAULT_EXPENSE_CATEGORIES, customExpenseCategories);
    if (all.some((c) => c.toLowerCase() === trimmed.toLowerCase())) return false;
    const updated = [...customExpenseCategories, trimmed];
    setCustomExpenseCategories(updated);
    await storage.saveCustomExpenseCategories(updated);
    return true;
  }, [customExpenseCategories]);

  const deleteChecklistCategory = useCallback(async (name: string) => {
    const updated = customChecklistCategories.filter((c) => c !== name);
    setCustomChecklistCategories(updated);
    await storage.saveCustomChecklistCategories(updated);
  }, [customChecklistCategories]);

  const deleteExpenseCategory = useCallback(async (name: string) => {
    const updated = customExpenseCategories.filter((c) => c !== name);
    setCustomExpenseCategories(updated);
    await storage.saveCustomExpenseCategories(updated);
  }, [customExpenseCategories]);

  const value: DataContextValue = {
    loading,
    trips,
    checklist,
    expenses,
    selectedTripId,
    setSelectedTripId,
    addTrip,
    updateTrip,
    deleteTrip,
    addChecklistItem,
    updateChecklistItem,
    deleteChecklistItem,
    toggleChecklistItem,
    addExpense,
    updateExpense,
    deleteExpense,
    totalTrips: trips.length,
    upcomingTrips,
    totalExpenses,
    checklistProgress,
    tripExpenses,
    tripChecklistProgress,
    checklistCategories,
    expenseCategories,
    customChecklistCategories,
    customExpenseCategories,
    addChecklistCategory,
    addExpenseCategory,
    deleteChecklistCategory,
    deleteExpenseCategory,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData phải được dùng trong DataProvider');
  return ctx;
}
