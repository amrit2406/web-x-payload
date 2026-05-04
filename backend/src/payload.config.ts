import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import FAQs from './collections/FAQs'
import Blogs from './collections/Blogs'
import { Gallery } from './collections/Gallery'
import { Terms } from './collections/Terms'
import { Privacy } from './collections/Privacy'
import { Services } from './collections/Services'
import { Jobs } from './collections/Jobs'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- VVSPL',
      icons: [
        {
          url: '/assets/logo.svg',
          rel: 'icon',
        },
      ],
    },
    components: {
      graphics: {
        Logo: '/components/Graphics#Logo',
        Icon: '/components/Graphics#Icon',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  cors: ['http://localhost:3000'],
  collections: [Users, Media, FAQs, Blogs, Gallery, Terms, Privacy, Services, Jobs],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
