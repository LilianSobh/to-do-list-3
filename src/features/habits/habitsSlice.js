import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
const response = await fetch('/api/habits');
return await response.json();
});

const habitsSlice = createSlice({
    name: 'habits',
    initialState: {
    items: [],
    status: 'idle',
    error: null,
},
    reducers: {
        addHabit: (state, action) => {
        state.items.push({
        ...action.payload,
        trackedDays: []
    });
    },
    trackHabit: (state, action) => {
        const { id, date } = action.payload;
        const habit = state.items.find(habit => habit.id === id);
        if (habit) {
            const now = new Date();
            const timeString = now.toLocaleTimeString();
            const fullDate = `${date}T${timeString}`;
            
            if (!habit.trackedDays.some(d => d.startsWith(date))) {
                habit.trackedDays.push(fullDate);
            }
        }
        },    
    deleteHabit: (state, action) => {
    state.items = state.items.filter(habit => habit.id !== action.payload);
    },
},
extraReducers(builder) {
    builder
    .addCase(fetchHabits.pending, (state) => {
        state.status = 'loading';
    })
    .addCase(fetchHabits.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
    })
    .addCase(fetchHabits.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
        });
    },
});

export const { addHabit, trackHabit, deleteHabit } = habitsSlice.actions;
export default habitsSlice.reducer;
