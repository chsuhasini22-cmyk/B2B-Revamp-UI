import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define types for our auth state
export interface User {
  id: string | number;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
  [key: string]: string | number | string[] | unknown; // Allow additional user properties with specific types
}

export interface AuthState {
  token: string | null;
  user: User | null;
  error: string | null;
}

export interface SetAuthPayload {
  token: string;
  user: User;
}

const initialState: AuthState = {
  token: null,
  user: null,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<SetAuthPayload>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      }
    },
    setAuthError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.token = null;
      state.user = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Clean up old separate fields if they exist
        localStorage.removeItem('roles');
        localStorage.removeItem('permissions');
      }
    },
  },
});

export const { setAuth, setAuthError, logout } = authSlice.actions;
export default authSlice.reducer;
