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
      name: 'highlightText',
      label: 'Highlight Text (Sky Blue)',
      type: 'text',
      defaultValue: 'Works',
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
