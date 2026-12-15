import type { GlobalConfig } from 'payload'

export const Hero: GlobalConfig = {
  slug: 'hero',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'roleLabel',
      type: 'text',
      required: true,
      defaultValue: 'Software Engineer',
    },
    {
      name: 'headlineLine1',
      type: 'text',
      required: true,
      defaultValue: 'I build',
    },
    {
      name: 'headlineLine2',
      type: 'text',
      required: true,
      defaultValue: 'systems that',
    },
    {
      name: 'rotatingWords',
      type: 'array',
      fields: [
        { name: 'text', type: 'text', required: true },
        {
          name: 'color',
          type: 'text',
          required: true,
          admin: { components: { Field: '@/fields/ColorSelectField' } },
        },
      ],
    },
    {
      name: 'bio',
      type: 'textarea',
      required: true,
    },
    {
      name: 'resumeLabel',
      type: 'text',
      defaultValue: 'Get Resume',
    },
    {
      name: 'resumeUrl',
      type: 'text',
      defaultValue: '/assets/Sharmile_S_Resume.pdf',
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
        if (!value && !siblingData?.resumeFile) {
          return 'Please provide either a Resume URL or upload a Resume document.'
        }
        return true
      },
    },
    {
      name: 'resumeFile',
      type: 'upload',
      relationTo: 'media',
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
      name: 'stats',
      type: 'array',
      fields: [
        { name: 'value', type: 'number', required: true },
        { name: 'decimals', type: 'number', defaultValue: 0 },
        { name: 'suffix', type: 'text' },
        { name: 'label', type: 'text', required: true },
      ],
    },
  ],
}
