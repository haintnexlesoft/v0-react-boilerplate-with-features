import type { User, Role, Permission, Settings } from '@/lib/types'

export const mockPermissions: Permission[] = [
  // Users module
  { code: 'users.view', name: 'View Users', module: 'users', description: 'View user list and details' },
  { code: 'users.create', name: 'Create Users', module: 'users', description: 'Create new users' },
  { code: 'users.edit', name: 'Edit Users', module: 'users', description: 'Edit user information' },
  { code: 'users.delete', name: 'Delete Users', module: 'users', description: 'Delete users' },
  { code: 'users.status', name: 'Change User Status', module: 'users', description: 'Change user active/inactive/banned status' },
  
  // Roles module
  { code: 'roles.view', name: 'View Roles', module: 'roles', description: 'View role list and details' },
  { code: 'roles.create', name: 'Create Roles', module: 'roles', description: 'Create new roles' },
  { code: 'roles.edit', name: 'Edit Roles', module: 'roles', description: 'Edit role information and permissions' },
  { code: 'roles.delete', name: 'Delete Roles', module: 'roles', description: 'Delete roles' },
  
  // Permissions module
  { code: 'permissions.view', name: 'View Permissions', module: 'permissions', description: 'View permission list' },
  
  // Settings module
  { code: 'settings.view', name: 'View Settings', module: 'settings', description: 'View system settings' },
  { code: 'settings.edit', name: 'Edit Settings', module: 'settings', description: 'Edit system settings' },
  
  // Profile module
  { code: 'profile.view', name: 'View Profile', module: 'profile', description: 'View own profile' },
  { code: 'profile.edit', name: 'Edit Profile', module: 'profile', description: 'Edit own profile' },
]

export const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Administrator',
    description: 'Full system access with all permissions',
    permissionCodes: mockPermissions.map(p => p.code),
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Manager',
    description: 'Can manage users and view roles',
    permissionCodes: ['users.view', 'users.create', 'users.edit', 'users.status', 'roles.view', 'profile.view', 'profile.edit'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'User',
    description: 'Basic user with profile access only',
    permissionCodes: ['profile.view', 'profile.edit'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    name: 'Viewer',
    description: 'Read-only access to user list',
    permissionCodes: ['users.view', 'roles.view', 'profile.view'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
]

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Nguyen Van Admin',
    email: 'admin@example.com',
    phone: '0901234567',
    avatar: '/avatars/admin.jpg',
    status: 'active',
    roleIds: ['1'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    name: 'Tran Thi Manager',
    email: 'manager@example.com',
    phone: '0902345678',
    status: 'active',
    roleIds: ['2'],
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z',
  },
  {
    id: '3',
    name: 'Le Van User',
    email: 'user@example.com',
    phone: '0903456789',
    status: 'active',
    roleIds: ['3'],
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: '4',
    name: 'Pham Thi Inactive',
    email: 'inactive@example.com',
    status: 'inactive',
    roleIds: ['3'],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-03-01T09:00:00Z',
  },
  {
    id: '5',
    name: 'Hoang Van Banned',
    email: 'banned@example.com',
    status: 'banned',
    roleIds: ['3'],
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-03-10T16:45:00Z',
  },
  {
    id: '6',
    name: 'Nguyen Thi Viewer',
    email: 'viewer@example.com',
    phone: '0904567890',
    status: 'active',
    roleIds: ['4'],
    createdAt: '2024-03-15T00:00:00Z',
    updatedAt: '2024-03-15T00:00:00Z',
  },
]

export const mockSettings: Settings = {
  language: 'vi',
  theme: 'system',
  timezone: 'Asia/Ho_Chi_Minh',
  dateFormat: 'DD/MM/YYYY',
  emailNotifications: true,
}

// Helper function to get roles for a user
export function getUserRoles(user: User): Role[] {
  return mockRoles.filter(role => user.roleIds.includes(role.id))
}

// Helper function to get all permissions for a user
export function getUserPermissions(user: User): string[] {
  const roles = getUserRoles(user)
  const permissionCodes = new Set<string>()
  roles.forEach(role => {
    role.permissionCodes.forEach(code => permissionCodes.add(code))
  })
  return Array.from(permissionCodes)
}

// Helper function to group permissions by module
export function getPermissionsByModule(): Record<string, Permission[]> {
  return mockPermissions.reduce((acc, permission) => {
    if (!acc[permission.module]) {
      acc[permission.module] = []
    }
    acc[permission.module].push(permission)
    return acc
  }, {} as Record<string, Permission[]>)
}
