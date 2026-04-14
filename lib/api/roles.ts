import type { Role, CreateRoleInput, UpdateRoleInput, PaginatedResponse, PaginationParams } from '@/lib/types'
import { mockRoles } from '@/lib/data/mock-data'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

let roles = [...mockRoles]

export const roleService = {
  getAll: async (params?: PaginationParams): Promise<PaginatedResponse<Role>> => {
    await delay(300)
    
    let filteredRoles = [...roles]
    
    if (params?.search) {
      const search = params.search.toLowerCase()
      filteredRoles = filteredRoles.filter(
        r => r.name.toLowerCase().includes(search) || r.description?.toLowerCase().includes(search)
      )
    }
    
    if (params?.sortBy) {
      filteredRoles.sort((a, b) => {
        const aVal = a[params.sortBy as keyof Role] as string
        const bVal = b[params.sortBy as keyof Role] as string
        const comparison = aVal?.localeCompare(bVal) ?? 0
        return params.sortOrder === 'desc' ? -comparison : comparison
      })
    }
    
    const page = params?.page ?? 1
    const pageSize = params?.pageSize ?? 10
    const start = (page - 1) * pageSize
    const paginatedRoles = filteredRoles.slice(start, start + pageSize)
    
    return {
      data: paginatedRoles,
      total: filteredRoles.length,
      page,
      pageSize,
      totalPages: Math.ceil(filteredRoles.length / pageSize),
    }
  },

  getAllSimple: async (): Promise<Role[]> => {
    await delay(200)
    return roles
  },

  getById: async (id: string): Promise<Role | null> => {
    await delay(200)
    return roles.find(r => r.id === id) ?? null
  },

  create: async (data: CreateRoleInput): Promise<Role> => {
    await delay(400)
    const newRole: Role = {
      id: String(Date.now()),
      name: data.name,
      description: data.description,
      permissionCodes: data.permissionCodes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    roles.push(newRole)
    return newRole
  },

  update: async (id: string, data: UpdateRoleInput): Promise<Role | null> => {
    await delay(400)
    const index = roles.findIndex(r => r.id === id)
    if (index === -1) return null
    
    roles[index] = {
      ...roles[index],
      ...data,
      updatedAt: new Date().toISOString(),
    }
    return roles[index]
  },

  delete: async (id: string): Promise<boolean> => {
    await delay(300)
    const index = roles.findIndex(r => r.id === id)
    if (index === -1) return false
    
    roles.splice(index, 1)
    return true
  },
}
