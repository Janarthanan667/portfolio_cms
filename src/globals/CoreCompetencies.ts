import type { GlobalConfig } from 'payload'

export const CoreCompetencies: GlobalConfig = {
  slug: 'core-competencies',
  label: 'Core Competencies',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      defaultValue: 'Core Competencies',
    },
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Engineering expertise built across C++, Linux & Wireless integration',
    },
    {
      name: 'highlightText',
      label: 'Highlight Text (Sky Blue)',
      type: 'text',
      defaultValue: 'Wireless integration',
    },
    {
      name: 'description',
      type: 'textarea',
      defaultValue:
        'Core principles guiding my development from low-level driver configuration to asynchronous IPC and production deployment.',
    },
    {
      name: 'quoteText',
      label: 'Quote Text',
      type: 'textarea',
      defaultValue:
        '"Reliable networking is built on clean architecture, deterministic IPC, and rigorous system integration."',
    },
    {
      name: 'quoteAuthor',
      label: 'Quote Author',
      type: 'text',
      defaultValue: '— Sharmile S',
    },
    {
      name: 'items',
      label: 'Core Competency Cards',
      type: 'array',
      fields: [
        { name: 'num', type: 'text', required: true },
        { name: 'category', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'desc', type: 'textarea', required: true },
        {
          name: 'icon',
          type: 'text',
          required: true,
          defaultValue: 'Cpu',
          admin: {
            components: {
              Field: '@/fields/IconPickerField',
            },
          },
        },
      ],
    },
  ],
}
