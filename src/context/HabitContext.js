import React, { createContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const HabitContext = createContext();

const STORAGE_KEY = 'HALAL_TRACKER_STATE';

const initialState = {
  habits: [
    { id: 1, title: 'Sholat 5 waktu', checked: false },
    { id: 2, title: 'Tilawah', checked: false },
    { id: 3, title: 'Sedekah', checked: false },
    { id: 4, title: 'Dzikir pagi/petang', checked: false },
    { id: 5, title: 'Puasa Syawal', checked: false },
    { id: 6, title: 'Mendengar kajian', checked: false },
  ],
  counter: 0,
};

function habitReducer(state, action) {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;

    case 'TOGGLE_HABIT':
      return {
        ...state,
        habits: state.habits.map((habit) =>
          habit.id === action.payload
            ? { ...habit, checked: !habit.checked }
            : habit
        ),
      };

    case 'ADD_COUNT':
      return {
        ...state,
        counter: state.counter + 1,
      };

    case 'SUBTRACT_COUNT':
      return {
        ...state,
        counter: state.counter > 0 ? state.counter - 1 : 0,
      };

    case 'RESET_COUNT':
      return {
        ...state,
        counter: 0,
      };

    case 'RESET_ALL':
      return {
        ...state,
        habits: state.habits.map((habit) => ({ ...habit, checked: false })),
        counter: 0,
      };

    default:
      return state;
  }
}

export function HabitProvider({ children }) {
  const [state, dispatch] = useReducer(habitReducer, initialState);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData(state);
  }, [state]);

  const loadData = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(saved) });
      }
    } catch (error) {
      console.log('Gagal load data:', error);
    }
  };

  const saveData = async (data) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.log('Gagal simpan data:', error);
    }
  };

  return (
    <HabitContext.Provider value={{ state, dispatch }}>
      {children}
    </HabitContext.Provider>
  );
}