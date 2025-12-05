import { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface AddHabitInputProps {
  onAdd: (name: string, description: string, frequency: 'daily' | 'weekly') => void;
}

export default function AddHabitInput({ onAdd }: AddHabitInputProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('daily');

  const handleAdd = () => {
    if (!name.trim()) return;

    onAdd(name.trim(), description.trim(), frequency);
    setName('');
    setDescription('');
    setFrequency('daily');
  };

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Nama kebiasaan..."
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Deskripsi (opsional)"
        value={description}
        onChangeText={setDescription}
      />

      <View style={styles.frequencyRow}>
        <TouchableOpacity
          style={[styles.freqButton, frequency === 'daily' && styles.freqActive]}
          onPress={() => setFrequency('daily')}
        >
          <Text style={styles.freqText}>Daily</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.freqButton, frequency === 'weekly' && styles.freqActive]}
          onPress={() => setFrequency('weekly')}
        >
          <Text style={styles.freqText}>Weekly</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Feather name="plus" size={24} color="#fff" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  frequencyRow: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 10,
  },
  freqButton: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#e3e8ef',
    alignItems: 'center',
  },
  freqActive: {
    backgroundColor: '#6eb5c0',
  },
  freqText: { color: '#2c3e50', fontWeight: '600' },
  addButton: {
    backgroundColor: '#6eb5c0',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
});
