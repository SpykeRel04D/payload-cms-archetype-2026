import { getPayload } from 'payload'

import type { GlobalsRepository } from '@/Shared/domain/GlobalsRepository'
import type { Locale } from '@/i18n/localization'
import payloadConfig from '@/payload.config'

export const getFooter: GlobalsRepository['getFooter'] = async (locale: Locale) => {
  const payload = await getPayload({ config: payloadConfig })

  try {
    return await payload.findGlobal({
      slug: 'footer',
      locale,
    })
  } catch (error) {
    console.error('Error fetching footer:', error)
    return null
  }
}
