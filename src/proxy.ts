import createIntlMiddleware from 'next-intl/middleware'
import { type NextRequest } from 'next/server'

import { routing } from '@/i18n/routing'

const intlMiddleware = createIntlMiddleware(routing)

export default async function proxy(request: NextRequest) {
  return intlMiddleware(request)
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/admin`, `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!admin|api|trpc|_next|_vercel|.*\\..*).*)'],
}
