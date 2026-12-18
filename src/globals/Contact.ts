import type { GlobalConfig } from 'payload'

export const Contact: GlobalConfig = {
  slug: 'contact',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'sectionLabel',
      type: 'text',
      defaultValue: 'Get in Touch',
    },
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Bring Me a Hard Problem',
    },
    {
      name: 'highlightText',
      label: 'Highlight Text (Sky Blue)',
      type: 'text',
      defaultValue: 'Hard Problem',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'email',
      type: 'text',
      defaultValue: 'ssharmile24@gmail.com',
    },
    {
      name: 'phone',
      type: 'text',
      defaultValue: '+91 8248569350',
    },
    {
      name: 'location',
      type: 'text',
      defaultValue: 'Velachery, Chennai, India',
    },
    {
      name: 'defaultSubject',
      type: 'text',
      defaultValue: 'Software Engineering Role',
    },
  ],
}
