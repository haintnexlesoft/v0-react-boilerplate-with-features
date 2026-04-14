'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import type { Permission, PermissionModule } from '@/lib/types'
import { permissionService } from '@/lib/api/permissions'

interface PermissionSelectorProps {
  value: string[]
  onChange: (value: string[]) => void
  disabled?: boolean
}

export function PermissionSelector({ value, onChange, disabled }: PermissionSelectorProps) {
  const t = useTranslations()
  const [permissionsByModule, setPermissionsByModule] = useState<Record<PermissionModule, Permission[]>>({} as Record<PermissionModule, Permission[]>)

  useEffect(() => {
    permissionService.getByModule().then(setPermissionsByModule)
  }, [])

  const togglePermission = (code: string) => {
    if (value.includes(code)) {
      onChange(value.filter(c => c !== code))
    } else {
      onChange([...value, code])
    }
  }

  const toggleModule = (module: PermissionModule, permissions: Permission[]) => {
    const allCodes = permissions.map(p => p.code)
    const allSelected = allCodes.every(code => value.includes(code))
    
    if (allSelected) {
      onChange(value.filter(code => !allCodes.includes(code)))
    } else {
      const newCodes = new Set([...value, ...allCodes])
      onChange(Array.from(newCodes))
    }
  }

  const isModuleFullySelected = (permissions: Permission[]) => {
    return permissions.every(p => value.includes(p.code))
  }

  const isModulePartiallySelected = (permissions: Permission[]) => {
    const selected = permissions.filter(p => value.includes(p.code))
    return selected.length > 0 && selected.length < permissions.length
  }

  const modules = Object.keys(permissionsByModule) as PermissionModule[]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {modules.map(module => {
        const permissions = permissionsByModule[module]
        const isFullySelected = isModuleFullySelected(permissions)
        const isPartiallySelected = isModulePartiallySelected(permissions)

        return (
          <Card key={module}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Checkbox
                  id={`module-${module}`}
                  checked={isFullySelected}
                  className={cn(isPartiallySelected && 'data-[state=unchecked]:bg-primary/50')}
                  onCheckedChange={() => toggleModule(module, permissions)}
                  disabled={disabled}
                />
                <CardTitle className="text-sm font-medium">
                  {t(`permissions.modules.${module}`)}
                </CardTitle>
                <span className="ml-auto text-xs text-muted-foreground">
                  {value.filter(v => permissions.map(p => p.code).includes(v)).length}/{permissions.length}
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {permissions.map(permission => (
                  <div key={permission.code} className="flex items-start gap-2">
                    <Checkbox
                      id={permission.code}
                      checked={value.includes(permission.code)}
                      onCheckedChange={() => togglePermission(permission.code)}
                      disabled={disabled}
                    />
                    <div className="grid gap-0.5 leading-none">
                      <Label
                        htmlFor={permission.code}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {permission.name}
                      </Label>
                      {permission.description && (
                        <p className="text-xs text-muted-foreground">
                          {permission.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
