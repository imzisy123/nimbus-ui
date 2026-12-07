/**
 * Formats a money amount given in minor units (for example sen or cents).
 * Minor units avoid floating-point errors in payment amounts.
 */
export function formatAmount(minorUnits: number, currency: string, locale = 'en-MY'): string {
  if (!Number.isInteger(minorUnits)) {
    throw new RangeError(`Amount must be an integer number of minor units, got ${minorUnits}`)
  }
  const formatter = new Intl.NumberFormat(locale, { style: 'currency', currency })
  const digits = formatter.resolvedOptions().maximumFractionDigits ?? 2
  return formatter.format(minorUnits / 10 ** digits)
}

/**
 * Parses user input such as "1,234.50" into minor units.
 * Returns null when the input is not a valid amount.
 */
export function parseAmount(input: string, fractionDigits = 2): number | null {
  const cleaned = input.replace(/[,\s]/g, '')
  const pattern = new RegExp(`^\\d+(\\.\\d{1,${fractionDigits}})?$`)
  if (!pattern.test(cleaned)) return null
  const [whole = '0', fraction = ''] = cleaned.split('.')
  return Number(whole) * 10 ** fractionDigits + Number(fraction.padEnd(fractionDigits, '0'))
}
