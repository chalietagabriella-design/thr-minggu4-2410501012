import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import HabitItem from '../components/HabitItem';
import StatsCard from '../components/StatsCard';
import useHabits from '../hooks/useHabits';

export default function HomeScreen() {
  const {
    habits,
    counter,
    checkedCount,
    totalHabits,
    percentage,
    toggleHabit,
    addCount,
    subtractCount,
    resetCount,
    resetAll,
  } = useHabits();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Halal Tracker App</Text>
      <Text style={styles.subHeader}>Pantau kebiasaan ibadah selama bulan Syawal</Text>

      <StatsCard
        checkedCount={checkedCount}
        totalHabits={totalHabits}
        percentage={percentage}
        counter={counter}
      />

      <Text style={styles.sectionTitle}>Daftar Kegiatan Harian</Text>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <HabitItem item={item} onToggle={toggleHabit} />
        )}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.counterBox}>
        <Text style={styles.counterTitle}>Counter useReducer</Text>
        <Text style={styles.counterValue}>{counter}</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.smallButton} onPress={addCount}>
            <Text style={styles.buttonText}>Tambah</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallButton} onPress={subtractCount}>
            <Text style={styles.buttonText}>Kurang</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallButton} onPress={resetCount}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.resetAllButton} onPress={resetAll}>
        <Text style={styles.resetAllText}>Reset Semua Data</Text>
      </TouchableOpacity>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1F2937',
  },
  counterBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  counterTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  counterValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#16A34A',
    marginVertical: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  smallButton: {
    flex: 1,
    backgroundColor: '#16A34A',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  resetAllButton: {
    marginTop: 14,
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  resetAllText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});