import React from 'react'
import { Select as HRSelect } from '@highlight-run/ui/components'
import clsx from 'clsx'

import styles from './Select.module.css'

export interface OptionType {
  value: string
  displayValue: React.ReactNode
  disabled?: boolean
  id: string
  dropDownIcon?: React.ReactNode
}

type Props = {
  options?: OptionType[] | string[]
  className?: string
  placeholder?: string
  value?: any
  onChange?: (v: any) => void
  onValueChange?: (v: any) => void
  loading?: boolean
  disabled?: boolean
  creatable?: boolean
  filterable?: boolean
  displayMode?: string
}

const Select: React.FC<Props> = ({
  options,
  className,
  value,
  onChange,
  onValueChange,
  ...props
}) => {
  const opts = (options || []) as any[]
  const mappedOptions = opts.map((o) => {
	if (typeof o === 'string') return { id: o, value: o, name: o }
	return { id: o.id || o.value, value: o.value, name: o.displayValue }
  })

  const handleValueChange = (v: any) => {
	if (onValueChange) onValueChange(v)
	if (onChange) onChange(v)
  }

  return (
	<div className={clsx(styles.select, className)}>
	  {/* @ts-expect-error - wrapper loosened types */}
	  <HRSelect
		{...props}
		options={mappedOptions}
		value={value}
		onValueChange={handleValueChange}
	  />
	</div>
  )
}

export default Select
