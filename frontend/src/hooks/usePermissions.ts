"use client";

import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import { 
  hasPermission, 
  hasAnyPermission, 
  hasAllPermissions, 
  hasRole, 
  hasAnyRole, 
  getCombinedPermissions 
} from '../utils/permissionUtils';

/**
 * Permission hooks for authentication and authorization
 * These hooks are part of the permission framework and available for use
 */

/**
 * Hook to get current user's permissions and roles
 */
export function useAuth() {
  const { user, token } = useAppSelector((state) => state.auth);
  
  const roles = useMemo(() => user?.roles || [], [user?.roles]);
  const permissions = useMemo(() => user?.permissions || [], [user?.permissions]);
  
  const combinedPermissions = useMemo(() => {
    return getCombinedPermissions(roles, permissions);
  }, [roles, permissions]);

  return {
    user,
    roles,
    permissions: combinedPermissions,
    token,
    isAuthenticated: !!token && !!user,
  };
}

/**
 * Hook to check if user has a specific permission
 */
export function usePermission(permission: string): boolean {
  const { permissions } = useAuth();
  return useMemo(() => hasPermission(permissions, permission), [permissions, permission]);
}

/**
 * Hook to check if user has any of the specified permissions
 */
export function useAnyPermission(permissionList: string[]): boolean {
  const { permissions } = useAuth();
  return useMemo(() => hasAnyPermission(permissions, permissionList), [permissions, permissionList]);
}

/**
 * Hook to check if user has all of the specified permissions
 */
export function useAllPermissions(permissionList: string[]): boolean {
  const { permissions } = useAuth();
  return useMemo(() => hasAllPermissions(permissions, permissionList), [permissions, permissionList]);
}

/**
 * Hook to check if user has a specific role
 */
export function useRole(role: string): boolean {
  const { roles } = useAuth();
  return useMemo(() => hasRole(roles, role), [roles, role]);
}

/**
 * Hook to check if user has any of the specified roles
 */
export function useAnyRole(roleList: string[]): boolean {
  const { roles } = useAuth();
  return useMemo(() => hasAnyRole(roles, roleList), [roles, roleList]);
}

/**
 * Hook to get permission checker functions
 */
export function usePermissionChecker() {
  const { permissions, roles } = useAuth();

  return useMemo(() => ({
    hasPermission: (permission: string) => hasPermission(permissions, permission),
    hasAnyPermission: (permissionList: string[]) => hasAnyPermission(permissions, permissionList),
    hasAllPermissions: (permissionList: string[]) => hasAllPermissions(permissions, permissionList),
    hasRole: (role: string) => hasRole(roles, role),
    hasAnyRole: (roleList: string[]) => hasAnyRole(roles, roleList),
  }), [permissions, roles]);
}
