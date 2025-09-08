"use client";

import { useEffect } from 'react';
import { setAuth } from '../../store/authSlice';
import { useAppDispatch } from '../../store/hooks';
import React from 'react';

interface AuthInitializerProps {
  children: React.ReactNode;
}

/**
 * Component that initializes authentication state from localStorage
 */
export function AuthInitializer({ children }: AuthInitializerProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');

      if (token && user) {
        try {
          const parsedUser = JSON.parse(user);
          
          dispatch(setAuth({
            token,
            user: parsedUser,
          }));
        } catch (error) {
          // Clear invalid data silently in production
          if (process.env.NODE_ENV === 'development') {
            console.error('Error parsing stored auth data:', error);
          }
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          // Clean up old separate fields if they exist
          localStorage.removeItem('roles');
          localStorage.removeItem('permissions');
        }
      }
    }
  }, [dispatch]);

  return <>{children}</>;
}
