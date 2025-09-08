/**
 * Permission utility functions for role-based access control
 */

// Define permission constants
export const PERMISSIONS = {
  // User management
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
  
  // Client management
  CLIENT_CREATE: 'client:create',
  CLIENT_READ: 'client:read',
  CLIENT_UPDATE: 'client:update',
  CLIENT_DELETE: 'client:delete',
  
  // Reports and analytics
  REPORTS_VIEW: 'reports:view',
  REPORTS_EXPORT: 'reports:export',
  ANALYTICS_VIEW: 'analytics:view',
  
  // System administration
  SYSTEM_ADMIN: 'system:admin',
  SETTINGS_MANAGE: 'settings:manage',
} as const;

// Define roles
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  AGENT: 'agent',
  VIEWER: 'viewer',
} as const;

// Role-permission mappings
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  [ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),
  [ROLES.ADMIN]: [
    PERMISSIONS.USER_CREATE,
    PERMISSIONS.USER_READ,
    PERMISSIONS.USER_UPDATE,
    PERMISSIONS.CLIENT_CREATE,
    PERMISSIONS.CLIENT_READ,
    PERMISSIONS.CLIENT_UPDATE,
    PERMISSIONS.CLIENT_DELETE,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.REPORTS_EXPORT,
    PERMISSIONS.ANALYTICS_VIEW,
    PERMISSIONS.SETTINGS_MANAGE,
  ],
  [ROLES.MANAGER]: [
    PERMISSIONS.USER_READ,
    PERMISSIONS.CLIENT_CREATE,
    PERMISSIONS.CLIENT_READ,
    PERMISSIONS.CLIENT_UPDATE,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.ANALYTICS_VIEW,
  ],
  [ROLES.AGENT]: [
    PERMISSIONS.CLIENT_READ,
    PERMISSIONS.CLIENT_UPDATE,
    PERMISSIONS.REPORTS_VIEW,
  ],
  [ROLES.VIEWER]: [
    PERMISSIONS.CLIENT_READ,
    PERMISSIONS.REPORTS_VIEW,
  ],
};

/**
 * Check if user has a specific permission
 */
export function hasPermission(userPermissions: string[], permission: string): boolean {
  return userPermissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(userPermissions: string[], permissions: string[]): boolean {
  return permissions.some(permission => userPermissions.includes(permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(userPermissions: string[], permissions: string[]): boolean {
  return permissions.every(permission => userPermissions.includes(permission));
}

/**
 * Check if user has a specific role
 */
export function hasRole(userRoles: string[], role: string): boolean {
  return userRoles.includes(role);
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(userRoles: string[], roles: string[]): boolean {
  return roles.some(role => userRoles.includes(role));
}

/**
 * Get combined permissions from roles and direct permissions
 */
export function getCombinedPermissions(roles: string[], directPermissions: string[]): string[] {
  const rolePermissions = roles.flatMap(role => ROLE_PERMISSIONS[role] || []);
  const allPermissions = [...new Set([...rolePermissions, ...directPermissions])];
  return allPermissions;
}

/**
 * Check if user is administrator (super admin or admin)
 */
export function isAdmin(userRoles: string[]): boolean {
  return hasAnyRole(userRoles, [ROLES.SUPER_ADMIN, ROLES.ADMIN]);
}

/**
 * Check if user can perform action on resource
 */
export function canPerformAction(
  userPermissions: string[],
  action: string,
  resource?: string
): boolean {
  const permission = resource ? `${resource}:${action}` : action;
  return hasPermission(userPermissions, permission);
}
