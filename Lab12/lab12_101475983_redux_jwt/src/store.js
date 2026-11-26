import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice.js';
import counterReducer from './features/counter/counterSlice.js';

// STORE: holds the whole application STATE
export const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer,
  },
});

// SUBSCRIBE: runs after every dispatched action.
// Here it keeps the token in sessionStorage so a page refresh stays logged in.
store.subscribe(() => {
  const { token } = store.getState().auth;
  if (token) sessionStorage.setItem('token', token);
  else sessionStorage.removeItem('token');
});
