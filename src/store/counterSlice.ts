import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
  lastUpdated: string;
}

const initialState: CounterState = {
  value: 0,
  lastUpdated: new Date().toISOString(),
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.lastUpdated = new Date().toISOString();
    },
    decrement: (state) => {
      state.value -= 1;
      state.lastUpdated = new Date().toISOString();
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    reset: (state) => {
      state.value = 0;
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
