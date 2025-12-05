import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Habit } from '../types/habit';
import { Feather } from '@expo/vector-icons';

interface HabitItemProps {
  habit: Habit;
  onDone: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function HabitItem({ habit, onDone, onDelete }: HabitItemProps) {
  const today = new Date().toDateString();
  const doneToday = habit.lastCompleted === today;

  return (
    <View style={styles.container}>
      
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{habit.name}</Text>
        {habit.description ? (
          <Text style={styles.description}>{habit.description}</Text>
        ) : null}

        <Text style={styles.streak}>🔥 {habit.streak} day streak</Text>
      </View>

      <TouchableOpacity
        style={[styles.doneButton, doneToday && styles.doneButtonActive]}
        onPress={() => onDone(habit.id)}
      >
        <Feather name="check" color="#fff" size={18} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(habit.id)}
      >
        <Feather name="trash-2" size={20} color="#ff6b6b" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: '600', color: '#2c3e50' },
  description: { fontSize: 14, color: '#7f8c8d' },
  streak: { fontSize: 14, marginTop: 4, color: '#6eb5c0', fontWeight: '600' },
  doneButton: {
    padding: 10,
    backgroundColor: '#bdc3c7',
    borderRadius: 10,
    marginLeft: 10,
  },
  doneButtonActive: { backgroundColor: '#6eb5c0' },
  deleteButton: { padding: 6, marginLeft: 6 },
});
