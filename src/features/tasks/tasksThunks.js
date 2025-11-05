import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  // في الواقع، هذا سيكون اتصالاً بخادم API
  // هنا نستخدم بيانات تجريبية
    return [
    { id: 1, text: 'المهمة الأولى', completed: false },
    { id: 2, text: 'المهمة الثانية', completed: true }
];
});

export const addTaskAsync = createAsyncThunk('tasks/addTask', async (task) => {
  // هنا سيكون اتصال API لإضافة مهمة
    return task;
});

export const deleteTaskAsync = createAsyncThunk('tasks/deleteTask', async (id) => {
  // هنا سيكون اتصال API لحذف مهمة
    return id;
});
