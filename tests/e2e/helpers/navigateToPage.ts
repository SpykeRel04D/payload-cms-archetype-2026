import type { Page } from '@playwright/test'

import type { Locale } from '@/i18n/localization'
import { routes } from '@/i18n/routes'

export async function navigateToPage(
  page: Page,
  route: keyof typeof routes,
  locale: Locale,
  options?: {
    searchParams?: Record<string, string>
  },
) {
  const { searchParams } = options || {}
  const params = new URLSearchParams(searchParams)
  await page.goto(
    `/${locale}${routes[route][locale]}${params.toString() ? `?${params}` : ''}`,
  )
}
