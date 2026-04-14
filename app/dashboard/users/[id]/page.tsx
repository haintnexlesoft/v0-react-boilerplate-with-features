'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { UserForm } from '@/components/users/user-form'
import { userService } from '@/lib/api/users'
import type { User } from '@/lib/types'

export default function EditUserPage() {
  const t = useTranslations()
  const params = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await userService.getById(params.id as string)
        setUser(data)
      } catch {
        console.error('Failed to load user')
      } finally {
        setIsLoading(false)
      }
    }
    loadUser()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">{t('common.loading')}</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">{t('common.noData')}</div>
      </div>
    )
  }

  return <UserForm user={user} mode="edit" />
}
