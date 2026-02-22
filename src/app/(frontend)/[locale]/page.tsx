import { getTranslations } from 'next-intl/server'

import { ContentWrapper } from '@/components/layouts/ContentWrapper'
import type { Locale } from '@/i18n/localization'

interface PageProps {
  params: Promise<{
    locale: Locale
  }>
}

const HomePage = async ({ params: _params }: PageProps) => {
  const _t = await getTranslations()

  return <ContentWrapper maxWidth="none">Test</ContentWrapper>
}

export default HomePage
