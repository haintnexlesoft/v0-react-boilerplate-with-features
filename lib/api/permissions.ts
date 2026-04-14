import type { Permission, PermissionModule } from '@/lib/types'
import { mockPermissions, getPermissionsByModule } from '@/lib/data/mock-data'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const permissionService = {
  getAll: async (): Promise<Permission[]> => {
    await delay(200)
    return mockPermissions
  },

  getByModule: async (): Promise<Record<PermissionModule, Permission[]>> => {
    await delay(200)
    return getPermissionsByModule() as Record<PermissionModule, Permission[]>
  },

  getByCode: async (code: string): Promise<Permission | null> => {
    await delay(100)
    return mockPermissions.find(p => p.code === code) ?? null
  },
}
