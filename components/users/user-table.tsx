'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { MoreHorizontal, Pencil, Trash2, UserCog } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/users/status-badge'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { PermissionGuard } from '@/components/auth/permission-guard'
import type { User, Role, UserStatus } from '@/lib/types'

interface UserTableProps {
  users: User[]
  roles: Role[]
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: UserStatus) => void
  isDeleting?: boolean
}

export function UserTable({ users, roles, onDelete, onStatusChange, isDeleting }: UserTableProps) {
  const t = useTranslations()
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const getRoleNames = (roleIds: string[]) => {
    return roles
      .filter(r => roleIds.includes(r.id))
      .map(r => r.name)
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const statusOptions: UserStatus[] = ['active', 'inactive', 'banned']

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">{t('users.name')}</TableHead>
              <TableHead>{t('users.email')}</TableHead>
              <TableHead>{t('users.roles')}</TableHead>
              <TableHead>{t('users.status')}</TableHead>
              <TableHead className="w-[70px]">{t('common.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  {t('common.noData')}
                </TableCell>
              </TableRow>
            ) : (
              users.map(user => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        {user.phone && (
                          <p className="text-sm text-muted-foreground">{user.phone}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {getRoleNames(user.roleIds).map(roleName => (
                        <Badge key={roleName} variant="outline">
                          {roleName}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={user.status} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">{t('common.actions')}</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('common.actions')}</DropdownMenuLabel>
                        <PermissionGuard permission="users.edit">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/users/${user.id}`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              {t('common.edit')}
                            </Link>
                          </DropdownMenuItem>
                        </PermissionGuard>
                        <PermissionGuard permission="users.status">
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel className="text-xs text-muted-foreground">
                            {t('users.changeStatus')}
                          </DropdownMenuLabel>
                          {statusOptions.map(status => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => onStatusChange(user.id, status)}
                              disabled={user.status === status}
                            >
                              <UserCog className="mr-2 h-4 w-4" />
                              {t(`users.${status}`)}
                            </DropdownMenuItem>
                          ))}
                        </PermissionGuard>
                        <PermissionGuard permission="users.delete">
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeleteId(user.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            {t('common.delete')}
                          </DropdownMenuItem>
                        </PermissionGuard>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={open => !open && setDeleteId(null)}
        title={t('users.delete')}
        description={t('users.deleteConfirm')}
        onConfirm={() => {
          if (deleteId) {
            onDelete(deleteId)
            setDeleteId(null)
          }
        }}
        confirmText={t('common.delete')}
        loading={isDeleting}
      />
    </>
  )
}
