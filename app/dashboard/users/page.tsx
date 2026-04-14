'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Plus, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SearchInput } from '@/components/shared/search-input'
import { UserTable } from '@/components/users/user-table'
import { PermissionGuard } from '@/components/auth/permission-guard'
import { userService } from '@/lib/api/users'
import { roleService } from '@/lib/api/roles'
import { toast } from 'sonner'
import type { User, Role, UserStatus } from '@/lib/types'

export default function UsersPage() {
  const t = useTranslations()
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  const loadData = useCallback(async () => {
    setIsLoading(true)
    try {
      const [usersRes, rolesData] = await Promise.all([
        userService.getAll({ search }),
        roleService.getAllSimple(),
      ])
      setUsers(usersRes.data)
      setRoles(rolesData)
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
      await userService.delete(id)
      toast.success(t('users.deleteSuccess'))
      loadData()
    } catch {
      toast.error(t('common.error'))
    } finally {
      setIsDeleting(false)
    }
  }

  const handleStatusChange = async (id: string, status: UserStatus) => {
    try {
      await userService.updateStatus(id, status)
      toast.success(t('users.updateSuccess'))
      loadData()
    } catch {
      toast.error(t('common.error'))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t('users.title')}</h1>
          <p className="text-muted-foreground">{t('users.list')}</p>
        </div>
        <PermissionGuard permission="users.create">
          <Button asChild>
            <Link href="/dashboard/users/new">
              <Plus className="mr-2 h-4 w-4" />
              {t('users.create')}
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
        <UserTable
          users={users}
          roles={roles}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          isDeleting={isDeleting}
        />
      )}
    </div>
  )
}
