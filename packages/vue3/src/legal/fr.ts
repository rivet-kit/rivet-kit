import type { LegalDocument, LegalOperator, LegalPageKind } from './types'
import { legalText } from './operator'
import { operatorAddressLines, operatorContactLines, UPDATED } from './shared'

/* Traduction de courtoisie de de.ts (#248) — à tenir à jour avec la version allemande. */

const NOTICE = 'Ceci est une traduction de courtoisie. Seule la version allemande fait foi.'

function imprint(op: LegalOperator): LegalDocument {
  return {
    title: 'Mentions légales',
    updated: `Mise à jour : ${UPDATED.fr}`,
    notice: NOTICE,
    sections: [
      { heading: 'Informations selon le § 5 DDG (loi allemande sur les services numériques)', blocks: [{ kind: 'address', lines: operatorAddressLines(op) }] },
      { heading: 'Contact', blocks: [{ kind: 'address', lines: operatorContactLines(op, { phone: 'Téléphone', email: 'E-mail' }) }] },
      ...(legalText(op.vatId)
        ? [{ heading: 'Numéro de TVA intracommunautaire', blocks: [{ kind: 'p' as const, text: `Numéro de TVA selon le § 27a de la loi allemande sur la TVA : ${legalText(op.vatId)}` }] }]
        : []),
      { heading: 'Responsable du contenu selon le § 18, al. 2 MStV', blocks: [{ kind: 'address', lines: operatorAddressLines(op) }] },
      {
        heading: 'Règlement des litiges de consommation',
        blocks: [{ kind: 'p', text: 'Nous ne sommes ni disposés ni tenus à participer à une procédure de règlement des litiges devant un organisme de médiation de la consommation.' }],
      },
      {
        heading: 'Responsabilité quant au contenu',
        blocks: [
          {
            kind: 'p',
            text: 'Les contenus de Herbful sont élaborés avec le plus grand soin. Ils servent uniquement à l’information générale et à la formation et ne remplacent pas un conseil médical, pharmaceutique ou juridique. Malgré un contrôle attentif, nous ne pouvons garantir leur exactitude, leur exhaustivité ni leur actualité. En tant que prestataire, nous répondons de nos propres contenus selon le droit commun ; pour les informations de tiers que nous transmettons ou stockons, les exemptions de responsabilité des articles 4 à 6 du règlement (UE) 2022/2065 (règlement sur les services numériques) s’appliquent.',
          },
        ],
      },
      {
        heading: 'Responsabilité quant aux liens',
        blocks: [
          {
            kind: 'p',
            text: 'Herbful contient des liens vers des sites de tiers dont nous ne maîtrisons pas le contenu ; leurs fournisseurs respectifs en sont toujours responsables. Aucune infraction n’était apparente lors de la mise en place des liens ; si nous en avons connaissance, nous supprimons le lien sans délai.',
          },
        ],
      },
    ],
  }
}

function privacy(op: LegalOperator): LegalDocument {
  return {
    title: 'Politique de confidentialité',
    updated: `Mise à jour : ${UPDATED.fr}`,
    notice: NOTICE,
    sections: [
      {
        heading: '1. Responsable du traitement',
        blocks: [
          { kind: 'p', text: 'Le responsable du traitement des données sur herbful.org, app.herbful.org et les interfaces associées (« Herbful ») est :' },
          { kind: 'address', lines: [...operatorAddressLines(op), ...operatorContactLines(op, { phone: 'Téléphone', email: 'E-mail' })] },
          { kind: 'p', text: 'Aucun délégué à la protection des données n’a été désigné, les conditions légales n’étant pas remplies. Pour toute question relative à la protection des données, écrivez à l’adresse e-mail ci-dessus.' },
        ],
      },
      {
        heading: '2. Vue d’ensemble',
        blocks: [
          { kind: 'p', text: 'Nous ne traitons des données personnelles que lorsque cela est nécessaire au fonctionnement de Herbful, que vous y avez consenti ou que la loi le permet. Herbful n’utilise pas de cookies publicitaires ou de suivi et ne transmet pas de données à des tiers à des fins publicitaires. Nous ne vendons pas de données personnelles.' },
        ],
      },
      {
        heading: '3. Hébergement et journaux du serveur',
        blocks: [
          { kind: 'p', text: 'L’application (app.herbful.org) et nos interfaces fonctionnent sur des serveurs de Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Allemagne, dans des centres de données situés dans l’Union européenne, dans le cadre d’un contrat de sous-traitance selon l’art. 28 RGPD.' },
          { kind: 'p', text: 'Le site d’information herbful.org est servi via GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. GitHub traite votre adresse IP et des données techniques de connexion pour afficher le site. GitHub est certifié dans le cadre du EU-U.S. Data Privacy Framework ; le transfert vers les États-Unis repose sur la décision d’adéquation de la Commission européenne (art. 45 RGPD).' },
          { kind: 'p', text: 'Chaque requête implique des données techniquement nécessaires :' },
          { kind: 'list', items: ['adresse IP de l’appareil', 'date et heure de l’accès', 'adresse demandée (URL) et code de statut HTTP', 'volume de données transféré et temps de réponse', 'type de navigateur et système d’exploitation (user agent)'] },
          { kind: 'p', text: 'Ces données sont nécessaires pour fournir Herbful, en assurer la sécurité et la stabilité et prévenir les abus (par exemple en limitant le nombre de requêtes par adresse IP). La base juridique est l’art. 6, par. 1, point f) RGPD ; notre intérêt légitime est un fonctionnement sûr et fiable. Les journaux du serveur sont supprimés au plus tard après 14 jours, sauf s’ils sont nécessaires plus longtemps pour élucider un incident de sécurité précis.' },
        ],
      },
      {
        heading: '4. Stockage sur votre appareil',
        blocks: [
          { kind: 'p', text: 'Herbful ne dépose pas de cookies. Dans le stockage local de votre navigateur (localStorage/sessionStorage), nous conservons uniquement les informations strictement nécessaires aux fonctions que vous utilisez :' },
          { kind: 'list', items: ['la langue et l’apparence choisies (clair/sombre)', 'votre confirmation de l’avertissement d’usage informatif', 'les données de connexion de votre session (jeton d’accès) tant que vous êtes connecté', 'les données sur les plantes mises en cache pour un chargement plus rapide et une utilisation hors ligne'] },
          { kind: 'p', text: 'La base juridique est le § 25, al. 2, n° 2 TDDDG (strictement nécessaire) en lien avec l’art. 6, par. 1, point b) ou f) RGPD. Vous pouvez supprimer ces données à tout moment dans les paramètres de votre navigateur.' },
        ],
      },
      {
        heading: '5. Mesure d’audience avec Umami',
        blocks: [
          { kind: 'p', text: 'Pour savoir quelles pages sont consultées, nous utilisons le logiciel d’analyse respectueux de la vie privée Umami. Umami ne dépose aucun cookie, ne stocke rien sur votre appareil et n’enregistre pas d’adresses IP complètes ; les visites sont comptées de manière anonyme et ne peuvent être rattachées à une personne. Sont enregistrés la page consultée, la page de provenance, le navigateur, le système d’exploitation, le type d’appareil, la taille d’écran, la langue et le pays déduit de l’adresse IP.' },
          { kind: 'p', text: 'Notre instance Umami est exploitée chez Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, qui traite votre adresse IP pour la fournir. Vercel est certifié dans le cadre du EU-U.S. Data Privacy Framework (art. 45 RGPD), et un contrat de sous-traitance a été conclu avec Vercel.' },
          { kind: 'p', text: 'La base juridique est l’art. 6, par. 1, point f) RGPD ; notre intérêt légitime est d’améliorer notre service grâce à des statistiques d’utilisation anonymes. Vous pouvez vous y opposer en activant « Do Not Track » dans votre navigateur ou en utilisant un bloqueur de contenu.' },
        ],
      },
      {
        heading: '6. Compte utilisateur et connexion',
        blocks: [
          { kind: 'p', text: 'L’utilisation de l’application nécessite un compte. La connexion passe par notre service d’identité auto-hébergé (Zitadel) sur nos propres serveurs. Nous traitons votre adresse e-mail, votre nom ou pseudonyme d’affichage, votre mot de passe (uniquement sous forme de hachage cryptographique) ainsi que les dates d’inscription et de connexion.' },
          { kind: 'p', text: 'La base juridique est l’art. 6, par. 1, point b) RGPD (exécution du contrat d’utilisation). Les données sont conservées tant que votre compte existe et supprimées avec celui-ci, sauf obligation légale de conservation.' },
        ],
      },
      {
        heading: '7. Vos contenus dans l’application',
        blocks: [
          { kind: 'p', text: 'Lorsque vous enregistrez des favoris, des entrées de journal, des préréglages de température, des recettes ou des informations de profil, nous traitons ces contenus pour vous les rendre accessibles sur tous vos appareils. Nous enregistrons également la version de l’avertissement d’usage informatif que vous avez confirmée. La base juridique est l’art. 6, par. 1, point b) RGPD.' },
          { kind: 'p', text: 'Les entrées du journal sont libres. Si vous y notez des informations relatives à votre santé, nous les traitons uniquement pour vous les afficher, sur la base du consentement explicite que vous donnez en les saisissant volontairement (art. 9, par. 2, point a) RGPD). Nous n’analysons ni ne partageons ces contenus. Vous pouvez supprimer chaque entrée à tout moment et retirer ainsi votre consentement pour celle-ci.' },
          { kind: 'p', text: 'Vos contenus sont conservés jusqu’à ce que vous les supprimiez ou que votre compte soit supprimé.' },
        ],
      },
      {
        heading: '8. Abonnement Premium et paiement',
        blocks: [
          { kind: 'p', text: 'Les abonnements Premium sont gérés par Polar Software, Inc. (polar.sh, États-Unis) en tant que marchand officiel (Merchant of Record) : Polar est votre cocontractant pour l’achat, traite le paiement, reverse les taxes et est responsable de manière autonome des données traitées à cette occasion (par exemple les données de paiement et de facturation). La politique de confidentialité de Polar s’applique (polar.sh/legal/privacy).' },
          { kind: 'p', text: 'Nous recevons de Polar uniquement ce qui est nécessaire pour activer Premium : vos identifiants client et d’abonnement, le statut et la période de l’abonnement, ainsi que l’adresse e-mail enregistrée chez Polar. Nous ne recevons jamais de données de paiement telles que les numéros de carte. La base juridique est l’art. 6, par. 1, point b) RGPD ; le transfert vers les États-Unis est nécessaire à l’exécution du contrat que vous avez demandé (art. 49, par. 1, point b) RGPD). Les données pertinentes au regard du droit fiscal et commercial sont conservées aussi longtemps que la loi l’exige (jusqu’à dix ans).' },
        ],
      },
      {
        heading: '9. Newsletter et actualités du lancement',
        blocks: [
          { kind: 'p', text: 'Si vous vous inscrivez sur herbful.org à notre newsletter ou aux actualités du lancement, nous enregistrons votre adresse e-mail, la langue choisie, l’endroit et le moment de l’inscription. La base juridique est votre consentement (art. 6, par. 1, point a) RGPD). Avant le premier envoi, nous vous demandons par e-mail de confirmer votre inscription (double opt-in). Vous pouvez retirer votre consentement à tout moment pour l’avenir — via le lien de désinscription présent dans chaque e-mail ou en nous écrivant — après quoi nous supprimons votre adresse.' },
        ],
      },
      {
        heading: '10. Candidatures de producteurs et portail producteurs',
        blocks: [
          { kind: 'p', text: 'Si vous postulez en tant que producteur de plantes, nous traitons les informations saisies dans le formulaire (nom, adresse e-mail, région, plantes cultivées, taille de l’exploitation, mode de culture et votre message) afin d’examiner votre candidature et de vous contacter. La base juridique est l’art. 6, par. 1, point b) RGPD (mesures précontractuelles) et le consentement donné dans le formulaire (art. 6, par. 1, point a) RGPD). Les candidatures refusées sont supprimées au plus tard six mois après la décision.' },
          { kind: 'p', text: 'Les producteurs approuvés utilisent le portail producteurs, où nous traitons les données de profil, d’offres, de commandes et d’équipe nécessaires à notre collaboration (art. 6, par. 1, point b) RGPD).' },
        ],
      },
      {
        heading: '11. Clés d’API pour développeurs',
        blocks: [
          { kind: 'p', text: 'Si vous créez une clé pour notre API publique sur les plantes, nous enregistrons la clé uniquement sous forme de hachage, avec l’identifiant de votre compte, la formule choisie et des compteurs d’utilisation pour faire respecter les limites de requêtes (art. 6, par. 1, point b) RGPD).' },
        ],
      },
      {
        heading: '12. Contact par e-mail',
        blocks: [
          { kind: 'p', text: 'Si vous nous écrivez par e-mail, nous traitons vos informations pour répondre à votre demande (art. 6, par. 1, point b) ou f) RGPD) et les supprimons dès qu’elles ne sont plus nécessaires et qu’aucune obligation de conservation ne s’applique.' },
        ],
      },
      {
        heading: '13. Destinataires',
        blocks: [
          { kind: 'p', text: 'Vos données ne sont reçues que par les prestataires cités ci-dessus (Hetzner, GitHub, Vercel) lorsqu’ils agissent pour notre compte, ainsi que par Polar en tant que responsable autonome pour les paiements. Elles ne sont transmises aux autorités que si la loi nous y oblige. Aucune décision automatisée, y compris le profilage (art. 22 RGPD), n’a lieu.' },
        ],
      },
      {
        heading: '14. Vos droits',
        blocks: [
          { kind: 'p', text: 'Vous disposez des droits suivants concernant vos données personnelles :' },
          { kind: 'list', items: ['droit d’accès (art. 15 RGPD)', 'droit de rectification (art. 16 RGPD)', 'droit à l’effacement (art. 17 RGPD) — y compris la suppression complète de votre compte ; un simple e-mail suffit', 'droit à la limitation du traitement (art. 18 RGPD)', 'droit à la portabilité (art. 20 RGPD)', 'retrait du consentement pour l’avenir (art. 7, par. 3 RGPD)'] },
          { kind: 'p', text: 'Droit d’opposition (art. 21 RGPD) : lorsque nous traitons des données sur la base de l’art. 6, par. 1, point f) RGPD, vous pouvez vous y opposer à tout moment pour des raisons tenant à votre situation particulière. Nous cessons alors le traitement, sauf si nous démontrons des motifs légitimes impérieux.' },
          { kind: 'p', text: 'Vous avez également le droit d’introduire une réclamation auprès d’une autorité de contrôle, notamment dans l’État membre de votre résidence ou du lieu de l’infraction présumée (art. 77 RGPD).' },
        ],
      },
      {
        heading: '15. Modifications',
        blocks: [{ kind: 'p', text: 'Nous mettons à jour cette politique lorsque Herbful ou le droit applicable évolue. La version publiée ici fait foi.' }],
      },
    ],
  }
}

function terms(op: LegalOperator): LegalDocument {
  const operatorName = legalText(op.name) || 'l’exploitant désigné dans les mentions légales'
  return {
    title: 'Conditions d’utilisation',
    updated: `Mise à jour : ${UPDATED.fr}`,
    notice: NOTICE,
    sections: [
      {
        heading: '§ 1 Champ d’application et prestataire',
        blocks: [
          { kind: 'p', text: `Les présentes conditions régissent l’utilisation du site herbful.org, de l’application app.herbful.org et des interfaces associées (ensemble « Herbful »), exploités par ${operatorName} (« nous »). Les informations complètes sur le prestataire figurent dans les mentions légales. Les conditions propres aux utilisateurs ne s’appliquent pas.` },
        ],
      },
      {
        heading: '§ 2 Ce qu’est Herbful — et ce qu’il n’est pas',
        blocks: [
          { kind: 'p', text: 'Herbful est un service purement informatif et éducatif, comparable à un ouvrage de référence. Il présente des informations sur les plantes, leurs constituants et leurs propriétés, ainsi que sur les méthodes d’extraction.' },
          { kind: 'list', items: ['Nous ne vendons, n’expédions, n’intermédions ni ne fournissons aucune plante ou substance.', 'Nous ne donnons aucune recommandation d’utilisation, de dosage ou de consommation, ni aucun conseil médical, pharmaceutique ou juridique. Les contenus ne remplacent pas l’avis d’un médecin, d’un pharmacien ou d’un avocat.', 'Les températures, constituants et effets sont des informations de référence issues de la littérature. Elles peuvent être incomplètes et les effets peuvent varier fortement d’une personne à l’autre.'] },
        ],
      },
      {
        heading: '§ 3 Responsabilité personnelle et cadre légal',
        blocks: [
          { kind: 'p', text: 'Vous décidez seul, sous votre propre responsabilité, de l’usage que vous faites des informations. La détention, la culture, l’acquisition et la consommation de certaines plantes — en particulier le cannabis — sont réglementées différemment selon les pays et peuvent être interdites ou constituer une infraction pénale. Il vous incombe de connaître et de respecter les lois qui vous sont applicables. La présentation d’une plante sur Herbful ne constitue ni une incitation à l’acquérir ou à la consommer, ni une affirmation de sa licéité.' },
          { kind: 'p', text: 'Vous confirmez expressément cet avertissement avant la première utilisation de l’application.' },
        ],
      },
      {
        heading: '§ 4 Compte utilisateur',
        blocks: [
          { kind: 'p', text: 'L’application nécessite un compte gratuit. Seules les personnes majeures disposant de la pleine capacité juridique peuvent en créer un. Vos informations doivent être exactes et vos identifiants gardés secrets. Chaque personne ne peut détenir qu’un seul compte.' },
          { kind: 'p', text: 'L’inscription crée un contrat d’utilisation gratuit à durée indéterminée. Vous pouvez y mettre fin à tout moment sans préavis en nous demandant par e-mail de supprimer votre compte. Nous pouvons le résilier avec un préavis de deux semaines ; le droit de résiliation pour motif grave, par exemple en cas de violation grave des présentes conditions, n’est pas affecté.' },
        ],
      },
      {
        heading: '§ 5 Abonnement Premium',
        blocks: [
          { kind: 'p', text: 'Des fonctionnalités supplémentaires sont disponibles via un abonnement Premium payant, acheté auprès de Polar Software, Inc. (polar.sh) en tant que marchand officiel. Polar est votre cocontractant pour l’achat, le paiement, la facturation et les remboursements ; les conditions acheteur de Polar, présentées avant l’achat, s’appliquent en complément. Nous fournissons les fonctionnalités Premium une fois le paiement réussi.' },
          { kind: 'p', text: 'Le prix, la durée et la période de facturation sont affichés avant la finalisation de l’achat. L’abonnement se renouvelle pour la période choisie jusqu’à sa résiliation. Vous pouvez le résilier à tout moment avec effet à la fin de la période de facturation en cours — directement dans l’application via « Gérer l’abonnement » ou via la procédure de résiliation de Polar.' },
          { kind: 'p', text: 'Vos droits légaux de consommateur, y compris un éventuel droit de rétractation, ne sont pas affectés ; Polar vous fournit les informations sur la rétractation lors du paiement.' },
        ],
      },
      {
        heading: '§ 6 Obligations des utilisateurs',
        blocks: [
          { kind: 'p', text: 'Lors de l’utilisation de Herbful, il est interdit :' },
          { kind: 'list', items: ['d’utiliser Herbful à des fins illicites ou d’y inciter', 'd’extraire les contenus de manière automatisée à grande échelle (scraping) — l’API pour développeurs et ses limites existent pour l’accès automatisé', 'de contourner les mesures de sécurité, de surcharger les systèmes ou d’introduire des logiciels malveillants', 'de stocker ou de partager des contenus portant atteinte aux droits de tiers'] },
        ],
      },
      {
        heading: '§ 7 Vos contenus',
        blocks: [{ kind: 'p', text: 'Vos entrées de journal, favoris, préréglages et recettes vous appartiennent et sont privés. Vous nous accordez uniquement les droits nécessaires pour les stocker et vous les afficher.' }],
      },
      {
        heading: '§ 8 Disponibilité et évolution du service',
        blocks: [
          { kind: 'p', text: 'Nous visons une disponibilité sans interruption, sans toutefois la garantir pour l’offre gratuite. La maintenance, des mesures de sécurité ou des pannes peuvent entraîner des interruptions. Nous pouvons faire évoluer Herbful et modifier des fonctionnalités ; les fonctionnalités Premium payées ne sont pas retirées pendant une période de facturation en cours sans remplacement équivalent.' },
        ],
      },
      {
        heading: '§ 9 Responsabilité',
        blocks: [
          { kind: 'p', text: 'Nous sommes responsables sans limitation en cas de faute intentionnelle ou de négligence grave, d’atteinte à la vie, au corps ou à la santé, en vertu de la loi allemande sur la responsabilité du fait des produits, ainsi que dans la mesure d’une garantie donnée.' },
          { kind: 'p', text: 'En cas de violation par négligence légère d’une obligation contractuelle essentielle — dont l’exécution conditionne la bonne exécution du contrat et au respect de laquelle vous pouvez normalement vous fier — notre responsabilité est limitée au dommage prévisible et typique du contrat. Pour le reste, la responsabilité pour négligence légère est exclue.' },
          { kind: 'p', text: 'Pour les conséquences de votre propre utilisation des informations de Herbful (§ 3), nous ne répondons que selon les alinéas qui précèdent.' },
        ],
      },
      {
        heading: '§ 10 Droits sur les contenus',
        blocks: [
          { kind: 'p', text: 'Les textes, graphiques, préparations de données et logiciels de Herbful sont protégés par le droit d’auteur. Vous pouvez les utiliser à des fins privées et non commerciales. Toute autre reproduction ou diffusion nécessite notre accord préalable, sauf autorisation légale.' },
        ],
      },
      {
        heading: '§ 11 Modification des présentes conditions',
        blocks: [
          { kind: 'p', text: 'Nous pouvons modifier ces conditions pour l’avenir lorsque de nouvelles fonctionnalités, une évolution du droit ou des motifs objectifs comparables l’exigent. Nous informons les utilisateurs inscrits au moins six semaines avant l’entrée en vigueur. Faute d’opposition dans ce délai, les modifications sont réputées acceptées ; la notification le rappelle expressément. En cas d’opposition, chaque partie peut mettre fin au contrat.' },
        ],
      },
      {
        heading: '§ 12 Dispositions finales',
        blocks: [
          { kind: 'p', text: 'Le droit allemand s’applique, à l’exclusion de la Convention des Nations unies sur les contrats de vente internationale de marchandises. Si vous êtes un consommateur résidant habituellement dans un autre pays, les dispositions impératives de protection des consommateurs de ce pays restent applicables.' },
          { kind: 'p', text: 'Nous ne sommes ni disposés ni tenus à participer à une procédure de règlement des litiges devant un organisme de médiation de la consommation.' },
          { kind: 'p', text: 'Si une disposition des présentes conditions est invalide, la validité des autres dispositions n’est pas affectée.' },
        ],
      },
    ],
  }
}

export function buildFrench(kind: LegalPageKind, op: LegalOperator): LegalDocument {
  if (kind === 'imprint') return imprint(op)
  if (kind === 'privacy') return privacy(op)
  return terms(op)
}
