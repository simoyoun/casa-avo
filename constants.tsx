
import React from 'react';
import { Service, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'civil',
    title: 'Droit Civil',
    description: 'Expertise complète en matière de contrats, responsabilité civile et litiges de voisinage.',
    icon: '⚖️'
  },
  {
    id: 'family',
    title: 'Droit de la Famille',
    description: 'Accompagnement humain pour divorces, gardes d\'enfants et successions.',
    icon: '🏠'
  },
  {
    id: 'business',
    title: 'Droit des Affaires',
    description: 'Conseil juridique stratégique pour entreprises, fusions-acquisitions et contrats commerciaux.',
    icon: '🏢'
  },
  {
    id: 'criminal',
    title: 'Droit Pénal',
    description: 'Défense rigoureuse de vos droits devant les juridictions répressives.',
    icon: '🛡️'
  },
  {
    id: 'labor',
    title: 'Droit du Travail',
    description: 'Résolution de conflits entre employeurs et salariés, licenciements et prud\'hommes.',
    icon: '💼'
  },
  {
    id: 'real-estate',
    title: 'Droit Immobilier',
    description: 'Sécurisation de vos transactions immobilières et gestion des litiges fonciers.',
    icon: '🔑'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Bennani',
    role: 'Chef d\'entreprise',
    content: 'Une expertise inégalée pour la restructuration de ma société. Très professionnel et disponible.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sara El Amrani',
    role: 'Particulier',
    content: 'J\'ai été accompagnée avec beaucoup d\'empathie durant mon divorce. Je recommande vivement ce cabinet.',
    rating: 5
  }
];
