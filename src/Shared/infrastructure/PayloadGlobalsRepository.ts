import type { GlobalsRepository } from '@/Shared/domain/GlobalsRepository'
import { getFooter } from '@/Shared/infrastructure/payload/getFooter'
import { getMainMenu } from '@/Shared/infrastructure/payload/getMainMenu'

export const PayloadGlobalsRepository: GlobalsRepository = {
  getMainMenu,
  getFooter,
}
