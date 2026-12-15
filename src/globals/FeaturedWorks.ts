import type { GlobalConfig } from 'payload'

export const FeaturedWorks: GlobalConfig = {
  slug: 'featured-works',
  label: 'Featured Works',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Featured Works',
    },
    {
      name: 'projects',
      label: 'Featured Projects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
    },
  ],
}
