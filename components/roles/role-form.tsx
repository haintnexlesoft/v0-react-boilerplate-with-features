'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { PermissionSelector } from '@/components/roles/permission-selector'
import { roleService } from '@/lib/api/roles'
import { toast } from 'sonner'
import type { Role } from '@/lib/types'

const roleSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().optional(),
  permissionCodes: z.array(z.string()),
})

type RoleFormData = z.infer<typeof roleSchema>

interface RoleFormProps {
  role?: Role | null
  mode: 'create' | 'edit'
}

export function RoleForm({ role, mode }: RoleFormProps) {
  const t = useTranslations()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<RoleFormData>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      name: '',
      description: '',
      permissionCodes: [],
    },
  })

  useEffect(() => {
    if (role && mode === 'edit') {
      form.reset({
        name: role.name,
        description: role.description || '',
        permissionCodes: role.permissionCodes,
      })
    }
  }, [role, mode, form])

  const onSubmit = async (data: RoleFormData) => {
    setIsLoading(true)
    try {
      if (mode === 'create') {
        await roleService.create(data)
        toast.success(t('roles.createSuccess'))
      } else if (role) {
        await roleService.update(role.id, data)
        toast.success(t('roles.updateSuccess'))
      }
      router.push('/dashboard/roles')
    } catch {
      toast.error(t('common.error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">
          {mode === 'create' ? t('roles.create') : t('roles.edit')}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('roles.title')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('roles.name')}</FormLabel>
                    <FormControl>
                      <Input placeholder="Admin, Manager, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('roles.description')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Role description..."
                        className="min-h-20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('roles.permissions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="permissionCodes"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <PermissionSelector
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex gap-4 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              {t('common.cancel')}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? t('common.loading') : t('common.save')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
