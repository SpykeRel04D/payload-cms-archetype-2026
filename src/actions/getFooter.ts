'use server'

import { getFooter as getFooterUseCase } from '@/Shared/application/getFooter'
import type { FooterData } from '@/Shared/domain/FooterData'
import { PayloadGlobalsRepository } from '@/Shared/infrastructure/PayloadGlobalsRepository'
import type { Locale } from '@/i18n/localization'

export const getFooter = async (locale: Locale): Promise<FooterData | null> => {
  return getFooterUseCase(PayloadGlobalsRepository, locale)
}
