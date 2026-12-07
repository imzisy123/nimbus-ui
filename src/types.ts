export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export type SortDirection = 'asc' | 'desc'

export interface Column<T> {
  /** Property of the row shown in this column. */
  key: keyof T & string
  /** Header text. */
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  /** Turns the raw value into display text. Ignored when a cell slot is given. */
  format?: (value: T[keyof T & string], row: T) => string
}
