import { ChildProfileDefaults, ChildSummary } from '../models/child.model';

export const CHILDREN_MOCK: readonly ChildSummary[] = [
  {
    id: '1',
    fullName: 'Mateo Fernández',
    initial: 'M',
    avatarTone: 'blue',
    ageLabel: '3 años',
    parentsSummary: '2 padres vinculados',
    badge: {
      label: 'MANÍ',
      tone: 'allergy',
    },
  },
  {
    id: '2',
    fullName: 'Sofía Méndez',
    initial: 'S',
    avatarTone: 'pink',
    ageLabel: '2 años',
    parentsSummary: '1 padre vinculado',
  },
  {
    id: '3',
    fullName: 'Benjamín Ruiz',
    initial: 'B',
    avatarTone: 'green',
    ageLabel: '3 años',
    parentsSummary: '2 padres vinculados',
  },
  {
    id: '4',
    fullName: 'Valentina Soto',
    initial: 'V',
    avatarTone: 'yellow',
    ageLabel: '2 años',
    parentsSummary: 'sin padres vinculados',
    badge: {
      label: 'VINCULAR',
      tone: 'link',
    },
  },
  {
    id: '5',
    fullName: 'Tomás Díaz',
    initial: 'T',
    avatarTone: 'purple',
    ageLabel: '3 años',
    parentsSummary: '1 padre vinculado',
    badge: {
      label: 'LACTOSA',
      tone: 'allergy',
    },
  },
  {
    id: '6',
    fullName: 'Emma Castro',
    initial: 'E',
    avatarTone: 'pink',
    ageLabel: '2 años',
    parentsSummary: '1 padre vinculado',
  },
  {
    id: '7',
    fullName: 'Lucas Romero',
    initial: 'L',
    avatarTone: 'blue',
    ageLabel: '3 años',
    parentsSummary: '1 padre vinculado',
  },
  {
    id: '8',
    fullName: 'Olivia Vega',
    initial: 'O',
    avatarTone: 'green',
    ageLabel: '2 años',
    parentsSummary: '1 padre vinculado',
  },
];

export const CHILD_PROFILE_DEFAULTS: ChildProfileDefaults = {
  avatarInitial: 'M',
  avatarTone: 'blue',
  subtitle: '3 años · Sala Soles',
  allergyTitle: 'Alergias y notas',
  allergyDescription: 'Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.',
  detailRows: [
    { label: 'Fecha de nacimiento', value: '12 mar 2022' },
    { label: 'Sala', value: 'Soles' },
    { label: 'Ingreso', value: 'feb 2025' },
  ],
  linkedParents: [
    {
      id: 'parent-lucia-fernandez',
      fullName: 'Lucía Fernández',
      initial: 'L',
      avatarColor: 'var(--color-avatar-purple-bg)',
      relationStatus: 'Mamá · activa',
      badgeLabel: 'ACTIVA',
      badgeTone: 'active',
    },
    {
      id: 'parent-diego-fernandez',
      fullName: 'Diego Fernández',
      initial: 'D',
      avatarColor: 'var(--color-avatar-parent-blue-bg)',
      relationStatus: 'Papá · invitación enviada',
      badgeLabel: 'PENDIENTE',
      badgeTone: 'pending',
    },
  ],
};
