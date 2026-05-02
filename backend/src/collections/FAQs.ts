import { CollectionConfig } from 'payload'

const FAQs: CollectionConfig = {
  slug: 'faqs',
  access: {
    read: () => true, // ✅ THIS LINE FIXES 403
  },
  admin: {
    useAsTitle: 'question',
  },
  fields: [
    {
      name: 'question',
      type: 'text',
      required: true,
    },
    {
      name: 'answer',
      type: 'textarea',
      required: true,
    },
    {
      name: 'order',
      type: 'number',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}

export default FAQs
