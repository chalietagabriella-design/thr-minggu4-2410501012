import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useHabits from '../hooks/useHabits';

export default function SummaryScreen() {
  const { habits, checkedCount, totalHabits, percentage, counter } = useHabits();

  const completedHabits = habits.filter((item) => item.checked);
  const incompleteHabits = habits.filter((item) => !item.checked);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Summary Screen</Text>
      <Text style={styles.subHeader}>
        Ini bukti state global dari Context API bisa dipakai di screen lain.
      </Text>

      <View style={styles.card}>
        <Text style={styles.title}>Ringkasan Hari Ini</Text>
        <Text style={styles.item}>Total kegiatan: {totalHabits}</Text>
        <Text style={styles.item}>Selesai: {checkedCount}</Text>
        <Text style={styles.item}>Belum selesai: {incompleteHabits.length}</Text>
        <Text style={styles.item}>Persentase selesai: {percentage}%</Text>
        <Text style={styles.item}>Counter useReducer: {counter}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Kegiatan Selesai</Text>
        {completedHabits.length === 0 ? (
          <Text style={styles.empty}>Belum ada kegiatan yang selesai.</Text>
        ) : (
          completedHabits.map((habit) => (
            <Text key={habit.id} style={styles.item}>• {habit.title}</Text>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Belum Selesai</Text>
        {incompleteHabits.map((habit) => (
          <Text key={habit.id} style={styles.item}>• {habit.title}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subHeader: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  item: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 6,
  },
  empty: {
    fontSize: 15,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
});