import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  images: {
    dangerouslyAllowSVG: true,
  },
  env: {},
}

export default withNextIntl(withPayload(nextConfig, { devBundleServerPackages: false }))
