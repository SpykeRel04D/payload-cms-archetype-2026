import { pino } from 'pino'
import { type PinoPretty, type PrettyOptions, build } from 'pino-pretty'

import type { Logger } from '@/Shared/domain/Logger'

const prettyOptions: PrettyOptions = {
  colorize: true,
  ignore: 'pid,hostname',
  translateTime: 'SYS:standard',
}

export const defaultLoggerOptions: PinoPretty.PrettyStream = build(prettyOptions)

export const PinoLogger: Logger = pino(defaultLoggerOptions)
