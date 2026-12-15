import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'brandName',
      type: 'text',
      required: true,
      defaultValue: 'Sharmile S',
    },
    {
      name: 'navActionLabel',
      type: 'text',
      defaultValue: 'About',
    },
    {
      name: 'navActionHref',
      type: 'text',
      defaultValue: '#about',
    },
    {
      name: 'footerText',
      type: 'text',
      defaultValue:
        '© 2026 Sharmile S. All rights reserved. Software Engineer — C++, Linux & Wireless Connectivity.',
    },
  ],
}
