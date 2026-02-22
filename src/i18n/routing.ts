import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

import localization from '@/i18n/localization'
import { routes } from '@/i18n/routes'

export const routing = defineRouting({
  locales: localization.locales.map(locale => locale.code),
  defaultLocale: localization.defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: false,
  pathnames: routes,
})

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
