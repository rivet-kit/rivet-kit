import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LegalDocument from '../../components/LegalDocument.vue'
import type { LegalOperator } from '../../legal'

const OPERATOR: LegalOperator = {
  name: 'Erika Mustermann',
  street: 'Musterstraße 1',
  postalCode: '12345',
  city: 'Musterstadt',
  country: 'Deutschland',
  email: 'kontakt@example.org',
  phone: '+49 30 123456',
  vatId: '',
}

describe('LegalDocument', () => {
  it('renders title, sections, lists and address blocks', () => {
    const wrapper = mount(LegalDocument, { props: { kind: 'privacy', locale: 'de', operator: OPERATOR } })
    expect(wrapper.find('h1').text()).toBe('Datenschutzerklärung')
    expect(wrapper.findAll('h2').length).toBeGreaterThan(10)
    expect(wrapper.find('address').text()).toContain('Erika Mustermann')
    expect(wrapper.find('ul li').exists()).toBe(true)
    expect(wrapper.find('.hf-legal__notice').exists()).toBe(false)
    expect(wrapper.find('.hf-legal__incomplete').exists()).toBe(false)
  })

  it('shows the translation notice and the incomplete-details note', () => {
    const wrapper = mount(LegalDocument, { props: { kind: 'imprint', locale: 'en', operator: { ...OPERATOR, email: '' } } })
    expect(wrapper.find('.hf-legal__notice').text()).toContain('German version')
    expect(wrapper.find('[role="status"]').text()).toBe('The provider details are currently being completed.')
  })

  it('defaults to the shared operator config', () => {
    const wrapper = mount(LegalDocument, { props: { kind: 'terms', locale: 'fr' } })
    expect(wrapper.find('h1').text()).toBe('Conditions d’utilisation')
  })
})
