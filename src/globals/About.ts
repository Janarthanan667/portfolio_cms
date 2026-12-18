import type { GlobalConfig } from 'payload'

export const About: GlobalConfig = {
  slug: 'about',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'sectionLabel',
      type: 'text',
      defaultValue: 'Background',
    },
    {
      name: 'sectionTitle',
      type: 'text',
      defaultValue: 'Hello! This is Sharmile S.',
    },
    {
      name: 'highlightText',
      label: 'Highlight Text (Sky Blue)',
      type: 'text',
      defaultValue: 'Sharmile S.',
    },
    {
      name: 'profileImageUrl',
      type: 'text',
      defaultValue: '/assets/images/sharmile_profile.png',
    },
    {
      name: 'profileImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'experiences',
      type: 'array',
      fields: [
        { name: 'role', type: 'text', required: true },
        { name: 'period', type: 'text', required: true },
        { name: 'company', type: 'text', required: true },
        { name: 'desc', type: 'textarea', required: true },
      ],
    },
  ],
}
