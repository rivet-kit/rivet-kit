import type { LegalDocument, LegalOperator, LegalPageKind } from './types'
import { legalText } from './operator'
import { operatorAddressLines, operatorContactLines, UPDATED } from './shared'

/*
 * Verbindliche deutsche Fassung (#248). Grundlage: §§ 5, 6 DDG, § 18 Abs. 2
 * MStV, § 36 VSBG, Art. 13/14 DSGVO, § 25 TDDDG — und eine Bestandsaufnahme
 * dessen, was apps/marketing, apps/matrix-app, apps/api und
 * apps/user-service tatsächlich verarbeiten. Ändert sich ein Dienst
 * (Hosting, Analyse, Zahlung), muss dieser Text mitgeändert werden.
 */

function imprint(op: LegalOperator): LegalDocument {
  return {
    title: 'Impressum',
    updated: `Stand: ${UPDATED.de}`,
    sections: [
      {
        heading: 'Angaben gemäß § 5 DDG',
        blocks: [{ kind: 'address', lines: operatorAddressLines(op) }],
      },
      {
        heading: 'Kontakt',
        blocks: [{ kind: 'address', lines: operatorContactLines(op, { phone: 'Telefon', email: 'E-Mail' }) }],
      },
      ...(legalText(op.vatId)
        ? [
            {
              heading: 'Umsatzsteuer-Identifikationsnummer',
              blocks: [
                { kind: 'p' as const, text: `Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${legalText(op.vatId)}` },
              ],
            },
          ]
        : []),
      {
        heading: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        blocks: [{ kind: 'address', lines: operatorAddressLines(op) }],
      },
      {
        heading: 'Verbraucherstreitbeilegung',
        blocks: [
          {
            kind: 'p',
            text: 'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          },
        ],
      },
      {
        heading: 'Haftung für Inhalte',
        blocks: [
          {
            kind: 'p',
            text: 'Die Inhalte von Herbful werden mit größtmöglicher Sorgfalt erstellt. Sie dienen ausschließlich der allgemeinen Information und Bildung und ersetzen keine medizinische, pharmazeutische oder rechtliche Beratung. Für Richtigkeit, Vollständigkeit und Aktualität können wir trotz sorgfältiger Prüfung keine Gewähr übernehmen. Als Diensteanbieter sind wir für eigene Inhalte nach den allgemeinen Gesetzen verantwortlich; für fremde Informationen, die wir übermitteln oder speichern, gelten die Haftungsprivilegien der Art. 4 bis 6 der Verordnung (EU) 2022/2065 (Digital Services Act).',
          },
        ],
      },
      {
        heading: 'Haftung für Links',
        blocks: [
          {
            kind: 'p',
            text: 'Herbful enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für diese Inhalte ist stets der jeweilige Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar; werden uns solche bekannt, entfernen wir den betreffenden Link umgehend.',
          },
        ],
      },
    ],
  }
}

function privacy(op: LegalOperator): LegalDocument {
  return {
    title: 'Datenschutzerklärung',
    updated: `Stand: ${UPDATED.de}`,
    sections: [
      {
        heading: '1. Verantwortlicher',
        blocks: [
          { kind: 'p', text: 'Verantwortlich für die Datenverarbeitung auf herbful.org, app.herbful.org und den zugehörigen Schnittstellen (im Folgenden „Herbful") ist:' },
          { kind: 'address', lines: [...operatorAddressLines(op), ...operatorContactLines(op, { phone: 'Telefon', email: 'E-Mail' })] },
          { kind: 'p', text: 'Ein Datenschutzbeauftragter ist nicht bestellt, da die gesetzlichen Voraussetzungen hierfür nicht vorliegen. Bei Fragen zum Datenschutz wenden Sie sich bitte an die oben genannte E-Mail-Adresse.' },
        ],
      },
      {
        heading: '2. Überblick',
        blocks: [
          { kind: 'p', text: 'Wir verarbeiten personenbezogene Daten nur, soweit dies für den Betrieb von Herbful erforderlich ist, Sie eingewilligt haben oder ein Gesetz es erlaubt. Herbful setzt keine Cookies zu Werbe- oder Trackingzwecken ein und gibt keine Daten zu Werbezwecken an Dritte weiter. Wir verkaufen keine personenbezogenen Daten.' },
        ],
      },
      {
        heading: '3. Hosting und Server-Logdateien',
        blocks: [
          { kind: 'p', text: 'Die Anwendung (app.herbful.org) und unsere Schnittstellen werden auf Servern der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Deutschland, in Rechenzentren in der Europäischen Union betrieben. Mit Hetzner besteht ein Vertrag über die Auftragsverarbeitung nach Art. 28 DSGVO.' },
          { kind: 'p', text: 'Die Informationsseite herbful.org wird über GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Dabei verarbeitet GitHub Ihre IP-Adresse und technische Verbindungsdaten, um die Seite auszuliefern. GitHub ist unter dem EU-US Data Privacy Framework zertifiziert; die Übermittlung in die USA stützt sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).' },
          { kind: 'p', text: 'Bei jedem Aufruf werden technisch notwendige Daten verarbeitet:' },
          { kind: 'list', items: ['IP-Adresse des anfragenden Geräts', 'Datum und Uhrzeit des Zugriffs', 'aufgerufene Adresse (URL) und HTTP-Statuscode', 'übertragene Datenmenge und Antwortzeit', 'Browser-Typ und Betriebssystem (User-Agent)'] },
          { kind: 'p', text: 'Diese Daten benötigen wir, um Herbful auszuliefern, die Sicherheit und Stabilität zu gewährleisten und Missbrauch abzuwehren (etwa durch eine Begrenzung der Anfragen pro IP-Adresse). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt im sicheren und funktionsfähigen Betrieb. Server-Logdateien werden spätestens nach 14 Tagen gelöscht, sofern sie nicht zur Aufklärung eines konkreten Sicherheitsvorfalls länger benötigt werden.' },
        ],
      },
      {
        heading: '4. Speicherung auf Ihrem Gerät',
        blocks: [
          { kind: 'p', text: 'Herbful setzt keine Cookies. Im lokalen Speicher Ihres Browsers (localStorage/sessionStorage) legen wir ausschließlich Informationen ab, die für die von Ihnen gewünschten Funktionen unbedingt erforderlich sind:' },
          { kind: 'list', items: ['gewählte Sprache und Darstellung (hell/dunkel)', 'Bestätigung des Hinweises zur rein informativen Nutzung', 'Anmeldedaten Ihrer Sitzung (Zugriffstoken), solange Sie angemeldet sind', 'zwischengespeicherte Kräuterdaten, damit die App schneller lädt und offline funktioniert'] },
          { kind: 'p', text: 'Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG (unbedingt erforderlich) in Verbindung mit Art. 6 Abs. 1 lit. b bzw. f DSGVO. Sie können diese Daten jederzeit über die Einstellungen Ihres Browsers löschen.' },
        ],
      },
      {
        heading: '5. Reichweitenmessung mit Umami',
        blocks: [
          { kind: 'p', text: 'Um zu verstehen, welche Seiten genutzt werden, verwenden wir die datenschutzfreundliche Analysesoftware Umami. Umami setzt keine Cookies, legt nichts auf Ihrem Gerät ab und speichert keine vollständigen IP-Adressen; Besuche werden anonymisiert gezählt und lassen sich keiner Person zuordnen. Erfasst werden aufgerufene Seite, verweisende Seite, Browser, Betriebssystem, Gerätetyp, Bildschirmgröße, Sprache und das aus der IP-Adresse abgeleitete Land.' },
          { kind: 'p', text: 'Unsere Umami-Instanz wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, betrieben, die dabei Ihre IP-Adresse zur Auslieferung verarbeitet. Vercel ist unter dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO); mit Vercel besteht ein Vertrag zur Auftragsverarbeitung.' },
          { kind: 'p', text: 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist die Verbesserung unseres Angebots anhand anonymer Nutzungsstatistiken. Sie können der Erfassung widersprechen, indem Sie in Ihrem Browser „Do Not Track" aktivieren oder einen Inhaltsblocker verwenden.' },
        ],
      },
      {
        heading: '6. Benutzerkonto und Anmeldung',
        blocks: [
          { kind: 'p', text: 'Für die Nutzung der App legen Sie ein Benutzerkonto an. Die Anmeldung erfolgt über unseren selbst betriebenen Anmeldedienst (Zitadel) auf unseren eigenen Servern. Dabei verarbeiten wir Ihre E-Mail-Adresse, Ihren Namen bzw. Anzeigenamen, Ihr Passwort (nur als kryptografischer Hash) sowie Zeitpunkte von Registrierung und Anmeldung.' },
          { kind: 'p', text: 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung des Nutzungsvertrags). Die Daten werden gespeichert, solange Ihr Konto besteht, und nach Löschung des Kontos gelöscht, soweit keine gesetzlichen Aufbewahrungspflichten entgegenstehen.' },
        ],
      },
      {
        heading: '7. Ihre Inhalte in der App',
        blocks: [
          { kind: 'p', text: 'Wenn Sie Favoriten, Logbuch-Einträge, Temperatur-Presets, Rezepte oder Profilangaben speichern, verarbeiten wir diese Inhalte, um sie Ihnen geräteübergreifend bereitzustellen. Ebenso speichern wir, welche Version des Hinweises zur informativen Nutzung Sie bestätigt haben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.' },
          { kind: 'p', text: 'Logbuch-Einträge sind frei formulierbar. Halten Sie darin Angaben zu Ihrer Gesundheit fest, verarbeiten wir diese ausschließlich, um sie Ihnen anzuzeigen, auf Grundlage Ihrer ausdrücklichen Einwilligung, die Sie durch das freiwillige Eintragen erteilen (Art. 9 Abs. 2 lit. a DSGVO). Wir werten diese Inhalte nicht aus und geben sie nicht weiter. Sie können einzelne Einträge jederzeit selbst löschen und damit Ihre Einwilligung insoweit widerrufen.' },
          { kind: 'p', text: 'Ihre Inhalte bleiben gespeichert, bis Sie sie löschen oder Ihr Konto gelöscht wird.' },
        ],
      },
      {
        heading: '8. Premium-Abonnement und Zahlung',
        blocks: [
          { kind: 'p', text: 'Premium-Abonnements werden über Polar Software, Inc. (polar.sh, USA) abgewickelt. Polar tritt als Händler (Merchant of Record) auf: Polar ist Ihr Vertragspartner für den Kauf, wickelt die Zahlung ab, führt Steuern ab und ist für die dabei verarbeiteten Daten (z. B. Zahlungs- und Rechnungsdaten) eigenständig verantwortlich. Es gilt die Datenschutzerklärung von Polar (polar.sh/legal/privacy).' },
          { kind: 'p', text: 'Wir erhalten von Polar nur die Informationen, die wir zur Freischaltung benötigen: Ihre Kunden- und Abonnementkennung, den Abonnementstatus und -zeitraum sowie die bei Polar hinterlegte E-Mail-Adresse. Zahlungsdaten wie Kartennummern erhalten wir nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO; die Übermittlung in die USA ist zur Erfüllung des von Ihnen gewünschten Vertrags erforderlich (Art. 49 Abs. 1 lit. b DSGVO). Steuer- und handelsrechtlich relevante Daten bewahren wir so lange auf, wie es gesetzlich vorgeschrieben ist (bis zu zehn Jahre).' },
        ],
      },
      {
        heading: '9. Newsletter und Interessenbekundung',
        blocks: [
          { kind: 'p', text: 'Wenn Sie sich auf herbful.org für unseren Newsletter oder für Neuigkeiten zum Start eintragen, speichern wir Ihre E-Mail-Adresse, die gewählte Sprache, die Stelle der Anmeldung und den Zeitpunkt. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Vor dem ersten Versand bitten wir Sie per E-Mail, die Anmeldung zu bestätigen (Double-Opt-in). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen — über den Abmeldelink in jeder E-Mail oder per Nachricht an uns; danach löschen wir Ihre Adresse.' },
        ],
      },
      {
        heading: '10. Bewerbung als Erzeuger und Erzeugerportal',
        blocks: [
          { kind: 'p', text: 'Wenn Sie sich als Kräutererzeuger bewerben, verarbeiten wir die im Formular angegebenen Daten (Name, E-Mail-Adresse, Region, angebaute Kräuter, Betriebsgröße, Anbauweise und Ihre Nachricht), um Ihre Bewerbung zu prüfen und Sie zu kontaktieren. Rechtsgrundlage sind Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) und Ihre im Formular erteilte Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Abgelehnte Bewerbungen löschen wir spätestens sechs Monate nach der Entscheidung.' },
          { kind: 'p', text: 'Freigeschaltete Erzeuger nutzen das Erzeugerportal; dort verarbeiten wir die Profil-, Angebots-, Bestell- und Teamdaten, die zur Durchführung der Zusammenarbeit erforderlich sind (Art. 6 Abs. 1 lit. b DSGVO).' },
        ],
      },
      {
        heading: '11. Entwickler-Schnittstelle (API-Schlüssel)',
        blocks: [
          { kind: 'p', text: 'Wenn Sie einen API-Schlüssel für unsere öffentliche Kräuter-Schnittstelle anlegen, speichern wir den Schlüssel nur als Hash zusammen mit Ihrer Kontokennung, dem gewählten Tarif und Nutzungszählern zur Durchsetzung der Anfragegrenzen (Art. 6 Abs. 1 lit. b DSGVO).' },
        ],
      },
      {
        heading: '12. Kontakt per E-Mail',
        blocks: [
          { kind: 'p', text: 'Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO), und löschen sie, sobald sie hierfür nicht mehr erforderlich sind und keine Aufbewahrungspflichten bestehen.' },
        ],
      },
      {
        heading: '13. Empfänger',
        blocks: [
          { kind: 'p', text: 'Ihre Daten erhalten nur die oben genannten Dienstleister (Hetzner, GitHub, Vercel) im Rahmen ihrer Tätigkeit für uns sowie Polar als eigenständig Verantwortlicher für Zahlungen. Eine Weitergabe an Behörden erfolgt nur, wenn wir gesetzlich dazu verpflichtet sind. Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.' },
        ],
      },
      {
        heading: '14. Ihre Rechte',
        blocks: [
          { kind: 'p', text: 'Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:' },
          { kind: 'list', items: ['Auskunft (Art. 15 DSGVO)', 'Berichtigung (Art. 16 DSGVO)', 'Löschung (Art. 17 DSGVO) — auch die vollständige Löschung Ihres Kontos; eine formlose E-Mail an uns genügt', 'Einschränkung der Verarbeitung (Art. 18 DSGVO)', 'Datenübertragbarkeit (Art. 20 DSGVO)', 'Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)'] },
          { kind: 'p', text: 'Widerspruchsrecht (Art. 21 DSGVO): Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen.' },
          { kind: 'p', text: 'Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts oder des mutmaßlichen Verstoßes (Art. 77 DSGVO).' },
        ],
      },
      {
        heading: '15. Änderungen',
        blocks: [
          { kind: 'p', text: 'Wir passen diese Datenschutzerklärung an, wenn sich Herbful oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung.' },
        ],
      },
    ],
  }
}

function terms(op: LegalOperator): LegalDocument {
  const operatorName = legalText(op.name) || 'dem Betreiber laut Impressum'
  return {
    title: 'Nutzungsbedingungen',
    updated: `Stand: ${UPDATED.de}`,
    sections: [
      {
        heading: '§ 1 Geltungsbereich und Anbieter',
        blocks: [
          { kind: 'p', text: `Diese Nutzungsbedingungen gelten für die Nutzung der Website herbful.org, der App app.herbful.org und der zugehörigen Schnittstellen (zusammen „Herbful"), die von ${operatorName} (im Folgenden „wir") betrieben werden. Die vollständigen Anbieterangaben finden Sie im Impressum. Abweichende Bedingungen der Nutzer gelten nicht.` },
        ],
      },
      {
        heading: '§ 2 Was Herbful ist — und was nicht',
        blocks: [
          { kind: 'p', text: 'Herbful ist ein rein informativer und edukativer Dienst — vergleichbar mit einem Nachschlagewerk. Herbful stellt Informationen über Kräuter, ihre Inhaltsstoffe und deren Eigenschaften sowie über Methoden ihrer Extraktion dar.' },
          { kind: 'list', items: ['Wir verkaufen, versenden, vermitteln oder liefern keine Kräuter, Pflanzen oder Substanzen.', 'Wir geben keine Anwendungs-, Dosierungs- oder Konsumempfehlungen und keine medizinische, pharmazeutische oder rechtliche Beratung. Die Inhalte ersetzen nicht den Rat von Ärzten, Apothekern oder Rechtsanwälten.', 'Angaben zu Temperaturen, Inhaltsstoffen und Wirkungen sind Referenzinformationen aus der Literatur. Sie können unvollständig sein, und Wirkungen können individuell sehr unterschiedlich ausfallen.'] },
        ],
      },
      {
        heading: '§ 3 Eigenverantwortung und Rechtslage',
        blocks: [
          { kind: 'p', text: 'Sie entscheiden allein und in eigener Verantwortung, was Sie mit den Informationen tun. Besitz, Anbau, Erwerb und Konsum einzelner Pflanzen — insbesondere von Cannabis — sind je nach Land unterschiedlich geregelt und können verboten oder strafbar sein. Es liegt in Ihrer Verantwortung, die für Sie geltenden Gesetze zu kennen und einzuhalten. Die Darstellung einer Pflanze auf Herbful ist weder eine Aufforderung zu ihrem Erwerb oder Konsum noch eine Aussage über ihre Zulässigkeit.' },
          { kind: 'p', text: 'Vor der ersten Nutzung der App bestätigen Sie diesen Hinweis ausdrücklich.' },
        ],
      },
      {
        heading: '§ 4 Benutzerkonto',
        blocks: [
          { kind: 'p', text: 'Für die App ist ein kostenloses Benutzerkonto erforderlich. Ein Konto dürfen nur volljährige, unbeschränkt geschäftsfähige Personen anlegen. Ihre Angaben müssen zutreffen; Zugangsdaten sind geheim zu halten. Jede Person darf nur ein Konto führen.' },
          { kind: 'p', text: 'Durch die Registrierung kommt ein unentgeltlicher Nutzungsvertrag auf unbestimmte Zeit zustande. Sie können ihn jederzeit ohne Frist beenden, indem Sie die Löschung Ihres Kontos per E-Mail verlangen. Wir können ihn mit einer Frist von zwei Wochen kündigen; das Recht zur Kündigung aus wichtigem Grund, etwa bei schweren Verstößen gegen diese Bedingungen, bleibt unberührt.' },
        ],
      },
      {
        heading: '§ 5 Premium-Abonnement',
        blocks: [
          { kind: 'p', text: 'Zusätzliche Funktionen können als kostenpflichtiges Premium-Abonnement erworben werden. Der Kauf erfolgt über Polar Software, Inc. (polar.sh) als Händler (Merchant of Record). Vertragspartner für Kauf, Zahlung, Rechnung und Rückerstattung ist Polar; hierfür gelten ergänzend die Käuferbedingungen von Polar, die Ihnen vor dem Kauf angezeigt werden. Wir stellen die Premium-Funktionen nach erfolgreicher Zahlung bereit.' },
          { kind: 'p', text: 'Preis, Laufzeit und Abrechnungszeitraum werden vor Abschluss des Kaufs angezeigt. Das Abonnement verlängert sich jeweils um den gewählten Zeitraum, bis es gekündigt wird. Sie können es jederzeit zum Ende des laufenden Abrechnungszeitraums kündigen — direkt in der App über „Abo verwalten" oder über den Kündigungsbereich von Polar.' },
          { kind: 'p', text: 'Ihre gesetzlichen Rechte als Verbraucher, einschließlich eines etwaigen Widerrufsrechts, bleiben unberührt; die Widerrufsbelehrung erhalten Sie von Polar im Kaufprozess.' },
        ],
      },
      {
        heading: '§ 6 Pflichten der Nutzer',
        blocks: [
          { kind: 'p', text: 'Bei der Nutzung von Herbful ist untersagt:' },
          { kind: 'list', items: ['Herbful für rechtswidrige Zwecke zu nutzen oder dazu aufzufordern', 'die Inhalte automatisiert in großem Umfang auszulesen (Scraping) — für maschinellen Zugriff steht die Entwickler-Schnittstelle mit ihren Tarifgrenzen zur Verfügung', 'Sicherheitsmechanismen zu umgehen, die Systeme zu überlasten oder Schadsoftware einzuschleusen', 'Inhalte zu speichern oder zu teilen, die Rechte Dritter verletzen'] },
        ],
      },
      {
        heading: '§ 7 Ihre Inhalte',
        blocks: [
          { kind: 'p', text: 'Ihre Logbuch-Einträge, Favoriten, Presets und Rezepte gehören Ihnen und sind privat. Sie räumen uns lediglich die Rechte ein, die erforderlich sind, um sie zu speichern und Ihnen anzuzeigen.' },
        ],
      },
      {
        heading: '§ 8 Verfügbarkeit und Änderungen des Angebots',
        blocks: [
          { kind: 'p', text: 'Wir bemühen uns um eine möglichst unterbrechungsfreie Verfügbarkeit, schulden diese beim kostenlosen Angebot aber nicht. Wartung, Sicherheitsmaßnahmen oder Störungen können zu Unterbrechungen führen. Wir dürfen Herbful weiterentwickeln und Funktionen ändern; bezahlte Premium-Funktionen werden während eines laufenden Abrechnungszeitraums nicht ohne gleichwertigen Ersatz entfernt.' },
        ],
      },
      {
        heading: '§ 9 Haftung',
        blocks: [
          { kind: 'p', text: 'Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, nach dem Produkthaftungsgesetz sowie im Umfang einer übernommenen Garantie.' },
          { kind: 'p', text: 'Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht — einer Pflicht, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung Sie regelmäßig vertrauen dürfen — ist unsere Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.' },
          { kind: 'p', text: 'Für Folgen, die sich daraus ergeben, dass Sie Informationen von Herbful eigenverantwortlich anwenden (§ 3), haften wir nur nach den vorstehenden Absätzen.' },
        ],
      },
      {
        heading: '§ 10 Rechte an Inhalten',
        blocks: [
          { kind: 'p', text: 'Texte, Grafiken, Datenaufbereitung und Software von Herbful sind urheberrechtlich geschützt. Sie dürfen sie für private, nicht-kommerzielle Zwecke nutzen. Jede darüber hinausgehende Vervielfältigung oder Verbreitung bedarf unserer vorherigen Zustimmung, soweit sie nicht gesetzlich erlaubt ist.' },
        ],
      },
      {
        heading: '§ 11 Änderungen dieser Bedingungen',
        blocks: [
          { kind: 'p', text: 'Wir können diese Bedingungen mit Wirkung für die Zukunft ändern, wenn dies wegen neuer Funktionen, geänderter Rechtslage oder aus vergleichbaren sachlichen Gründen erforderlich ist. Über Änderungen informieren wir registrierte Nutzer mindestens sechs Wochen vor Inkrafttreten. Widersprechen Sie nicht innerhalb dieser Frist, gelten die Änderungen als angenommen; auf diese Folge weisen wir in der Mitteilung gesondert hin. Im Fall des Widerspruchs können beide Seiten den Vertrag beenden.' },
        ],
      },
      {
        heading: '§ 12 Schlussbestimmungen',
        blocks: [
          { kind: 'p', text: 'Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Sind Sie Verbraucher mit gewöhnlichem Aufenthalt in einem anderen Staat, bleiben die zwingenden Verbraucherschutzvorschriften dieses Staates unberührt.' },
          { kind: 'p', text: 'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.' },
          { kind: 'p', text: 'Sollte eine Bestimmung dieser Bedingungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.' },
        ],
      },
    ],
  }
}

export function buildGerman(kind: LegalPageKind, op: LegalOperator): LegalDocument {
  if (kind === 'imprint') return imprint(op)
  if (kind === 'privacy') return privacy(op)
  return terms(op)
}
