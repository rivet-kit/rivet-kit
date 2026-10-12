import { buildEnglish } from './en'
import { buildFrench } from './fr'
import { buildGerman } from './de'
import { isOperatorComplete, LEGAL_OPERATOR, normalizeLegalOperator } from './operator'
import type { LegalDocument, LegalLocale, LegalOperator, LegalPageKind } from './types'

export type { LegalBlock, LegalDocument, LegalLocale, LegalOperator, LegalPageKind, LegalSection } from './types'
export { LEGAL_OPERATOR, isOperatorComplete, normalizeLegalOperator } from './operator'

const BUILDERS = { de: buildGerman, en: buildEnglish, fr: buildFrench } as const

/** Shown while operator.ts is incomplete — never present a partial Impressum as complete. */
const INCOMPLETE_NOTE: Record<LegalLocale, string> = {
  de: 'Die Anbieterangaben werden derzeit vervollständigt.',
  en: 'The provider details are currently being completed.',
  fr: 'Les informations sur l’exploitant sont en cours de finalisation.',
}

export function isLegalLocale(value: unknown): value is LegalLocale {
  return value === 'de' || value === 'en' || value === 'fr'
}

/**
 * The legal page in the requested language (German for anything else —
 * German is the binding version). `incompleteNote` is set while the
 * operator's § 5 DDG details are missing.
 */
export function getLegalDocument(
  kind: LegalPageKind,
  locale: string,
  operator: LegalOperator | Partial<LegalOperator> | null | undefined = LEGAL_OPERATOR,
): LegalDocument & { incompleteNote?: string } {
  const safeOperator = normalizeLegalOperator(operator)
  const lang: LegalLocale = isLegalLocale(locale) ? locale : 'de'
  const built = BUILDERS[lang](kind, safeOperator)
  // Drop address blocks with nothing filled in yet, and sections left empty.
  const sections = built.sections
    .map((section) => ({ ...section, blocks: section.blocks.filter((b) => b.kind !== 'address' || b.lines.length > 0) }))
    .filter((section) => section.blocks.length > 0)
  const doc = { ...built, sections }
  return isOperatorComplete(safeOperator) ? doc : { ...doc, incompleteNote: INCOMPLETE_NOTE[lang] }
}
