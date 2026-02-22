import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { cn } from '@/Shared/ui/lib/utils'
import { getFooter } from '@/actions/getFooter'
import { getMainMenu } from '@/actions/getMainMenu'
import { GlobalProviders } from '@/app/(frontend)/GlobalProviders'
import { Graphik } from '@/app/fonts/Graphik'
import '@/app/globals.css'
import { type Locale, isLocale } from '@/i18n/localization'

export const BaseLayout = async ({
  children,
  locale,
}: Readonly<{
  children: ReactNode
  locale: Locale
}>) => {
  const messages = await getMessages()

  const _mainMenuData = await getMainMenu(locale)
  const _footerData = await getFooter(locale)

  if (!isLocale(locale)) {
    notFound()
  }

  return (
    <NextIntlClientProvider messages={messages}>
      <html lang={locale} className={cn(Graphik.variable)}>
        <body className="bg-background-primary text-text-primary overscroll-none">
          <GlobalProviders>
            <div className="flex w-full flex-col overflow-hidden">
              <main className="flex-1 pt-16">{children}</main>
            </div>
          </GlobalProviders>
        </body>
      </html>
    </NextIntlClientProvider>
  )
}
