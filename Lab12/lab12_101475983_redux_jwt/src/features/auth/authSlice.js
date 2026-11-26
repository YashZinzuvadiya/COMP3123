import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

// Async actions (thunks) for the two API calls
export const login = createAsyncThunk('auth/login', async (credentials) => {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return readJson(response);
});

export const fetchProfile = createAsyncThunk('auth/fetchProfile', async (_, { getState }) => {
  const response = await fetch('/api/profile', {
    headers: { Authorization: `Bearer ${getState().auth.token}` },
  });
  return readJson(response);
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: sessionStorage.getItem('token'),
    profile: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.profile = null;
      state.error = null;
    },
    // Changes the signature so the server rejects the token (demo only)
    tamperToken(state) {
      const [header, payload, signature] = state.token.split('.');
      const first = signature[0] === 'A' ? 'B' : 'A';
      state.token = `${header}.${payload}.${first}${signature.slice(1)}`;
      state.profile = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'idle';
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.error.message;
      })
      .addCase(fetchProfile.pending, (state) => {
        state.profile = null;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { logout, tamperToken } = authSlice.actions;
export default authSlice.reducer;
