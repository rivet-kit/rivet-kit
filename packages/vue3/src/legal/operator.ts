import type { LegalOperator } from './types'

export function legalText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function normalizeLegalOperator(operator?: Partial<LegalOperator> | null): LegalOperator {
  const source = operator ?? {}
  return {
    name: legalText(source.name),
    street: legalText(source.street),
    postalCode: legalText(source.postalCode),
    city: legalText(source.city),
    country: legalText(source.country),
    email: legalText(source.email),
    phone: legalText(source.phone),
    vatId: legalText(source.vatId),
  }
}

/**
 * THE ONE PLACE to enter the operator's details (#248). Herbful is operated
 * by a natural person (Einzelunternehmen), so § 5 DDG requires full name,
 * a summonable postal address, a direct email address and — by current
 * case law — a phone number. A USt-IdNr. is only required if one exists.
 *
 * While any required field is empty, the Impressum renders a visible
 * "details are being completed" note instead of pretending to be complete
 * (see isOperatorComplete). Never put a pseudonym or a PO box here.
 */
export const LEGAL_OPERATOR: LegalOperator = {
  name: '',
  street: '',
  postalCode: '',
  city: '',
  country: 'Deutschland',
  email: '',
  phone: '',
  vatId: '',
}

const REQUIRED: Array<keyof LegalOperator> = ['name', 'street', 'postalCode', 'city', 'country', 'email', 'phone']

/** True once every field § 5 DDG requires for a natural person is filled in. */
export function isOperatorComplete(operator: LegalOperator | Partial<LegalOperator> | null | undefined): boolean {
  const safe = normalizeLegalOperator(operator)
  return REQUIRED.every((field) => legalText(safe[field]).trim() !== '')
}
