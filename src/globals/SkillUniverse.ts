import type { GlobalConfig } from 'payload'

export const SkillUniverse: GlobalConfig = {
  slug: 'skill-universe',
  label: 'Skill Universe',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      defaultValue: 'TECHNICAL STACK',
    },
    {
      name: 'title',
      type: 'text',
      defaultValue: 'My Skill Universe',
    },
    {
      name: 'highlightText',
      label: 'Highlight Text (Sky Blue)',
      type: 'text',
      defaultValue: 'Universe',
    },
    {
      name: 'categories',
      label: 'Skill Categories',
      type: 'array',
      fields: [
        { name: 'slug', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'text' },
        { name: 'breadcrumb', type: 'text' },
        {
          name: 'tools',
          label: 'Skills / Tools',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            {
              name: 'icon',
              type: 'text',
              defaultValue: 'Code',
              admin: { components: { Field: '@/fields/IconPickerField' } },
            },
            {
              name: 'accent',
              label: 'Icon Color',
              type: 'text',
              admin: { components: { Field: '@/fields/GradientSelectField' } },
            },
            { name: 'desc', type: 'textarea' },
            {
              name: 'preview',
              type: 'ui',
              admin: { components: { Field: '@/fields/SkillToolPreviewField' } },
            },
          ],
        },
      ],
    },
  ],
}
