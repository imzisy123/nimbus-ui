import { describe, expect, it } from 'vitest'
import { formatAmount, parseAmount } from '../money'

describe('formatAmount', () => {
  it('formats minor units as currency', () => {
    // Intl puts a non-breaking space between the symbol and the number.
    expect(formatAmount(123450, 'MYR')).toBe('RM 1,234.50')
  })

  it('uses the currency’s own number of decimals', () => {
    expect(formatAmount(1500, 'JPY', 'en-US')).toBe('¥1,500')
  })

  it('rejects fractional minor units', () => {
    expect(() => formatAmount(10.5, 'MYR')).toThrow(RangeError)
  })
})

describe('parseAmount', () => {
  it.each([
    ['1,234.50', 123450],
    ['1234.5', 123450],
    ['0.01', 1],
    ['42', 4200],
  ])('parses %s to %i minor units', (input, expected) => {
    expect(parseAmount(input)).toBe(expected)
  })

  it.each(['', 'abc', '1.234', '-5', '1.2.3'])('returns null for %j', (input) => {
    expect(parseAmount(input)).toBeNull()
  })

  it('avoids floating-point errors', () => {
    expect(parseAmount('0.29')).toBe(29)
  })
})
