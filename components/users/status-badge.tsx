'use client'

import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import type { UserStatus } from '@/lib/types'

interface StatusBadgeProps {
  status: UserStatus
}

const statusConfig: Record<UserStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className: string }> = {
  active: { variant: 'default', className: 'bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400' },
  inactive: { variant: 'secondary', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400' },
  banned: { variant: 'destructive', className: 'bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const t = useTranslations('users')
  const config = statusConfig[status]

  return (
    <Badge variant={config.variant} className={config.className}>
      {t(status)}
    </Badge>
  )
}
