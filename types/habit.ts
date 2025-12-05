export interface Habit {
  id: string;
  name: string;
  description?: string;
  frequency: 'daily' | 'weekly';
  streak: number;
  lastCompleted: string | null;
  createdAt: string;
}
