/**
 * Témoignages clients.
 * Avis transmis par le fondateur le 30 novembre 2026 ; seule l'orthographe a été corrigée.
 * N'ajouter que des avis authentiques, publiés avec l'accord du client concerné.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Service ou projet concerné. */
  context: string;
  draft?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'J’ai vraiment apprécié la manière dont il a géré mes campagnes publicitaires. J’ai vu tout d’un coup augmenter le nombre de clients de mon salon de coiffure.',
    name: 'NBB Beauty',
    role: 'Salon de coiffure',
    context: 'Publicité Facebook et Instagram',
  },
  {
    quote: 'Sa campagne publicitaire m’a apporté des inscriptions à la dernière minute dans mon établissement.',
    name: 'Le directeur',
    role: 'École Les Repères',
    context: 'Publicité Facebook et Instagram',
  },
];
