'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import React from 'react'

import { Button } from '@/components/ui/button'
import type { Locale } from '@/i18n/localization'
import localization from '@/i18n/localization'
import type { routes } from '@/i18n/routes'
import { usePathname, useRouter } from '@/i18n/routing'

interface LanguageChangerProps {
  currentLocale: Locale
  isCollapsed?: boolean
  activeLanguages: Locale[]
}

export const LanguageChanger = ({
  currentLocale,
  isCollapsed = false,
  activeLanguages,
}: LanguageChangerProps) => {
  const t = useTranslations('common.sidebar')
  const pathname = usePathname()
  const allParams = useParams()

  const router = useRouter()
  const { locale: _, ...params } = allParams

  if (isCollapsed) {
    return null
  }

  return (
    <nav aria-label={t('language.ariaLabel')} className="mx-auto flex items-center gap-4">
      {localization.locales
        .filter(loc => activeLanguages.includes(loc.code as Locale))
        .map(loc => {
          const isActive = loc.code === currentLocale
          const targetLocale = loc.code

          return (
            <React.Fragment key={loc.code}>
              {isActive ? (
                <span className="text-xs font-semibold">{loc.label}</span>
              ) : (
                <Button
                  variant="link"
                  onClick={() => {
                    router.replace(
                      {
                        pathname: pathname as keyof typeof routes,
                        // @ts-expect-error Type 'Record<string, string | string[]>' is not assignable to type '{ nickname: ParamValue; slug: ParamValue; } | { nickname: ParamValue; } | { nickname: ParamValue; } | { nickname: ParamValue; } | { ...; }'.
                        params: params as Record<string, string | string[]>,
                      },
                      { locale: targetLocale },
                    )
                  }}
                  className="px-0 text-xs"
                  size="sm"
                >
                  {loc.label}
                </Button>
              )}
            </React.Fragment>
          )
        })}
    </nav>
  )
}
