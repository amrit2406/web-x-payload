import type { CollectionConfig } from 'payload'

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'department',
      type: 'select',
      required: true,
      options: [
        { label: 'Engineering', value: 'engineering' },
        { label: 'Consulting & Growth', value: 'consulting' },
      ],
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Full-Time', value: 'Full-Time' },
        { label: 'Contract', value: 'Contract' },
        { label: 'Internship', value: 'Internship' },
      ],
    },
    {
      name: 'location',
      type: 'text',
    },
  ],
}
