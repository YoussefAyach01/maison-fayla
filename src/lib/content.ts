/** All copy lives here so the client can review and edit it in one place. */

/**
 * Path (inside /public) of the Higgsfield hero loop once it is generated,
 * e.g. "/media/hero-loop.mp4". While null, the hero uses the built-in SVG bow.
 */
export const HERO_VIDEO: string | null = null;

export const occasions = [
  {
    id: "mariage",
    title: "Mariage",
    text: "Un parfum à l’initiale des mariés, glissé dans chaque cadeau d’invité. Les invités repartent avec le jour même, en flacon.",
  },
  {
    id: "evenement",
    title: "Événement",
    text: "Lancements, soirées d’entreprise, baby showers : une fragrance signée, aux couleurs de votre événement.",
  },
  {
    id: "gifting",
    title: "Gifting",
    text: "Pour dire merci avec un objet qui reste. Flacon noué, étiquette personnalisée, prêt à offrir.",
  },
] as const;

export type OccasionId = (typeof occasions)[number]["id"];

export const steps = [
  {
    title: "Vous nous écrivez",
    text: "Date, nombre d’invités, ambiance souhaitée.",
  },
  {
    title: "Nous composons",
    text: "Une note de cœur choisie avec vous, validée avant production.",
  },
  {
    title: "Nous personnalisons",
    text: "Étiquette à votre nom, ruban noué à la main.",
  },
  {
    title: "Vous offrez",
    text: "Livraison en Belgique avant votre événement.",
  },
];
