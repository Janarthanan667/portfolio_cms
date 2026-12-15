import type { CollectionConfig } from 'payload'

export const ToolCategories: CollectionConfig = {
  slug: 'tool-categories',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'breadcrumb',
      type: 'text',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'tools',
      type: 'array',
      fields: [
        { name: 'toolId', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'badge', type: 'text' },
        { name: 'badgeColor', type: 'text' },
        { name: 'icon', type: 'text' },
        { name: 'accent', type: 'text' },
        { name: 'desc', type: 'textarea' },
      ],
    },
  ],
}
