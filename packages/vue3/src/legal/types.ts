/**
 * Shared legal texts (Impressum, Datenschutzerklärung, Nutzungsbedingungen)
 * rendered identically by apps/marketing and apps/matrix-app (#248).
 */

export type LegalPageKind = 'imprint' | 'privacy' | 'terms'
export type LegalLocale = 'de' | 'en' | 'fr'

/** The natural person operating Herbful (Einzelunternehmen) — see operator.ts. */
export interface LegalOperator {
  /** Full legal name — no pseudonym (§ 5 Abs. 1 Nr. 1 DDG). */
  name: string
  /** Street and house number of a summonable address — no PO box. */
  street: string
  postalCode: string
  city: string
  country: string
  /** Directly reachable email address — a contact form alone is not enough. */
  email: string
  phone: string
  /** USt-IdNr. — only if one has been issued; leave empty otherwise. */
  vatId: string
}

export type LegalBlock =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  /** Postal/contact lines rendered as an address block. */
  | { kind: 'address'; lines: string[] }

export interface LegalSection {
  heading: string
  blocks: LegalBlock[]
}

export interface LegalDocument {
  title: string
  /** "Stand: …" line. */
  updated: string
  /** Shown above the sections, e.g. "the German version is binding". */
  notice?: string
  sections: LegalSection[]
}
