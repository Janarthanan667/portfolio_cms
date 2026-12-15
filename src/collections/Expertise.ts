import type { CollectionConfig } from 'payload'

export const Expertise: CollectionConfig = {
  slug: 'expertise',
  labels: {
    singular: 'Core Competency',
    plural: 'Core Competencies',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['num', 'category', 'title', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'num',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'text',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'desc',
      type: 'textarea',
      required: true,
    },
    {
      name: 'icon',
      type: 'select',
      required: true,
      defaultValue: 'Cpu',
      options: [
        { label: 'Cpu', value: 'Cpu' },
        { label: 'Wifi', value: 'Wifi' },
        { label: 'Radio', value: 'Radio' },
        { label: 'Bluetooth', value: 'Bluetooth' },
        { label: 'Network', value: 'Network' },
        { label: 'Box', value: 'Box' },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
