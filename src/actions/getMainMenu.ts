'use server'

import { getMainMenu as getMainMenuUseCase } from '@/Shared/application/getMainMenu'
import type { MainMenuData } from '@/Shared/domain/MainMenuData'
import { PayloadGlobalsRepository } from '@/Shared/infrastructure/PayloadGlobalsRepository'
import type { Locale } from '@/i18n/localization'

export const getMainMenu = async (locale: Locale): Promise<MainMenuData | null> => {
  return getMainMenuUseCase(PayloadGlobalsRepository, locale)
}
