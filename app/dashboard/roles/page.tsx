'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Plus, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SearchInput } from '@/components/shared/search-input'
import { RoleTable } from '@/components/roles/role-table'
import { PermissionGuard } from '@/components/auth/permission-guard'
import { roleService } from '@/lib/api/roles'
import { toast } from 'sonner'
import type { Role } from '@/lib/types'

export default function RolesPage() {
  const t = useTranslations()
  const [roles, setRoles] = useState<Role[]>([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  const loadData = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await roleService.getAll({ search })
      setRoles(res.data)
    } catch {
      toast.error(t('common.error'))
    } finally {
      setIsLoading(false)
    }
  }, [search, t])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    try {
      await roleService.delete(id)
      toast.success(t('roles.deleteSuccess'))
      loadData()
    } catch {
      toast.error(t('common.error'))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t('roles.title')}</h1>
          <p className="text-muted-foreground">{t('roles.list')}</p>
        </div>
        <PermissionGuard permission="roles.create">
          <Button asChild>
            <Link href="/dashboard/roles/new">
              <Plus className="mr-2 h-4 w-4" />
              {t('roles.create')}
            </Link>
          </Button>
        </PermissionGuard>
      </div>

      <div className="flex items-center gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          className="max-w-sm"
        />
        <Button variant="outline" size="icon" onClick={loadData} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-pulse text-muted-foreground">{t('common.loading')}</div>
        </div>
      ) : (
        <RoleTable
          roles={roles}
          onDelete={handleDelete}
          isDeleting={isDeleting}
        />
      )}
    </div>
  )
}
