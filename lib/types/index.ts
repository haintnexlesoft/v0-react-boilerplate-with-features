// User Types
export type UserStatus = 'active' | 'inactive' | 'banned'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  status: UserStatus
  roleIds: string[]
  createdAt: string
  updatedAt: string
}

export interface CreateUserInput {
  name: string
  email: string
  password: string
  phone?: string
  avatar?: string
  status: UserStatus
  roleIds: string[]
}

export interface UpdateUserInput {
  name?: string
  email?: string
  password?: string
  phone?: string
  avatar?: string
  status?: UserStatus
  roleIds?: string[]
}

// Role Types
export interface Role {
  id: string
  name: string
  description?: string
  permissionCodes: string[]
  createdAt: string
  updatedAt: string
}

export interface CreateRoleInput {
  name: string
  description?: string
  permissionCodes: string[]
}

export interface UpdateRoleInput {
  name?: string
  description?: string
  permissionCodes?: string[]
}

// Permission Types
export type PermissionModule = 'users' | 'roles' | 'permissions' | 'settings' | 'profile'

export interface Permission {
  code: string
  name: string
  module: PermissionModule
  description?: string
}

// Auth Types
export interface AuthUser {
  id: string
  name: string
  email: string
  avatar?: string
  roles: Role[]
  permissions: string[]
}

export interface LoginCredentials {
  email: string
  password: string
}

// Settings Types
export interface Settings {
  language: 'vi' | 'en'
  theme: 'light' | 'dark' | 'system'
  timezone: string
  dateFormat: string
  emailNotifications: boolean
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface PaginationParams {
  page?: number
  pageSize?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}
