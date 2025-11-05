import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    const response = await fetch('/api/tasks');
    return await response.json();
});

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: {
    items: [],
    status: 'idle',
    error: null,
    },
    reducers: {
    addTask: (state, action) => {
        state.items.push(action.payload);
    },
    toggleTask: (state, action) => {
    const task = state.items.find(task => task.id === action.payload);
    if (task) {
        task.completed = !task.completed;
    }
    },
    deleteTask: (state, action) => {
    state.items = state.items.filter(task => task.id !== action.payload);
    },
},
extraReducers(builder) {
    builder
    .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
    })
    .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
    })
    .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
        });
    },
});

export const { addTask, toggleTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;
