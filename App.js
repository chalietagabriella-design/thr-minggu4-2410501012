import React, { useState } from 'react';
import { SafeAreaView, StatusBar, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { HabitProvider } from './src/context/HabitContext';
import HomeScreen from './src/screens/HomeScreen';
import SummaryScreen from './src/screens/SummaryScreen';

function MainApp() {
  const [screen, setScreen] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      <View style={styles.topNav}>
        <TouchableOpacity
          style={[styles.navButton, screen === 'home' && styles.activeButton]}
          onPress={() => setScreen('home')}
        >
          <Text style={[styles.navText, screen === 'home' && styles.activeText]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, screen === 'summary' && styles.activeButton]}
          onPress={() => setScreen('summary')}
        >
          <Text style={[styles.navText, screen === 'summary' && styles.activeText]}>
            Summary
          </Text>
        </TouchableOpacity>
      </View>

      {screen === 'home' ? <HomeScreen /> : <SummaryScreen />}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <HabitProvider>
      <MainApp />
    </HabitProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  navButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: '#E9ECEF',
  },
  activeButton: {
    backgroundColor: '#16A34A',
  },
  navText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  activeText: {
    color: '#FFFFFF',
  },
});