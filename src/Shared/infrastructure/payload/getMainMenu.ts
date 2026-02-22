import { getPayload } from 'payload'

import type { GlobalsRepository } from '@/Shared/domain/GlobalsRepository'
import type { Locale } from '@/i18n/localization'

import payloadConfig from '@payload-config'

export const getMainMenu: GlobalsRepository['getMainMenu'] = async (locale: Locale) => {
  const payload = await getPayload({ config: payloadConfig })

  try {
    return await payload.findGlobal({
      slug: 'main-menu',
      locale,
    })
  } catch (error) {
    console.error('Error fetching main menu:', error)
    return null
  }
}
