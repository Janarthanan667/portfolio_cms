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
      name: 'description',
      type: 'textarea',
      defaultValue:
        'Core principles guiding my development from low-level driver configuration to asynchronous IPC and production deployment.',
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
