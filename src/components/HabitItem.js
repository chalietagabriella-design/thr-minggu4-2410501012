import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HabitItem({ item, onToggle }) {
  return (
    <TouchableOpacity
      style={[styles.card, item.checked && styles.checkedCard]}
      onPress={() => onToggle(item.id)}
    >
      <View style={[styles.checkbox, item.checked && styles.checkboxActive]}>
        <Text style={styles.checkText}>{item.checked ? '✓' : ''}</Text>
      </View>

      <Text style={[styles.title, item.checked && styles.checkedText]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  checkedCard: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: '#FFFFFF',
  },
  checkboxActive: {
    backgroundColor: '#16A34A',
  },
  checkText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
  },
  checkedText: {
    textDecorationLine: 'line-through',
    color: '#166534',
    fontWeight: '600',
  },
});