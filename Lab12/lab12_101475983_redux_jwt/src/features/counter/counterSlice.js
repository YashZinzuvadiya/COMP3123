import { createSlice } from '@reduxjs/toolkit';

// createSlice builds the REDUCER and its ACTION creators together
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, lastAction: 'none' },
  reducers: {
    increment(state) {
      state.value += 1;
      state.lastAction = 'counter/increment';
    },
    decrement(state) {
      state.value -= 1;
      state.lastAction = 'counter/decrement';
    },
    incrementBy(state, action) {
      state.value += action.payload;
      state.lastAction = `counter/incrementBy(${action.payload})`;
    },
    reset(state) {
      state.value = 0;
      state.lastAction = 'counter/reset';
    },
  },
});

export const { increment, decrement, incrementBy, reset } = counterSlice.actions;
export default counterSlice.reducer;
