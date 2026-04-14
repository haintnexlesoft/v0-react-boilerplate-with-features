'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Fragment } from 'react'

export function Breadcrumbs() {
  const pathname = usePathname()
  const t = useTranslations()

  const pathSegments = pathname.split('/').filter(Boolean)
  
  // Skip locale if present
  const startIndex = ['vi', 'en'].includes(pathSegments[0]) ? 1 : 0
  const segments = pathSegments.slice(startIndex)

  const breadcrumbMap: Record<string, string> = {
    dashboard: t('nav.dashboard'),
    users: t('nav.users'),
    roles: t('nav.roles'),
    permissions: t('nav.permissions'),
    settings: t('nav.settings'),
    profile: t('nav.profile'),
    new: t('common.create'),
    edit: t('common.edit'),
  }

  const buildPath = (index: number) => {
    return '/' + segments.slice(0, index + 1).join('/')
  }

  if (segments.length === 0) return null

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1
          const label = breadcrumbMap[segment] || segment
          const path = buildPath(index)

          return (
            <Fragment key={path}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={path}>{label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
