import type { LegalDocument, LegalOperator, LegalPageKind } from './types'
import { legalText } from './operator'
import { operatorAddressLines, operatorContactLines, UPDATED } from './shared'

/* Convenience translation of de.ts (#248) — keep both in step. */

const NOTICE = 'This is a convenience translation. Only the German version is legally binding.'

function imprint(op: LegalOperator): LegalDocument {
  return {
    title: 'Legal notice (Impressum)',
    updated: `Last updated: ${UPDATED.en}`,
    notice: NOTICE,
    sections: [
      { heading: 'Information pursuant to § 5 DDG (German Digital Services Act)', blocks: [{ kind: 'address', lines: operatorAddressLines(op) }] },
      { heading: 'Contact', blocks: [{ kind: 'address', lines: operatorContactLines(op, { phone: 'Phone', email: 'Email' }) }] },
      ...(legalText(op.vatId)
        ? [{ heading: 'VAT identification number', blocks: [{ kind: 'p' as const, text: `VAT ID pursuant to § 27a of the German VAT Act: ${legalText(op.vatId)}` }] }]
        : []),
      { heading: 'Responsible for content pursuant to § 18(2) MStV', blocks: [{ kind: 'address', lines: operatorAddressLines(op) }] },
      {
        heading: 'Consumer dispute resolution',
        blocks: [{ kind: 'p', text: 'We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.' }],
      },
      {
        heading: 'Liability for content',
        blocks: [
          {
            kind: 'p',
            text: 'Herbful’s content is prepared with the greatest possible care. It is provided for general information and education only and does not replace medical, pharmaceutical or legal advice. Despite careful review, we cannot guarantee that it is correct, complete or up to date. As a service provider we are responsible for our own content under general law; for third-party information we transmit or store, the liability exemptions of Articles 4 to 6 of Regulation (EU) 2022/2065 (Digital Services Act) apply.',
          },
        ],
      },
      {
        heading: 'Liability for links',
        blocks: [
          {
            kind: 'p',
            text: 'Herbful contains links to third-party websites whose content we do not control; their respective providers are always responsible for it. No legal violations were apparent when the links were set; if we become aware of any, we will remove the link without delay.',
          },
        ],
      },
    ],
  }
}

function privacy(op: LegalOperator): LegalDocument {
  return {
    title: 'Privacy policy',
    updated: `Last updated: ${UPDATED.en}`,
    notice: NOTICE,
    sections: [
      {
        heading: '1. Controller',
        blocks: [
          { kind: 'p', text: 'The controller for data processing on herbful.org, app.herbful.org and the associated interfaces ("Herbful") is:' },
          { kind: 'address', lines: [...operatorAddressLines(op), ...operatorContactLines(op, { phone: 'Phone', email: 'Email' })] },
          { kind: 'p', text: 'No data protection officer has been appointed, as the legal requirements for one are not met. Please send any data protection questions to the email address above.' },
        ],
      },
      {
        heading: '2. Overview',
        blocks: [
          { kind: 'p', text: 'We process personal data only where this is necessary to operate Herbful, where you have consented, or where the law permits it. Herbful does not use cookies for advertising or tracking and does not share data with third parties for advertising. We do not sell personal data.' },
        ],
      },
      {
        heading: '3. Hosting and server log files',
        blocks: [
          { kind: 'p', text: 'The app (app.herbful.org) and our interfaces run on servers of Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Germany, in data centres within the European Union, under a data processing agreement pursuant to Art. 28 GDPR.' },
          { kind: 'p', text: 'The information site herbful.org is served via GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. GitHub processes your IP address and technical connection data to deliver the site. GitHub is certified under the EU-U.S. Data Privacy Framework; transfers to the USA rely on the European Commission’s adequacy decision (Art. 45 GDPR).' },
          { kind: 'p', text: 'Every request involves technically necessary data:' },
          { kind: 'list', items: ['IP address of the requesting device', 'date and time of access', 'requested address (URL) and HTTP status code', 'amount of data transferred and response time', 'browser type and operating system (user agent)'] },
          { kind: 'p', text: 'We need this data to deliver Herbful, keep it secure and stable, and prevent abuse (for example by limiting requests per IP address). The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is secure, working operation. Server log files are deleted after 14 days at the latest unless needed longer to investigate a specific security incident.' },
        ],
      },
      {
        heading: '4. Storage on your device',
        blocks: [
          { kind: 'p', text: 'Herbful does not set cookies. In your browser’s local storage (localStorage/sessionStorage) we only keep information that is strictly necessary for the functions you use:' },
          { kind: 'list', items: ['your chosen language and appearance (light/dark)', 'your confirmation of the informational-use notice', 'your session’s sign-in data (access token) while you are signed in', 'cached herb data so the app loads faster and works offline'] },
          { kind: 'p', text: 'The legal basis is § 25(2) no. 2 TDDDG (strictly necessary) together with Art. 6(1)(b) or (f) GDPR. You can delete this data at any time in your browser settings.' },
        ],
      },
      {
        heading: '5. Audience measurement with Umami',
        blocks: [
          { kind: 'p', text: 'To understand which pages are used, we use the privacy-friendly analytics software Umami. Umami sets no cookies, stores nothing on your device and does not store full IP addresses; visits are counted anonymously and cannot be traced to a person. It records the page viewed, referring page, browser, operating system, device type, screen size, language and the country derived from the IP address.' },
          { kind: 'p', text: 'Our Umami instance is operated with Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, which processes your IP address to deliver it. Vercel is certified under the EU-U.S. Data Privacy Framework (Art. 45 GDPR), and a data processing agreement with Vercel is in place.' },
          { kind: 'p', text: 'The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is improving our service using anonymous usage statistics. You can opt out by enabling "Do Not Track" in your browser or using a content blocker.' },
        ],
      },
      {
        heading: '6. User account and sign-in',
        blocks: [
          { kind: 'p', text: 'Using the app requires a user account. Sign-in is handled by our self-operated identity service (Zitadel) on our own servers. We process your email address, your name or display name, your password (only as a cryptographic hash), and the times of registration and sign-in.' },
          { kind: 'p', text: 'The legal basis is Art. 6(1)(b) GDPR (performance of the user agreement). The data is kept as long as your account exists and is deleted when the account is deleted, unless statutory retention obligations apply.' },
        ],
      },
      {
        heading: '7. Your content in the app',
        blocks: [
          { kind: 'p', text: 'When you save favourites, logbook entries, temperature presets, recipes or profile details, we process this content to make it available to you across devices. We also store which version of the informational-use notice you confirmed. The legal basis is Art. 6(1)(b) GDPR.' },
          { kind: 'p', text: 'Logbook entries are free text. If you record information about your health in them, we process it solely to show it back to you, based on the explicit consent you give by entering it voluntarily (Art. 9(2)(a) GDPR). We do not analyse or share this content. You can delete individual entries at any time and thereby withdraw your consent for them.' },
          { kind: 'p', text: 'Your content is kept until you delete it or your account is deleted.' },
        ],
      },
      {
        heading: '8. Premium subscription and payment',
        blocks: [
          { kind: 'p', text: 'Premium subscriptions are handled by Polar Software, Inc. (polar.sh, USA) as merchant of record: Polar is your contracting party for the purchase, processes the payment, remits taxes and is independently responsible for the data processed in doing so (e.g. payment and billing data). Polar’s privacy policy applies (polar.sh/legal/privacy).' },
          { kind: 'p', text: 'From Polar we receive only what we need to unlock Premium: your customer and subscription identifiers, subscription status and period, and the email address stored with Polar. We never receive payment details such as card numbers. The legal basis is Art. 6(1)(b) GDPR; the transfer to the USA is necessary to perform the contract you requested (Art. 49(1)(b) GDPR). Data relevant under tax and commercial law is kept for as long as the law requires (up to ten years).' },
        ],
      },
      {
        heading: '9. Newsletter and launch updates',
        blocks: [
          { kind: 'p', text: 'If you sign up on herbful.org for our newsletter or for launch news, we store your email address, chosen language, where you signed up and when. The legal basis is your consent (Art. 6(1)(a) GDPR). Before the first mailing we ask you by email to confirm your sign-up (double opt-in). You can withdraw your consent at any time with effect for the future — via the unsubscribe link in every email or by writing to us — after which we delete your address.' },
        ],
      },
      {
        heading: '10. Grower applications and the grower portal',
        blocks: [
          { kind: 'p', text: 'If you apply as a herb grower, we process the details you enter in the form (name, email address, region, herbs grown, operation size, cultivation method and your message) to review your application and contact you. The legal basis is Art. 6(1)(b) GDPR (pre-contractual steps) and the consent you give in the form (Art. 6(1)(a) GDPR). We delete rejected applications no later than six months after the decision.' },
          { kind: 'p', text: 'Approved growers use the grower portal, where we process the profile, listing, order and team data needed for our cooperation (Art. 6(1)(b) GDPR).' },
        ],
      },
      {
        heading: '11. Developer API keys',
        blocks: [
          { kind: 'p', text: 'If you create an API key for our public herb API, we store the key only as a hash, together with your account identifier, chosen tier and usage counters to enforce request limits (Art. 6(1)(b) GDPR).' },
        ],
      },
      {
        heading: '12. Contact by email',
        blocks: [
          { kind: 'p', text: 'If you email us, we process your details to answer your request (Art. 6(1)(b) or (f) GDPR) and delete them once they are no longer needed for that purpose and no retention obligations apply.' },
        ],
      },
      {
        heading: '13. Recipients',
        blocks: [
          { kind: 'p', text: 'Your data is received only by the service providers named above (Hetzner, GitHub, Vercel) when acting for us, and by Polar as an independent controller for payments. Data is passed to authorities only where we are legally obliged to do so. No automated decision-making, including profiling (Art. 22 GDPR), takes place.' },
        ],
      },
      {
        heading: '14. Your rights',
        blocks: [
          { kind: 'p', text: 'You have the following rights regarding your personal data:' },
          { kind: 'list', items: ['access (Art. 15 GDPR)', 'rectification (Art. 16 GDPR)', 'erasure (Art. 17 GDPR) — including deleting your account entirely; an informal email to us is enough', 'restriction of processing (Art. 18 GDPR)', 'data portability (Art. 20 GDPR)', 'withdrawal of consent with effect for the future (Art. 7(3) GDPR)'] },
          { kind: 'p', text: 'Right to object (Art. 21 GDPR): where we process data based on Art. 6(1)(f) GDPR, you may object at any time on grounds relating to your particular situation. We will then stop processing unless we can demonstrate compelling legitimate grounds.' },
          { kind: 'p', text: 'You also have the right to lodge a complaint with a data protection supervisory authority, in particular in the member state of your residence or of the alleged infringement (Art. 77 GDPR).' },
        ],
      },
      {
        heading: '15. Changes',
        blocks: [{ kind: 'p', text: 'We update this privacy policy when Herbful or the law changes. The version published here applies.' }],
      },
    ],
  }
}

function terms(op: LegalOperator): LegalDocument {
  const operatorName = legalText(op.name) || 'the operator named in the legal notice'
  return {
    title: 'Terms of use',
    updated: `Last updated: ${UPDATED.en}`,
    notice: NOTICE,
    sections: [
      {
        heading: '§ 1 Scope and provider',
        blocks: [
          { kind: 'p', text: `These terms govern the use of the website herbful.org, the app app.herbful.org and the associated interfaces (together "Herbful"), operated by ${operatorName} ("we"). Full provider details are in the legal notice. Users’ own terms do not apply.` },
        ],
      },
      {
        heading: '§ 2 What Herbful is — and is not',
        blocks: [
          { kind: 'p', text: 'Herbful is a purely informational and educational service — comparable to a reference work. It presents information about herbs, their constituents and their properties, and about methods of extracting them.' },
          { kind: 'list', items: ['We do not sell, ship, broker or supply any herbs, plants or substances.', 'We give no usage, dosage or consumption recommendations and no medical, pharmaceutical or legal advice. The content does not replace the advice of doctors, pharmacists or lawyers.', 'Temperatures, constituents and effects are reference information from the literature. It may be incomplete, and effects can vary greatly between individuals.'] },
        ],
      },
      {
        heading: '§ 3 Personal responsibility and the law',
        blocks: [
          { kind: 'p', text: 'You alone decide, on your own responsibility, what you do with the information. Possessing, growing, acquiring and consuming certain plants — cannabis in particular — is regulated differently from country to country and may be prohibited or a criminal offence. It is your responsibility to know and comply with the laws that apply to you. Showing a plant on Herbful is neither an invitation to acquire or consume it nor a statement that doing so is lawful.' },
          { kind: 'p', text: 'You explicitly confirm this notice before first using the app.' },
        ],
      },
      {
        heading: '§ 4 User account',
        blocks: [
          { kind: 'p', text: 'The app requires a free user account. Only adults with full legal capacity may create one. Your details must be accurate, and you must keep your credentials secret. Each person may hold only one account.' },
          { kind: 'p', text: 'Registering creates a free user agreement of indefinite duration. You may end it at any time without notice by asking us by email to delete your account. We may terminate it with two weeks’ notice; the right to terminate for good cause, for example serious breaches of these terms, is unaffected.' },
        ],
      },
      {
        heading: '§ 5 Premium subscription',
        blocks: [
          { kind: 'p', text: 'Additional features are available as a paid Premium subscription, purchased through Polar Software, Inc. (polar.sh) as merchant of record. Polar is your contracting party for purchase, payment, invoicing and refunds; Polar’s buyer terms, shown to you before purchase, apply in addition. We provide the Premium features once payment has succeeded.' },
          { kind: 'p', text: 'Price, term and billing period are shown before you complete the purchase. The subscription renews for the chosen period until cancelled. You can cancel at any time, effective at the end of the current billing period — directly in the app via "Manage Subscription" or through Polar’s cancellation flow.' },
          { kind: 'p', text: 'Your statutory consumer rights, including any right of withdrawal, remain unaffected; Polar provides the withdrawal information during checkout.' },
        ],
      },
      {
        heading: '§ 6 User obligations',
        blocks: [
          { kind: 'p', text: 'When using Herbful you must not:' },
          { kind: 'list', items: ['use Herbful for unlawful purposes or encourage others to do so', 'extract the content automatically at scale (scraping) — the developer API and its tier limits exist for machine access', 'circumvent security measures, overload the systems or introduce malware', 'store or share content that infringes the rights of others'] },
        ],
      },
      {
        heading: '§ 7 Your content',
        blocks: [{ kind: 'p', text: 'Your logbook entries, favourites, presets and recipes belong to you and are private. You grant us only the rights needed to store them and show them to you.' }],
      },
      {
        heading: '§ 8 Availability and changes to the service',
        blocks: [
          { kind: 'p', text: 'We aim for uninterrupted availability but do not owe it for the free service. Maintenance, security measures or faults may cause interruptions. We may develop Herbful further and change features; paid Premium features are not removed during a running billing period without equivalent replacement.' },
        ],
      },
      {
        heading: '§ 9 Liability',
        blocks: [
          { kind: 'p', text: 'We are liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act, and to the extent of any guarantee given.' },
          { kind: 'p', text: 'For slightly negligent breach of an essential contractual obligation — one whose fulfilment makes proper performance of the contract possible in the first place and on which you may regularly rely — our liability is limited to the foreseeable damage typical for the contract. Liability for slight negligence is otherwise excluded.' },
          { kind: 'p', text: 'For consequences of your own application of information from Herbful (§ 3), we are liable only under the preceding paragraphs.' },
        ],
      },
      {
        heading: '§ 10 Rights in content',
        blocks: [
          { kind: 'p', text: 'Herbful’s texts, graphics, data preparation and software are protected by copyright. You may use them for private, non-commercial purposes. Any further reproduction or distribution requires our prior consent unless permitted by law.' },
        ],
      },
      {
        heading: '§ 11 Changes to these terms',
        blocks: [
          { kind: 'p', text: 'We may amend these terms with effect for the future where new features, legal changes or comparable objective reasons require it. We notify registered users at least six weeks before changes take effect. If you do not object within that period, the changes are deemed accepted; the notice will point this out separately. If you object, either party may end the agreement.' },
        ],
      },
      {
        heading: '§ 12 Final provisions',
        blocks: [
          { kind: 'p', text: 'German law applies, excluding the UN Convention on Contracts for the International Sale of Goods. If you are a consumer habitually resident in another country, the mandatory consumer protection rules of that country remain unaffected.' },
          { kind: 'p', text: 'We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.' },
          { kind: 'p', text: 'Should any provision of these terms be invalid, the validity of the remaining provisions is unaffected.' },
        ],
      },
    ],
  }
}

export function buildEnglish(kind: LegalPageKind, op: LegalOperator): LegalDocument {
  if (kind === 'imprint') return imprint(op)
  if (kind === 'privacy') return privacy(op)
  return terms(op)
}
