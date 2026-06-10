export interface Trip {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  notes: string;
}

export interface ChecklistItem {
  id: string;
  tripId: string;
  name: string;
  quantity: number;
  completed: boolean;
  category: string;
}

export interface Expense {
  id: string;
  tripId: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}
