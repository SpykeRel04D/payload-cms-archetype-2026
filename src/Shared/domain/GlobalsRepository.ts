import type { FooterData } from '@/Shared/domain/FooterData'
import type { MainMenuData } from '@/Shared/domain/MainMenuData'
import type { Locale } from '@/i18n/localization'

export type GlobalsRepository = {
  getMainMenu: (locale: Locale) => Promise<MainMenuData | null>
  getFooter: (locale: Locale) => Promise<FooterData | null>
}
