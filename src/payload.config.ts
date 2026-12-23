import { GroupsCollection } from '@/collections/groups'
import { MediaCollection } from '@/collections/media'
import { PostsCollection } from '@/collections/posts'
import { ProgramCollection } from '@/collections/program'
import { UsersCollection } from '@/collections/users'
import { OurTeamPageGlobal } from '@/globals/pages/our-team'
import { HomePageGlobal } from '@/globals/pages/home'
import { InformationPageGlobal } from '@/globals/pages/information'
import { PrivacyPageGlobal } from '@/globals/pages/privacy-policy'
import { RegisterPageGlobal } from '@/globals/pages/register'
import { SiteSettingsGlobal } from '@/globals/site-settings'
import { getEnvVar } from '@/lib/env'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { en } from '@payloadcms/translations/languages/en'
import { nl } from '@payloadcms/translations/languages/nl'
import { TermsPageGlobal } from '@/globals/pages/terms-and-conditions'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: UsersCollection.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: '- Chiro Stam',
    },
    components: {
      graphics: {
      Logo: '@/components/admin/logo#Logo',
      }
    }
  },
  collections: [
    UsersCollection,
    MediaCollection,
    PostsCollection,
    ProgramCollection,
    GroupsCollection,
  ],
  globals: [
    SiteSettingsGlobal,
    PrivacyPageGlobal,
    TermsPageGlobal,
    HomePageGlobal,
    InformationPageGlobal,
    RegisterPageGlobal,
    OurTeamPageGlobal,
  ],
  editor: lexicalEditor(),
  secret: getEnvVar('PAYLOAD_SECRET') || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: getEnvVar('DATABASE_URL'),
  }),
  sharp,
  plugins: [],
  i18n: {
    supportedLanguages: {en, nl}
  }
})
