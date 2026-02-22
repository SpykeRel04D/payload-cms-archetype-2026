import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { BaseLayout } from '@/components/layouts/BaseLayout'
import type { Locale } from '@/i18n/localization'
import { routing } from '@/i18n/routing'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Roger Vidal',
  description: 'Roger Vidal',
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale: localeParam } = await params
  const locale = localeParam as Locale

  if (!routing.locales.includes(locale)) {
    notFound()
  }

  setRequestLocale(locale)

  return <BaseLayout locale={locale}>{children}</BaseLayout>
}
