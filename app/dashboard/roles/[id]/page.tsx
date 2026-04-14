'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { RoleForm } from '@/components/roles/role-form'
import { roleService } from '@/lib/api/roles'
import type { Role } from '@/lib/types'

export default function EditRolePage() {
  const t = useTranslations()
  const params = useParams()
  const [role, setRole] = useState<Role | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadRole = async () => {
      try {
        const data = await roleService.getById(params.id as string)
        setRole(data)
      } catch {
        console.error('Failed to load role')
      } finally {
        setIsLoading(false)
      }
    }
    loadRole()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">{t('common.loading')}</div>
      </div>
    )
  }

  if (!role) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">{t('common.noData')}</div>
      </div>
    )
  }

  return <RoleForm role={role} mode="edit" />
}
