// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { ca } from '@payloadcms/translations/languages/ca'
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import localization from '@/i18n/localization'
import { migrations } from '@/migrations'

import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { MainMenu } from './globals/MainMenu'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

async function getDbAdapter() {
  if (process.env.E2E === 'true') {
    const { sqliteAdapter } = await import('@payloadcms/db-sqlite')
    // Remove the build directory from the path
    const rootDir = process.cwd().replace('/build', '')

    return sqliteAdapter({
      migrationDir: path.resolve(rootDir, 'src', 'migrations-sqlite'),
      client: {
        url: 'file://' + path.resolve(rootDir, 'payload.sqlite'),
      },
      idType: 'uuid',
    })
  }

  return postgresAdapter({
    prodMigrations: process.env.AUTO_MIGRATE === 'true' ? migrations : undefined,
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    idType: 'uuid',
  })
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      afterNavLinks: [],
      views: {},
    },
  },
  collections: [Users, Media],
  globals: [MainMenu, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: await getDbAdapter(),
  sharp,
  email:
    process.env.CI !== 'true'
      ? nodemailerAdapter({
          defaultFromAddress: process.env.FROM_EMAIL || '',
          defaultFromName: process.env.FROM_NAME || '',
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          },
        })
      : undefined,
  i18n: {
    fallbackLanguage: 'es',
    supportedLanguages: { es, en, ca },
  },
  localization,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
  upload: {
    limits: {
      fileSize: 5000000, // 5MB, written in bytes
    },
  },
})
