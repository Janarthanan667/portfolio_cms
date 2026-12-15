import type { GlobalConfig } from 'payload'

export const Marquee: GlobalConfig = {
  slug: 'marquee',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
