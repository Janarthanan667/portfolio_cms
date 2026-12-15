import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'companyTag', 'duration', 'order'],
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
      name: 'previewImage',
      label: 'Preview Image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'client',
      label: 'Company',
      type: 'text',
    },
    {
      name: 'companyTag',
      type: 'text',
    },
    {
      name: 'categoryTag',
      type: 'text',
    },
    {
      name: 'duration',
      type: 'text',
    },
    {
      name: 'award',
      type: 'text',
    },
    {
      name: 'category',
      type: 'text',
    },
    {
      name: 'excerpt',
      type: 'textarea',
    },
    {
      name: 'metricHighlight',
      type: 'text',
    },
    {
      name: 'overview',
      label: 'Executive Overview',
      type: 'textarea',
    },
    {
      name: 'problem',
      label: 'The Problem & Context',
      type: 'textarea',
    },
    {
      name: 'approach',
      label: 'The Architecture & Implementation Strategy',
      type: 'textarea',
    },
    {
      name: 'impact',
      label: 'Impact & Learnings',
      type: 'textarea',
    },
    {
      name: 'stats',
      label: 'Key Quantitative Outcomes',
      type: 'array',
      fields: [
        { name: 'val', type: 'text', required: true },
        { name: 'desc', type: 'text', required: true },
      ],
    },
    {
      name: 'ribbon',
      type: 'group',
      fields: [
        {
          name: 'bg',
          label: 'Background Gradient',
          type: 'text',
          admin: { components: { Field: '@/fields/GradientSelectField' } },
        },
        { name: 'border', type: 'text' },
        {
          name: 'textColor',
          label: 'Text Color',
          type: 'text',
          admin: { components: { Field: '@/fields/ColorSelectField' } },
        },
        {
          name: 'glyphColor',
          label: 'Glyph Color',
          type: 'text',
          admin: { components: { Field: '@/fields/ColorSelectField' } },
        },
        {
          name: 'speed',
          label: 'Animation Speed (seconds)',
          type: 'number',
          defaultValue: 20,
        },
        {
          name: 'track1',
          type: 'array',
          fields: [{ name: 'text', type: 'text', required: true }],
        },
        {
          name: 'track2',
          type: 'array',
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
