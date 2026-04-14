'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { Header } from '@/components/layout/header'
import { useAuthStore } from '@/lib/stores/auth-store'
import { Toaster } from '@/components/ui/sonner'

// Import messages directly for client-side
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

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuthStore()
  const locale = typeof window !== 'undefined' ? getLocaleFromCookie() : 'vi'

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
      <Toaster />
    </NextIntlClientProvider>
  )
}
