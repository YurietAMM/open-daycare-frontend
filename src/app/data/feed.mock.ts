import { ClassroomProfile, FeedPost, SidebarNavItem } from '../models/feed.model';

export const CLASSROOM_PROFILE: ClassroomProfile = {
  brandName: 'OpenDayCare',
  roomName: 'Sala Soles',
  eyebrow: 'GUARDERÍA · SALA SOLES',
  greeting: 'Buenas, Caro',
  summary: '12 niños · martes 17 jun',
  teacherName: 'Caro Giménez',
  teacherRole: 'Maestra · Soles',
  teacherInitial: 'C',
  composerPlaceholder: 'Compartí un momento…',
};

export const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
  { id: 'feed', label: 'Feed', icon: 'home', route: '/', exactMatch: true },
  { id: 'ninos', label: 'Niños', icon: 'children', route: '/ninos', exactMatch: false },
  { id: 'avisos', label: 'Avisos', icon: 'notices' },
  { id: 'mi-cuenta', label: 'Mi cuenta', icon: 'account' },
];

export const FEED_POSTS: readonly FeedPost[] = [
  {
    id: 'post-logro-mateo',
    title: 'Mateo',
    timestamp: '14:20',
    authorNote: 'publicado por vos',
    recipient: 'Para: familia de Mateo',
    category: 'logro',
    categoryLabel: 'LOGRO',
    body: '¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.',
    avatar: {
      type: 'initial',
      label: 'M',
      backgroundColor: '#a9d9e8',
      foregroundColor: '#1f7a93',
    },
    likesCount: 3,
    commentsCount: 1,
  },
  {
    id: 'post-actividad-mateo',
    title: 'Mateo',
    timestamp: '09:40',
    authorNote: 'publicado por vos',
    recipient: 'Para: familia de Mateo',
    category: 'actividad',
    categoryLabel: 'ACTIVIDAD',
    body: 'Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.',
    avatar: {
      type: 'initial',
      label: 'M',
      backgroundColor: '#a9d9e8',
      foregroundColor: '#1f7a93',
    },
    photo: {
      caption: 'Foto · pintando con témperas',
    },
    likesCount: 5,
    commentsCount: 2,
  },
  {
    id: 'post-anuncio-sala',
    title: 'Anuncio general',
    timestamp: '07:50',
    authorNote: 'publicado por vos',
    recipient: 'Para: toda la sala',
    category: 'anuncio',
    categoryLabel: 'ANUNCIO',
    body: 'El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.',
    avatar: {
      type: 'megaphone',
      backgroundColor: '#ccd8f4',
      foregroundColor: '#4e72c8',
    },
    likesCount: 8,
    commentsCount: 0,
  },
];
