import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './features/tasks/tasksSlice';
import habitsReducer from './features/habits/habitsSlice';

// دالة مساعدة لقراءة بيانات من localStorage
const loadState = (key) => {
  try {
    const serializedState = localStorage.getItem(key);
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
};

// تحميل الحالة المبدئية
const preloadedState = {
  tasks: { items: loadState('tasks') || [], status: 'idle', error: null },
  habits: { items: loadState('habits') || [], status: 'idle', error: null },
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    habits: habitsReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// مراقبة تغييرات الستور وتحديث localStorage
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('tasks', JSON.stringify(state.tasks.items));
  localStorage.setItem('habits', JSON.stringify(state.habits.items));
});
