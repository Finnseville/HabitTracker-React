import { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import AddHabitInput from '../components/AddHabitInput';
import HabitItem from '../components/HabitItem';
import { Habit } from '../types/habit';

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  const addHabit = (name: string, description: string, frequency: 'daily' | 'weekly') => {
  const newHabit: Habit = {
    id: Date.now().toString() + Math.random().toString(36), // Simple unique ID
    name,
    description,
    frequency,
    streak: 0,
    lastCompleted: null,
    createdAt: new Date().toISOString(),
  };
  setHabits(prev => [...prev, newHabit]);
};

  // === Mark Done ===
  const markDone = (id: string) => {
    const today = new Date().toDateString();

    setHabits(prev =>
      prev.map(h => {
        if (h.id !== id) return h;

        // jika sudah dilakukan hari ini → tidak menambah streak
        if (h.lastCompleted === today) return h;

        return {
          ...h,
          streak: h.streak + 1,
          lastCompleted: today,
        };
      })
    );
  };

  // === Delete Habit ===
  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  // === Reset Streak jika tidak dilakukan hari ini ===
  useEffect(() => {
    const today = new Date().toDateString();

    setHabits(prev =>
      prev.map(h => {
        if (h.frequency === 'daily' && h.lastCompleted !== today) {
          return { ...h, streak: 0 };
        }
        return h;
      })
    );
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>

      <AddHabitInput onAdd={addHabit} />

      <ScrollView style={{ marginTop: 10 }}>
        {habits.map(h => (
          <HabitItem
            key={h.id}
            habit={h}
            onDone={markDone}
            onDelete={deleteHabit}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 60,
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#2c3e50',
  },
});
