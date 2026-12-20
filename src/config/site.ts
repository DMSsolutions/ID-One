/**
 * ============================================================================
 *  ID ONE — CONFIGURATION CENTRALE DU SITE
 * ============================================================================
 *  Toutes les informations modifiables du site sont regroupées ici.
 *  Aucune donnée n'est inventée : les champs laissés vides ne sont
 *  simplement pas affichés (ou affichent « Sur devis » pour les prix).
 * ============================================================================
 */

/* --------------------------------------------------------------------------
 *  1. MARQUE
 * ------------------------------------------------------------------------ */

export const brandConfig = {
  name: 'ID ONE',
  slogan: "Une rencontre. Une connex'.",
  /** Courte description utilisée dans le pied de page et les métadonnées. */
  description:
    "Cartes de visite NFC personnalisables. Partagez votre identité, vos réseaux sociaux et votre univers professionnel en un seul geste.",
  /** Laisser vide pour masquer automatiquement le champ concerné. */
  email: '',
  ville: '',
}

/* --------------------------------------------------------------------------
 *  2. WHATSAPP  ⚠️ À CONFIGURER
 * ------------------------------------------------------------------------ */

export const whatsappConfig = {
  /**
   * Numéro WhatsApp professionnel.
   * Format international, SANS « + », SANS espaces, SANS tirets.
   * Exemple : pour le +33 6 12 34 56 78 → "33612345678"
   */
  number: '33664613638',

  /** Numéro affiché dans le pied de page. Laisser vide pour masquer. */
  display: '+33 6 64 61 36 38',

  /** Message pré-rempli du bouton WhatsApp flottant. */
  floatMessage:
    "Bonjour ID ONE ! Je souhaite avoir des informations sur vos cartes de visite NFC.",
}

/* --------------------------------------------------------------------------
 *  3. RÉSEAUX SOCIAUX DE LA MARQUE  (laisser vide pour masquer)
 * ------------------------------------------------------------------------ */

export type SocialKey =
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'linkedin'
  | 'youtube'
  | 'snapchat'

export const socialConfig: Record<SocialKey, string> = {
  instagram: '',
  facebook: '',
  tiktok: '',
  linkedin: '',
  youtube: '',
  snapchat: '',
}

/* --------------------------------------------------------------------------
 *  4. DEVISES ET PRIX
 * ------------------------------------------------------------------------ */

export const pricingConfig = {
  currency: '€',
  /** Affiché tant qu'aucun prix n'est renseigné sur un modèle. */
  fallbackLabel: 'Sur devis',
  /** Note affichée sous les prix du catalogue. */
  note: 'Prix indicatifs par carte, hors options. Le tarif final est confirmé sur WhatsApp.',
}

/* --------------------------------------------------------------------------
 *  5. MODÈLES DE CARTES
 * ------------------------------------------------------------------------ */

export type CardVariant =
  | 'white'
  | 'black'
  | 'brown'
  | 'signature'
  | 'business'
  | 'custom'

export type CardModel = {
  id: string
  name: string
  tagline: string
  description: string
  variant: CardVariant
  /** Couleur d'accent utilisée pour les visuels de démonstration. */
  accent: string
  /** Options de personnalisation proposées pour ce modèle. */
  options: string[]
  /** ⚠️ Prix par carte (nombre) ou `null` → affiche « Sur devis ». */
  price: number | null
}

export const cardsConfig: CardModel[] = [
  {
    id: 'essential',
    name: 'ID ONE Essential',
    tagline: 'Blanc minimaliste',
    description: 'Carte blanche minimaliste, simple et intemporelle.',
    variant: 'white',
    accent: '#EDE3D6',
    options: ['Nom et prénom', 'Import du logo', 'Finition mate'],
    price: null,
  },
  {
    id: 'black',
    name: 'ID ONE Black',
    tagline: 'Noir premium',
    description: 'Carte noire élégante avec une finition premium.',
    variant: 'black',
    accent: '#C5A48B',
    options: ['Nom et prénom', 'Finition mate ou satinée'],
    price: null,
  },
  {
    id: 'brown',
    name: 'ID ONE Brown',
    tagline: 'Marron chocolat',
    description: 'Carte marron chocolat, moderne et raffinée.',
    variant: 'brown',
    accent: '#EFE2D6',
    options: ['Nom et prénom', 'Import du logo', 'Finition satinée'],
    price: null,
  },
  {
    id: 'signature',
    name: 'ID ONE Signature',
    tagline: 'Édition personnelle',
    description:
      "Carte personnalisée avec le nom et l'identité visuelle du client.",
    variant: 'signature',
    accent: '#6C4A36',
    options: [
      'Nom et prénom',
      'Logo et identité visuelle',
      'Couleur sur mesure',
    ],
    price: null,
  },
  {
    id: 'business',
    name: 'ID ONE Business',
    tagline: 'Édition entreprise',
    description:
      "Carte professionnelle aux couleurs d'une entreprise, avec son logo.",
    variant: 'business',
    accent: '#291A12',
    options: [
      'Logo de l’entreprise',
      'Charte graphique',
      'Commande en volume',
    ],
    price: null,
  },
  {
    id: 'custom',
    name: 'ID ONE Custom',
    tagline: 'Sur mesure',
    description: 'Carte entièrement personnalisable selon les envies du client.',
    variant: 'custom',
    accent: '#A67C60',
    options: [
      'Design entièrement sur mesure',
      'Matière et finition au choix',
      'Logo, nom et couleur',
    ],
    price: null,
  },
]

/* --------------------------------------------------------------------------
 *  6. COULEURS ET FINITIONS DISPONIBLES (carte)
 * ------------------------------------------------------------------------ */

export type CardColor = { id: string; label: string; hex: string }

export const cardColorsConfig: CardColor[] = [
  { id: 'blanc', label: 'Blanc mat', hex: '#F5F1EA' },
  { id: 'noir', label: 'Noir mat', hex: '#171412' },
  { id: 'chocolat', label: 'Marron chocolat', hex: '#3E2723' },
  { id: 'beige', label: 'Beige crème', hex: '#E4D5C1' },
  { id: 'or', label: 'Or métallisé', hex: '#C5A46B' },
  { id: 'argent', label: 'Argent métallisé', hex: '#C9C9CB' },
]

/* --------------------------------------------------------------------------
 *  6bis. PRODUITS « BIENTÔT DISPONIBLE »
 *  Complétez la liste au fur et à mesure : badges, porte-clés, etc.
 *  Aucun prix n'est affiché tant que la valeur `price` reste `null`.
 * ------------------------------------------------------------------------ */

export type UpcomingProduct = {
  id: string
  name: string
  tagline: string
  description: string
  /** Forme du visuel de démonstration. */
  shape: 'badge' | 'keychain'
  accent: string
  features: string[]
  /** ⚠️ Prix (nombre) ou `null` → affiche « Sur devis ». */
  price: number | null
}

export const upcomingConfig: UpcomingProduct[] = [
  {
    id: 'badge',
    name: 'Badge NFC ID ONE',
    tagline: 'Badge de poitrine',
    description:
      'Un badge à porter sur soi : le même profil numérique, dans les mains de vos interlocuteurs.',
    shape: 'badge',
    accent: '#291A12',
    features: ['Attache ou cordon', 'Nom et logo', 'Comme vos cartes ID ONE'],
    price: null,
  },
  {
    id: 'porte-cles',
    name: 'Porte-clés NFC ID ONE',
    tagline: 'Format compact',
    description:
      'Un porte-clés NFC à garder sur soi, idéal pour les rendez-vous improvisés.',
    shape: 'keychain',
    accent: '#3E2723',
    features: ['Format compact', 'Anneau métallique', 'Personnalisable'],
    price: null,
  },
]

/* --------------------------------------------------------------------------
 *  7. SECTEURS D'ACTIVITÉ — « Votre métier. Votre identité. »
 *  Les profils numériques affichés sont des DÉMONSTRATIONS FICTIVES.
 * ------------------------------------------------------------------------ */

export type ProfileLink = { icon: string; label: string }

export type Metier = {
  id: string
  label: string
  /** Icône Lucide (nom PascalCase), voir src/components/Icon.tsx */
  icon: string
  tagline: string
  /** Couleur d'accent du visuel de la carte. */
  accent: string
  cardVariant: 'white' | 'black' | 'brown' | 'custom'
  profile: {
    name: string
    role: string
    tagline: string
    links: ProfileLink[]
  }
}

export const metiersConfig: Metier[] = [
  {
    id: 'immobilier',
    label: 'Immobilier',
    icon: 'Building2',
    tagline: 'Annonces, agence et prise de rendez-vous',
    accent: '#291A12',
    cardVariant: 'black',
    profile: {
      name: 'Agence Horizon',
      role: 'Conseiller immobilier',
      tagline: 'Vos biens disponibles et votre agenda en un geste.',
      links: [
        { icon: 'Home', label: 'Annonces disponibles' },
        { icon: 'CalendarCheck', label: 'Prendre rendez-vous' },
        { icon: 'Phone', label: 'Contacter l’agence' },
        { icon: 'Globe', label: 'Site de l’agence' },
      ],
    },
  },
  {
    id: 'restauration',
    label: 'Restauration',
    icon: 'UtensilsCrossed',
    tagline: 'Menu, réservation et avis Google',
    accent: '#3E2723',
    cardVariant: 'brown',
    profile: {
      name: 'Table & Braise',
      role: 'Restaurant',
      tagline: 'Le menu du jour et la réservation à portée de main.',
      links: [
        { icon: 'UtensilsCrossed', label: 'Découvrir le menu' },
        { icon: 'CalendarCheck', label: 'Réserver une table' },
        { icon: 'Instagram', label: 'Nos plats sur Instagram' },
        { icon: 'Star', label: 'Laisser un avis Google' },
      ],
    },
  },
  {
    id: 'coiffure',
    label: 'Coiffure et barber',
    icon: 'Scissors',
    tagline: 'Prestations, tarifs et réservation',
    accent: '#6C4A36',
    cardVariant: 'custom',
    profile: {
      name: 'Studio Coiffure',
      role: 'Coiffeur / Barber',
      tagline: 'Prestations, tarifs et portfolio capillaire.',
      links: [
        { icon: 'Scissors', label: 'Prestations et tarifs' },
        { icon: 'CalendarCheck', label: 'Réserver un créneau' },
        { icon: 'Camera', label: 'Portfolio' },
        { icon: 'Instagram', label: 'Instagram' },
      ],
    },
  },
  {
    id: 'entrepreneur',
    label: 'Entrepreneur',
    icon: 'Rocket',
    tagline: 'Site, LinkedIn et WhatsApp',
    accent: '#291A12',
    cardVariant: 'black',
    profile: {
      name: 'Nom Prénom',
      role: 'Fondateur',
      tagline: 'Votre activité, vos projets et vos coordonnées.',
      links: [
        { icon: 'Globe', label: 'Site internet' },
        { icon: 'Linkedin', label: 'LinkedIn' },
        { icon: 'MessageCircle', label: 'WhatsApp' },
        { icon: 'Mail', label: 'Adresse e-mail' },
      ],
    },
  },
  {
    id: 'artisan',
    label: 'Artisan',
    icon: 'Hammer',
    tagline: 'Prestations, réalisations et devis',
    accent: '#53382A',
    cardVariant: 'custom',
    profile: {
      name: 'Atelier Dupont',
      role: 'Artisan',
      tagline: 'Vos réalisations et une demande de devis immédiate.',
      links: [
        { icon: 'Hammer', label: 'Prestations' },
        { icon: 'Images', label: 'Réalisations' },
        { icon: 'FileText', label: 'Demander un devis' },
        { icon: 'Phone', label: 'Appeler' },
      ],
    },
  },
  {
    id: 'createur',
    label: 'Créateur de contenu',
    icon: 'Video',
    tagline: 'Instagram, TikTok, YouTube, Snapchat',
    accent: '#895E45',
    cardVariant: 'custom',
    profile: {
      name: 'Nina Créative',
      role: 'Créatrice de contenu',
      tagline: 'Toutes vos plateformes réunies sur un seul lien.',
      links: [
        { icon: 'Instagram', label: 'Instagram' },
        { icon: 'Music2', label: 'TikTok' },
        { icon: 'Youtube', label: 'YouTube' },
        { icon: 'Ghost', label: 'Snapchat' },
      ],
    },
  },
  {
    id: 'sport',
    label: 'Sport et coaching',
    icon: 'Dumbbell',
    tagline: 'Programmes, réservations et réseaux',
    accent: '#291A12',
    cardVariant: 'black',
    profile: {
      name: 'Coach Léa',
      role: 'Coach sportive',
      tagline: 'Programmes, séances et prise de contact.',
      links: [
        { icon: 'Dumbbell', label: 'Programmes' },
        { icon: 'CalendarCheck', label: 'Réserver une séance' },
        { icon: 'Instagram', label: 'Instagram' },
        { icon: 'MessageCircle', label: 'WhatsApp' },
      ],
    },
  },
  {
    id: 'automobile',
    label: 'Automobile',
    icon: 'Car',
    tagline: 'Véhicules, contact et catalogue',
    accent: '#3E2723',
    cardVariant: 'brown',
    profile: {
      name: 'Auto Prestige',
      role: 'Concession & vente',
      tagline: 'Le catalogue de véhicules toujours à jour.',
      links: [
        { icon: 'Car', label: 'Véhicules disponibles' },
        { icon: 'FileText', label: 'Catalogue complet' },
        { icon: 'Phone', label: 'Contacter un conseiller' },
        { icon: 'MapPin', label: 'Nous trouver' },
      ],
    },
  },
  {
    id: 'etudiant',
    label: 'Étudiant',
    icon: 'GraduationCap',
    tagline: 'CV, portfolio et LinkedIn',
    accent: '#6C4A36',
    cardVariant: 'white',
    profile: {
      name: 'Nom Prénom',
      role: 'Étudiant(e)',
      tagline: 'Votre CV, votre portfolio et vos coordonnées.',
      links: [
        { icon: 'FileText', label: 'CV en ligne' },
        { icon: 'Palette', label: 'Portfolio' },
        { icon: 'Linkedin', label: 'LinkedIn' },
        { icon: 'Mail', label: 'Adresse e-mail' },
      ],
    },
  },
  {
    id: 'entreprise',
    label: 'Entreprise',
    icon: 'Building2',
    tagline: 'Collaborateur, coordonnées et site',
    accent: '#291A12',
    cardVariant: 'custom',
    profile: {
      name: 'Nom Prénom',
      role: 'Fonction — Entreprise',
      tagline: 'L’identité du collaborateur et celle de l’entreprise.',
      links: [
        { icon: 'Building2', label: 'Site de l’entreprise' },
        { icon: 'Mail', label: 'E-mail professionnel' },
        { icon: 'Phone', label: 'Téléphone professionnel' },
        { icon: 'Linkedin', label: 'LinkedIn' },
      ],
    },
  },
]

/* --------------------------------------------------------------------------
 *  8. AVANTAGES
 * ------------------------------------------------------------------------ */

export type Advantage = { icon: string; title: string; text: string }

export const advantagesConfig: Advantage[] = [
  {
    icon: 'ScanLine',
    title: 'Une identité en un geste',
    text: 'Approchez la carte d’un smartphone : votre profil s’ouvre instantanément.',
  },
  {
    icon: 'Palette',
    title: 'Un design à votre image',
    text: 'Couleur, matière, logo et typographie : chaque carte est pensée pour vous.',
  },
  {
    icon: 'CreditCard',
    title: 'Une alternative aux cartes papier',
    text: 'Plus de cartes oubliées ni de réimpressions à chaque changement.',
  },
  {
    icon: 'RefreshCw',
    title: 'Des informations à jour',
    text: 'Vos liens et coordonnées restent modifiables selon la solution de profil utilisée.',
  },
  {
    icon: 'BadgeCheck',
    title: 'Aucun abonnement obligatoire',
    text: 'Vous achetez votre carte, sans engagement récurrent imposé.',
  },
  {
    icon: 'Tag',
    title: 'Un prix très raisonnable',
    text: 'Des cartes de qualité professionnelle à un tarif accessible et transparent.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Un accompagnement personnalisé',
    text: 'Nous vous conseillons du choix du modèle jusqu’à la mise en service.',
  },
]

/* --------------------------------------------------------------------------
 *  9. FAQ
 * ------------------------------------------------------------------------ */

export type FaqItem = { question: string; answer: string }

export const faqConfig: FaqItem[] = [
  {
    question: 'Comment fonctionne une carte NFC ?',
    answer:
      'La carte intègre une puce NFC sans contact. Lorsqu’elle est approchée d’un smartphone compatible, elle transmet un lien qui ouvre votre profil numérique dans le navigateur. Aucune application n’est nécessaire pour la personne qui reçoit la carte.',
  },
  {
    question: 'Mon téléphone est-il compatible ?',
    answer:
      'La quasi-totalité des smartphones récents (iPhone et Android) disposent d’une lecture NFC. Un doute ? Indiquez-nous votre modèle sur WhatsApp : nous vérifions pour vous.',
  },
  {
    question: 'Faut-il télécharger une application ?',
    answer:
      'Non. Pour le destinataire, il suffit d’approcher son téléphone : le profil s’ouvre directement dans le navigateur. Aucune application à installer côté client.',
  },
  {
    question: 'Puis-je modifier mes informations après l’achat ?',
    answer:
      'Oui. Les informations partagées restent modifiables selon la solution de profil utilisée. Parlez-nous de vos besoins et nous vous orientons vers la solution adaptée.',
  },
  {
    question: 'Puis-je ajouter plusieurs réseaux sociaux ?',
    answer:
      'Oui. Vous renseignez uniquement les informations que vous souhaitez partager : site, Instagram, LinkedIn, TikTok, Snapchat, Facebook, WhatsApp, YouTube, e-mail, téléphone et liens personnalisés.',
  },
  {
    question: 'Puis-je personnaliser ma carte avec mon logo ?',
    answer:
      'Oui. Les modèles Signature, Business et Custom permettent d’intégrer votre logo et votre identité visuelle. Transmettez vos éléments directement dans la conversation WhatsApp.',
  },
  {
    question: 'Existe-t-il un abonnement ?',
    answer:
      'Aucun abonnement n’est obligatoire pour utiliser votre carte. Si une solution de profil payante est nécessaire à votre usage, nous vous l’indiquons clairement avant la commande.',
  },
  {
    question: 'Comment passer commande ?',
    answer:
      'Remplissez le formulaire de personnalisation, puis envoyez-le sur WhatsApp. Nous confirmons ensemble le design, le tarif final et les modalités de commande.',
  },
  {
    question: 'Quels sont les délais de livraison ?',
    answer:
      'Ils dépendent du modèle et de la personnalisation choisie. Les délais exacts vous sont confirmés lors de la commande, sur WhatsApp.',
  },
  {
    question: 'Puis-je commander plusieurs cartes pour mon entreprise ?',
    answer:
      'Oui. Le modèle Business et le modèle Custom sont adaptés aux commandes en volume. Indiquez la quantité souhaitée dans le formulaire : nous vous transmettons une proposition.',
  },
]

/* --------------------------------------------------------------------------
 *  10. INFORMATIONS LÉGALES  (à compléter par le propriétaire du site)
 *  ⚠️ Aucune information légale n’est inventée : les champs entre crochets
 *  doivent être complétés par l’éditeur du site.
 * ------------------------------------------------------------------------ */

export const legalConfig = {
  mentionsLegales: [
    "Le présent site est édité par [Nom de l’entreprise / de l’éditeur], [forme juridique], dont le siège social est situé [adresse complète].",
    'Responsable de la publication : [Nom et prénom].',
    'Contact : [adresse e-mail] — WhatsApp : [numéro].',
    'Numéro SIRET : [à compléter].',
    'Hébergement : [nom et coordonnées de l’hébergeur].',
    'Ce site est un site vitrine : il ne comporte ni compte utilisateur, ni base de données, ni paiement en ligne. Les demandes de commande sont transmises via WhatsApp.',
  ],
  politiqueConfidentialite: [
    'Ce site ne collecte ni ne stocke aucune donnée personnelle : les informations saisies dans le formulaire de personnalisation restent dans votre navigateur et ne sont transmises que par vous, via WhatsApp.',
    'Aucun cookie de suivi publicitaire n’est utilisé. Aucun espace administrateur, aucun compte utilisateur et aucune base de données ne sont mis en œuvre.',
    'Les messages échangés sur WhatsApp sont traités par WhatsApp selon ses propres conditions d’utilisation et sa politique de confidentialité.',
    'Pour toute question relative à vos données, contactez-nous sur WhatsApp : [numéro].',
  ],
}
