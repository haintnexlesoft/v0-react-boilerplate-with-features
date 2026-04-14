'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Key } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SearchInput } from '@/components/shared/search-input'
import { permissionService } from '@/lib/api/permissions'
import type { Permission, PermissionModule } from '@/lib/types'

export default function PermissionsPage() {
  const t = useTranslations()
  const [permissionsByModule, setPermissionsByModule] = useState<Record<PermissionModule, Permission[]>>({} as Record<PermissionModule, Permission[]>)
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await permissionService.getByModule()
        setPermissionsByModule(data)
      } catch {
        console.error('Failed to load permissions')
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  const modules = Object.keys(permissionsByModule) as PermissionModule[]

  const filteredModules = modules.filter(module => {
    if (!search) return true
    const permissions = permissionsByModule[module]
    return permissions.some(
      p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase())
    )
  })

  const getFilteredPermissions = (permissions: Permission[]) => {
    if (!search) return permissions
    return permissions.filter(
      p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">{t('common.loading')}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t('permissions.title')}</h1>
        <p className="text-muted-foreground">{t('permissions.list')}</p>
      </div>

      <SearchInput value={search} onChange={setSearch} className="max-w-sm" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredModules.map(module => {
          const permissions = getFilteredPermissions(permissionsByModule[module])
          if (permissions.length === 0) return null

          return (
            <Card key={module}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Key className="h-4 w-4" />
                  {t(`permissions.modules.${module}`)}
                  <Badge variant="secondary" className="ml-auto">
                    {permissions.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {permissions.map(permission => (
                    <div
                      key={permission.code}
                      className="rounded-lg border p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{permission.name}</span>
                      </div>
                      <code className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                        {permission.code}
                      </code>
                      {permission.description && (
                        <p className="text-xs text-muted-foreground">
                          {permission.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
