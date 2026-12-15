'use client'

import React from 'react'
import { useField, FieldLabel } from '@payloadcms/ui'
import { GRADIENT_OPTIONS } from './gradientOptions'

type Props = {
  path: string
  field: {
    label?: string
    required?: boolean
  }
}

export const GradientSelectField: React.FC<Props> = ({ path, field }) => {
  const { value, setValue } = useField<string>({ path })

  return (
    <div className="field-type text" style={{ marginBottom: '1.25rem' }}>
      <FieldLabel label={field.label || path} required={field.required} path={path} />
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
        }}
      >
        {GRADIENT_OPTIONS.map((opt) => {
          const isSelected = value === opt.value
          return (
            <button
              key={opt.label}
              type="button"
              title={opt.label}
              onClick={() => setValue(opt.value)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: opt.value,
                border: isSelected ? '2px solid #2563EB' : '1px solid rgba(255,255,255,0.18)',
                outline: isSelected ? '2px solid #2563EB' : 'none',
                outlineOffset: '2px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 700,
                textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                padding: 0,
              }}
            >
              {isSelected ? '✓' : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default GradientSelectField
