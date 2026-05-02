import { lexicalEditor, HeadingFeature, ParagraphFeature } from '@payloadcms/richtext-lexical'
import type { RichTextField } from 'payload'
import type { CollectionConfig } from 'payload'

const Blogs: CollectionConfig = {
  slug: 'blogs',

  access: {
    read: () => true,
  },

  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ defaultFeatures, rootFeatures }) => [
          ...(defaultFeatures || rootFeatures),
          ParagraphFeature(),
          HeadingFeature({
            enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'],
          }),
        ],
      }),
      required: true,
    } as RichTextField,
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'isPublished',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}

export default Blogs
