'use client'

import React, { useMemo, useState } from 'react'
import { useField, FieldLabel } from '@payloadcms/ui'
import { icons } from 'lucide-react'

type Props = {
  path: string
  field: {
    label?: string
    required?: boolean
  }
}

const ALL_ICON_NAMES = Object.keys(icons)

export const IconPickerField: React.FC<Props> = ({ path, field }) => {
  const { value, setValue } = useField<string>({ path })
  const [query, setQuery] = useState('')

  const filteredIcons = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = q
      ? ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(q))
      : ALL_ICON_NAMES
    return list.slice(0, 60)
  }, [query])

  const SelectedIcon = value && icons[value as keyof typeof icons] ? icons[value as keyof typeof icons] : null

  return (
    <div className="field-type text" style={{ marginBottom: '1.25rem' }}>
      <FieldLabel label={field.label || path} required={field.required} path={path} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            border: '1px solid var(--theme-elevation-200)',
            background: 'var(--theme-elevation-50)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {SelectedIcon ? <SelectedIcon size={18} /> : <span style={{ fontSize: '11px' }}>—</span>}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${ALL_ICON_NAMES.length} Lucide icons... (selected: ${value || 'none'})`}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'var(--theme-input-bg)',
            color: 'var(--theme-text)',
            border: '1px solid var(--theme-elevation-150)',
            borderRadius: '4px',
          }}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))',
          gap: '6px',
          marginTop: '10px',
          maxHeight: '200px',
          overflowY: 'auto',
          padding: '8px',
          border: '1px solid var(--theme-elevation-150)',
          borderRadius: '6px',
          background: 'var(--theme-elevation-50)',
        }}
      >
        {filteredIcons.map((name) => {
          const IconComp = icons[name as keyof typeof icons]
          const isSelected = value === name
          return (
            <button
              key={name}
              type="button"
              title={name}
              onClick={() => setValue(name)}
              style={{
                height: '38px',
                borderRadius: '6px',
                border: isSelected ? '2px solid #2563EB' : '1px solid var(--theme-elevation-150)',
                background: isSelected ? 'rgba(37, 99, 235, 0.15)' : 'var(--theme-input-bg)',
                color: 'var(--theme-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              <IconComp size={18} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default IconPickerField
