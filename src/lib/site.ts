export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Pourquoi nous choisir", href: "#pourquoi-nous" },
  { label: "Processus", href: "#processus" },
  { label: "Zones d'intervention", href: "#zones" },
  { label: "Contact", href: "#contact" },
];

export const trustBadges = [
  "Intervention en Île-de-France",
  "Chantiers, copropriétés et entreprises",
  "Devis rapide et personnalisé",
];

export const services = [
  {
    icon: "HardHat",
    title: "Nettoyage de fin de chantier",
    description:
      "Une prestation rigoureuse pour livrer un espace propre, sain et prêt à l'utilisation.",
    image: "https://loremflickr.com/480/360/construction,site",
    accent: "amber",
  },
  {
    icon: "Building2",
    title: "Nettoyage de copropriété",
    description:
      "Un entretien soigné des parties communes pour valoriser durablement votre immeuble.",
    image: "https://loremflickr.com/480/360/apartment,building",
    accent: "navy",
  },
  {
    icon: "Briefcase",
    title: "Nettoyage de bureaux",
    description:
      "Des espaces de travail impeccables, sains et accueillants pour vos équipes et clients.",
    image: "https://loremflickr.com/480/360/office,cleaning",
    accent: "fresh",
  },
  {
    icon: "Store",
    title: "Nettoyage de locaux professionnels",
    description:
      "Une intervention adaptée à chaque commerce et local, sans perturber votre activité.",
    image: "https://loremflickr.com/480/360/store,shop",
    accent: "coral",
  },
  {
    icon: "Wrench",
    title: "Remise en état après travaux",
    description:
      "Un nettoyage minutieux qui élimine poussières et résidus après toute rénovation.",
    image: "https://loremflickr.com/480/360/renovation,tools",
    accent: "teal",
  },
  {
    icon: "CalendarClock",
    title: "Entretien régulier",
    description:
      "Un suivi fiable et planifié pour garder vos locaux propres toute l'année.",
    image: "https://loremflickr.com/480/360/cleaning,mop",
    accent: "fresh",
  },
  {
    icon: "Users",
    title: "Nettoyage des parties communes",
    description:
      "Halls, escaliers et couloirs entretenus avec rigueur pour le confort de tous.",
    image: "https://loremflickr.com/480/360/hallway,corridor",
    accent: "navy",
  },
  {
    icon: "Clock",
    title: "Nettoyage ponctuel ou récurrent",
    description:
      "Une prestation flexible, adaptée à vos besoins ponctuels ou à votre fréquence.",
    image: "https://loremflickr.com/480/360/cleaning,supplies",
    accent: "amber",
  },
] as const;

export const advantages = [
  { icon: "ShieldCheck", title: "Rigueur professionnelle" },
  { icon: "Sparkles", title: "Prestations haut de gamme" },
  { icon: "Users", title: "Équipe fiable et organisée" },
  { icon: "Zap", title: "Intervention rapide" },
  { icon: "Briefcase", title: "Service adapté aux professionnels" },
  { icon: "ClipboardCheck", title: "Suivi sérieux" },
  { icon: "FileText", title: "Devis clair" },
  { icon: "CheckCircle2", title: "Résultat propre et soigné" },
];

export const stats = [
  { value: 8, suffix: "", label: "Départements couverts" },
  { value: 48, suffix: "h", label: "Délai moyen de devis" },
  { value: 100, suffix: "%", label: "Interventions suivies" },
];

export const processSteps = [
  {
    number: "01",
    icon: "PhoneCall",
    title: "Vous nous contactez",
    description: "Décrivez votre besoin via le formulaire ou par téléphone.",
  },
  {
    number: "02",
    icon: "Search",
    title: "Nous analysons votre besoin",
    description: "Nous étudions votre site et la nature de la prestation.",
  },
  {
    number: "03",
    icon: "FileText",
    title: "Nous vous envoyons un devis clair",
    description: "Un chiffrage précis, sans surprise, adapté à votre budget.",
  },
  {
    number: "04",
    icon: "Users",
    title: "Nos équipes interviennent",
    description: "Une intervention rigoureuse, ponctuelle et soignée.",
  },
  {
    number: "05",
    icon: "CheckCircle2",
    title: "Vous profitez d'un espace propre",
    description: "Un résultat impeccable, prêt à l'usage immédiatement.",
  },
];

export const zones = [
  "Plaisir",
  "Yvelines",
  "Paris",
  "Hauts-de-Seine",
  "Val-d'Oise",
  "Essonne",
  "Seine-Saint-Denis",
  "Val-de-Marne",
  "Seine-et-Marne",
  "Île-de-France",
];

export const testimonials = [
  {
    name: "Marc D.",
    role: "Conducteur de travaux",
    text: "Intervention sérieuse, équipe ponctuelle et résultat impeccable après notre fin de chantier.",
    rating: 5,
  },
  {
    name: "Sophie L.",
    role: "Syndic de copropriété",
    text: "Netalo nous accompagne pour l'entretien de nos parties communes avec beaucoup de rigueur.",
    rating: 5,
  },
  {
    name: "Karim B.",
    role: "Responsable de bureaux",
    text: "Devis clair, intervention rapide et travail soigné. Une entreprise fiable.",
    rating: 5,
  },
];

export const contact = {
  phone: "01 23 45 67 89",
  whatsapp: "33612345678",
  email: "contact@netalo.fr",
  city: "Plaisir, Yvelines",
};

export const prestationTypes = [
  "Fin de chantier",
  "Copropriété",
  "Bureaux",
  "Locaux professionnels",
  "Remise en état après travaux",
  "Entretien régulier",
  "Parties communes",
  "Autre",
];
