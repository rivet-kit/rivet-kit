import type { LegalOperator } from './types'
import { legalText, normalizeLegalOperator } from './operator'

/** "Stand"/"Last updated" date of the current texts, per locale. */
export const UPDATED = {
  de: 'Oktober 2026',
  en: 'October 2026',
  fr: 'octobre 2026',
} as const

/** Name and postal address lines, skipping fields not filled in yet. */
export function operatorAddressLines(op: LegalOperator | Partial<LegalOperator> | null | undefined): string[] {
  const safe = normalizeLegalOperator(op)
  return [safe.name, safe.street, `${safe.postalCode} ${safe.city}`.trim(), safe.country]
    .map((line) => legalText(line))
    .filter((line) => line !== '')
}

/** Phone and email lines with the caller's labels, skipping empty fields. */
export function operatorContactLines(op: LegalOperator | Partial<LegalOperator> | null | undefined, labels: { phone: string; email: string }): string[] {
  const safe = normalizeLegalOperator(op)
  const lines: string[] = []
  if (safe.phone) lines.push(`${labels.phone}: ${safe.phone}`)
  if (safe.email) lines.push(`${labels.email}: ${safe.email}`)
  return lines
}
