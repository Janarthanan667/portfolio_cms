'use client'

import React from 'react'
import { useFormFields } from '@payloadcms/ui'
import { icons } from 'lucide-react'

type Props = {
  path: string
}

export const SkillToolPreviewField: React.FC<Props> = ({ path }) => {
  // path is e.g. "categories.0.tools.0.preview" -> rowPrefix is "categories.0.tools.0."
  const rowPrefix = path.replace(/preview$/, '')

  const rowValues = useFormFields(([fields]) => ({
    name: (fields[`${rowPrefix}name`]?.value as string) || 'Tool Name',
    icon: (fields[`${rowPrefix}icon`]?.value as string) || 'Code',
    accent: (fields[`${rowPrefix}accent`]?.value as string) || 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
    desc: (fields[`${rowPrefix}desc`]?.value as string) || 'Tool description preview...',
  }))

  const IconComp = icons[rowValues.icon as keyof typeof icons] || icons.Code

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: 'var(--theme-elevation-600)' }}>
        Live Card Preview
      </div>
      <div
        style={{
          maxWidth: '320px',
          padding: '20px',
          borderRadius: '12px',
          background: '#141414',
          border: '1px solid #262626',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: rowValues.accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <IconComp size={20} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '16px', fontWeight: 700 }}>{rowValues.name}</span>
        </div>

        <p style={{ fontSize: '13px', color: '#A3A3A3', margin: 0, lineHeight: 1.5 }}>
          {rowValues.desc}
        </p>
      </div>
    </div>
  )
}

export default SkillToolPreviewField
