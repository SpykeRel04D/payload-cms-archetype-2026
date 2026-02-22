import type { GlobalsRepository } from '@/Shared/domain/GlobalsRepository'
import type { Locale } from '@/i18n/localization'

export const getMainMenu = async (
  globalsRepository: GlobalsRepository,
  locale: Locale,
) => {
  return await globalsRepository.getMainMenu(locale)
}
