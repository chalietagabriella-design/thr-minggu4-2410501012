import { useContext } from 'react';
import { HabitContext } from '../context/HabitContext';

export default function useHabits() {
  const { state, dispatch } = useContext(HabitContext);

  const toggleHabit = (id) => {
    dispatch({ type: 'TOGGLE_HABIT', payload: id });
  };

  const addCount = () => {
    dispatch({ type: 'ADD_COUNT' });
  };

  const subtractCount = () => {
    dispatch({ type: 'SUBTRACT_COUNT' });
  };

  const resetCount = () => {
    dispatch({ type: 'RESET_COUNT' });
  };

  const resetAll = () => {
    dispatch({ type: 'RESET_ALL' });
  };

  const checkedCount = state.habits.filter((item) => item.checked).length;
  const totalHabits = state.habits.length;
  const percentage =
    totalHabits === 0 ? 0 : Math.round((checkedCount / totalHabits) * 100);

  return {
    habits: state.habits,
    counter: state.counter,
    checkedCount,
    totalHabits,
    percentage,
    toggleHabit,
    addCount,
    subtractCount,
    resetCount,
    resetAll,
  };
}