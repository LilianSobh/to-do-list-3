import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
  // بيانات تجريبية للعادات
    return [
    { id: 1, name: 'شرب الماء', trackedDays: [] },
    { id: 2, name: 'ممارسة الرياضة', trackedDays: [] }
];
});

export const addHabitAsync = createAsyncThunk('habits/addHabit', async (habit) => {
    return habit;
});

export const trackHabitAsync = createAsyncThunk('habits/trackHabit', async ({id, date}) => {
    return {id, date};
});
