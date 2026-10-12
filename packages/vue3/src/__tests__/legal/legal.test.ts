import { describe, it, expect } from 'vitest'
import {
  getLegalDocument,
  isLegalLocale,
  isOperatorComplete,
  LEGAL_OPERATOR,
  type LegalOperator,
  type LegalPageKind,
} from '../../legal'

const COMPLETE: LegalOperator = {
  name: 'Erika Mustermann',
  street: 'Musterstraße 1',
  postalCode: '12345',
  city: 'Musterstadt',
  country: 'Deutschland',
  email: 'kontakt@example.org',
  phone: '+49 30 123456',
  vatId: '',
}

const KINDS: LegalPageKind[] = ['imprint', 'privacy', 'terms']
const allText = (doc: ReturnType<typeof getLegalDocument>) =>
  doc.sections
    .flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => (b.kind === 'p' ? [b.text] : b.kind === 'list' ? b.items : b.lines))])
    .join('\n')

describe('legal texts', () => {
  it.each(KINDS)('%s: every translation mirrors the binding German structure', (kind) => {
    const shape = (locale: string) =>
      getLegalDocument(kind, locale, COMPLETE).sections.map((s) => s.blocks.map((b) => (b.kind === 'list' ? `list${b.items.length}` : b.kind)))
    expect(shape('en')).toEqual(shape('de'))
    expect(shape('fr')).toEqual(shape('de'))
  })

  it('marks only the translations as non-binding', () => {
    expect(getLegalDocument('terms', 'de', COMPLETE).notice).toBeUndefined()
    expect(getLegalDocument('terms', 'en', COMPLETE).notice).toMatch(/German version is legally binding/)
    expect(getLegalDocument('terms', 'fr', COMPLETE).notice).toMatch(/version allemande fait foi/)
  })

  it('falls back to the binding German text for any other locale', () => {
    expect(getLegalDocument('privacy', 'es', COMPLETE).title).toBe('Datenschutzerklärung')
  })

  it('puts the operator into the imprint, privacy controller and terms', () => {
    const imprint = allText(getLegalDocument('imprint', 'de', COMPLETE))
    expect(imprint).toContain('Erika Mustermann')
    expect(imprint).toContain('12345 Musterstadt')
    expect(imprint).toContain('Telefon: +49 30 123456')
    expect(imprint).toContain('E-Mail: kontakt@example.org')
    expect(allText(getLegalDocument('privacy', 'en', COMPLETE))).toContain('Email: kontakt@example.org')
    expect(allText(getLegalDocument('terms', 'fr', COMPLETE))).toContain('exploités par Erika Mustermann')
  })

  it('never links the EU ODR platform, which was shut down on 20 July 2025', () => {
    for (const kind of KINDS) for (const lang of ['de', 'en', 'fr']) {
      expect(allText(getLegalDocument(kind, lang, COMPLETE))).not.toMatch(/ec\.europa\.eu\/consumers\/odr|OS-Plattform/)
    }
  })

  it.each(['de', 'en', 'fr'])('%s: adds the VAT ID section only when one is configured', (lang) => {
    const without = getLegalDocument('imprint', lang, COMPLETE).sections.length
    const withVat = getLegalDocument('imprint', lang, { ...COMPLETE, vatId: 'DE123456789' })
    expect(withVat.sections.length).toBe(without + 1)
    expect(allText(withVat)).toContain('DE123456789')
  })

  it.each(['de', 'en', 'fr'])('%s: names the operator generically in the terms until it is configured', (lang) => {
    const text = allText(getLegalDocument('terms', lang, { ...COMPLETE, name: ' ' }))
    expect(text).toMatch(/Impressum|legal notice|mentions légales/)
  })

  it('flags incomplete operator details instead of presenting them as complete', () => {
    expect(isOperatorComplete(COMPLETE)).toBe(true)
    expect(isOperatorComplete({ ...COMPLETE, phone: '' })).toBe(false)
    expect(getLegalDocument('imprint', 'de', COMPLETE).incompleteNote).toBeUndefined()
    const pending = getLegalDocument('imprint', 'de', { ...COMPLETE, street: '' })
    expect(pending.incompleteNote).toBe('Die Anbieterangaben werden derzeit vervollständigt.')
    expect(allText(pending)).not.toContain('undefined')
    // Nothing filled in yet: no bare "Kontakt" heading over an empty block.
    const empty = getLegalDocument('imprint', 'de', { ...COMPLETE, name: '', street: '', postalCode: '', city: '', country: '', email: '', phone: '' })
    expect(empty.sections.map((s) => s.heading)).not.toContain('Kontakt')
  })

  it('handles partially filled operator objects without crashing', () => {
    const partial = {
      name: 'Erika Mustermann',
      street: undefined,
      postalCode: '12345',
      city: 'Musterstadt',
      country: 'Deutschland',
      email: 'kontakt@example.org',
      phone: '',
      vatId: '',
    }

    expect(() => getLegalDocument('imprint', 'de', partial)).not.toThrow()
    const doc = getLegalDocument('imprint', 'de', partial)
    expect(doc.incompleteNote).toBe('Die Anbieterangaben werden derzeit vervollständigt.')
    expect(allText(doc)).toContain('Erika Mustermann')
  })

  it('uses the shared operator config by default', () => {
    expect(getLegalDocument('imprint', 'en').incompleteNote !== undefined).toBe(!isOperatorComplete(LEGAL_OPERATOR))
  })

  it('recognises only the supported locales', () => {
    expect(isLegalLocale('fr')).toBe(true)
    expect(isLegalLocale('it')).toBe(false)
    expect(isLegalLocale(undefined)).toBe(false)
  })
})
