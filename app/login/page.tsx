'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NextIntlClientProvider, useTranslations } from 'next-intl'
import { Shield, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { useAuthStore } from '@/lib/stores/auth-store'
import { toast } from 'sonner'
import { Toaster } from '@/components/ui/sonner'

import viMessages from '@/messages/vi.json'
import enMessages from '@/messages/en.json'

const messages = {
  vi: viMessages,
  en: enMessages,
}

function getLocaleFromCookie(): 'vi' | 'en' {
  if (typeof document === 'undefined') return 'vi'
  const match = document.cookie.match(/locale=([^;]+)/)
  const locale = match?.[1]
  return locale === 'en' ? 'en' : 'vi'
}

function LoginForm() {
  const t = useTranslations()
  const router = useRouter()
  const { login, isAuthenticated, isLoading } = useAuthStore()
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('password123')
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const result = await login({ email, password })
    
    if (result.success) {
      toast.success(t('auth.loginSuccess'))
      router.push('/dashboard')
    } else {
      toast.error(result.error || t('auth.loginError'))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">{t('common.appName')}</CardTitle>
          <CardDescription>{t('auth.login')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t('auth.email')}</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('auth.password')}</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="********"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm font-normal">
                {t('auth.rememberMe')}
              </Label>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? t('common.loading') : t('auth.login')}
            </Button>
          </form>

          <div className="mt-6 rounded-lg bg-muted p-4">
            <p className="text-sm font-medium mb-2">Demo Accounts:</p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Admin:</strong> admin@example.com</p>
              <p><strong>Manager:</strong> manager@example.com</p>
              <p><strong>User:</strong> user@example.com</p>
              <p><strong>Password:</strong> password123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function LoginPage() {
  const [locale, setLocale] = useState<'vi' | 'en'>('vi')

  useEffect(() => {
    setLocale(getLocaleFromCookie())
  }, [])

  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <LoginForm />
      <Toaster />
    </NextIntlClientProvider>
  )
}
