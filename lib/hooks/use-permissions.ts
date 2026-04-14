'use client'

import { useAuthStore } from '@/lib/stores/auth-store'

export function usePermissions() {
  const { user, hasPermission, hasAnyPermission, hasAllPermissions } = useAuthStore()

  return {
    user,
    permissions: user?.permissions ?? [],
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isAdmin: user?.permissions.includes('*') ?? false,
  }
}

// Common permission checks
export function useCanManageUsers() {
  const { hasAnyPermission } = usePermissions()
  return hasAnyPermission(['users.view', 'users.create', 'users.edit', 'users.delete'])
}

export function useCanManageRoles() {
  const { hasAnyPermission } = usePermissions()
  return hasAnyPermission(['roles.view', 'roles.create', 'roles.edit', 'roles.delete'])
}

export function useCanManageSettings() {
  const { hasAnyPermission } = usePermissions()
  return hasAnyPermission(['settings.view', 'settings.edit'])
}
