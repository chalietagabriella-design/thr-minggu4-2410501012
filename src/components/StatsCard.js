import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatsCard({ checkedCount, totalHabits, percentage, counter }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Statistik Hari Ini</Text>
      <Text style={styles.text}>Selesai: {checkedCount} / {totalHabits}</Text>
      <Text style={styles.text}>Persentase: {percentage}%</Text>
      <Text style={styles.text}>Counter useReducer: {counter}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ECFDF5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#065F46',
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    color: '#064E3B',
    marginBottom: 4,
  },
});