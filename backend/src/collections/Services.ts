import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'type', type: 'select', options: ['software', 'consulting'] },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'tagline',
      type: 'text',
    },
    {
      name: 'overview',
      type: 'textarea',
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'techStack',
      type: 'array',
      fields: [
        { name: 'category', type: 'text' },
        { name: 'tools', type: 'text' },
      ],
    },

    {
      name: 'features',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'desc', type: 'textarea' },
      ],
    },

    // {
    //   name: 'image',
    //   type: 'upload',
    //   relationTo: 'media',
    // },
  ],
}
