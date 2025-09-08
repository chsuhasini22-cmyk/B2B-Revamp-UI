import { configureStore } from '@reduxjs/toolkit';
import authReducer, { setAuth, AuthState } from './authSlice';
import orgsReducer from './orgsSlice';

// Define the root state type
import { Org, ColumnConfig } from './orgsSlice';
export interface RootState {
  auth: AuthState;
  orgs: {
    orgs: Org[];
    visibleColumns: string[];
    columns: ColumnConfig[];
    sortOrder: "asc" | "desc";
    filters: Record<string, string>;
  };
}

// Hydrate orgs state from localStorage if available
let orgsPreloadedState = undefined;
if (typeof window !== 'undefined') {
  const orgsData = localStorage.getItem('orgs');
  if (orgsData) {
    try {
      orgsPreloadedState = { orgs: JSON.parse(orgsData) };
    } catch (e) {
      // ignore parse errors
    }
  }
}

const store = configureStore({
  reducer: {
    auth: authReducer,
    orgs: orgsReducer,
  },
  preloadedState: orgsPreloadedState,
});

// Export types for use throughout the app
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

// Rehydrate token and user from localStorage on app load
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  
  if (token && user) {
    try {
      const parsedUser = JSON.parse(user);
      
      store.dispatch(setAuth({ 
        token, 
        user: parsedUser
      }));
    } catch (error) {
      // Clear invalid data silently in production
      if (process.env.NODE_ENV === 'development') {
        console.error('Error parsing stored auth data:', error);
      }
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Subscribe to orgs state changes and persist to localStorage
  store.subscribe(() => {
    const orgsState = store.getState().orgs;
    localStorage.setItem('orgs', JSON.stringify(orgsState));
  });
}

export default store;
