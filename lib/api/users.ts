import type { User, CreateUserInput, UpdateUserInput, PaginatedResponse, PaginationParams } from '@/lib/types'
import { mockUsers } from '@/lib/data/mock-data'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// In-memory storage for demo (would be API calls in production)
let users = [...mockUsers]

export const userService = {
  getAll: async (params?: PaginationParams): Promise<PaginatedResponse<User>> => {
    await delay(300)
    
    let filteredUsers = [...users]
    
    // Search
    if (params?.search) {
      const search = params.search.toLowerCase()
      filteredUsers = filteredUsers.filter(
        u => u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search)
      )
    }
    
    // Sort
    if (params?.sortBy) {
      filteredUsers.sort((a, b) => {
        const aVal = a[params.sortBy as keyof User] as string
        const bVal = b[params.sortBy as keyof User] as string
        const comparison = aVal?.localeCompare(bVal) ?? 0
        return params.sortOrder === 'desc' ? -comparison : comparison
      })
    }
    
    // Pagination
    const page = params?.page ?? 1
    const pageSize = params?.pageSize ?? 10
    const start = (page - 1) * pageSize
    const paginatedUsers = filteredUsers.slice(start, start + pageSize)
    
    return {
      data: paginatedUsers,
      total: filteredUsers.length,
      page,
      pageSize,
      totalPages: Math.ceil(filteredUsers.length / pageSize),
    }
  },

  getById: async (id: string): Promise<User | null> => {
    await delay(200)
    return users.find(u => u.id === id) ?? null
  },

  create: async (data: CreateUserInput): Promise<User> => {
    await delay(400)
    const newUser: User = {
      id: String(Date.now()),
      name: data.name,
      email: data.email,
      phone: data.phone,
      avatar: data.avatar,
      status: data.status,
      roleIds: data.roleIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    users.push(newUser)
    return newUser
  },

  update: async (id: string, data: UpdateUserInput): Promise<User | null> => {
    await delay(400)
    const index = users.findIndex(u => u.id === id)
    if (index === -1) return null
    
    users[index] = {
      ...users[index],
      ...data,
      updatedAt: new Date().toISOString(),
    }
    return users[index]
  },

  delete: async (id: string): Promise<boolean> => {
    await delay(300)
    const index = users.findIndex(u => u.id === id)
    if (index === -1) return false
    
    users.splice(index, 1)
    return true
  },

  updateStatus: async (id: string, status: User['status']): Promise<User | null> => {
    await delay(300)
    return userService.update(id, { status })
  },
}
