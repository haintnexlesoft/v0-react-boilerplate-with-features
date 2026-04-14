import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser, LoginCredentials } from '@/lib/types'
import { mockUsers, getUserRoles, getUserPermissions } from '@/lib/data/mock-data'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateUser: (updates: Partial<AuthUser>) => void
  hasPermission: (permission: string) => boolean
  hasAnyPermission: (permissions: string[]) => boolean
  hasAllPermissions: (permissions: string[]) => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true })
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Mock authentication - find user by email
        const user = mockUsers.find(u => u.email === credentials.email)
        
        if (!user) {
          set({ isLoading: false })
          return { success: false, error: 'Invalid email or password' }
        }

        if (user.status !== 'active') {
          set({ isLoading: false })
          return { success: false, error: 'Account is not active' }
        }

        // Mock password check (in real app, this would be done server-side)
        if (credentials.password !== 'password123') {
          set({ isLoading: false })
          return { success: false, error: 'Invalid email or password' }
        }

        const roles = getUserRoles(user)
        const permissions = getUserPermissions(user)

        const authUser: AuthUser = {
          id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          roles,
          permissions,
        }

        set({ user: authUser, isAuthenticated: true, isLoading: false })
        return { success: true }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateUser: (updates: Partial<AuthUser>) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },

      hasPermission: (permission: string) => {
        const { user } = get()
        if (!user) return false
        // Admin has all permissions
        if (user.permissions.includes('*')) return true
        return user.permissions.includes(permission)
      },

      hasAnyPermission: (permissions: string[]) => {
        const { user } = get()
        if (!user) return false
        if (user.permissions.includes('*')) return true
        return permissions.some(p => user.permissions.includes(p))
      },

      hasAllPermissions: (permissions: string[]) => {
        const { user } = get()
        if (!user) return false
        if (user.permissions.includes('*')) return true
        return permissions.every(p => user.permissions.includes(p))
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)
