export type FeedPostCategory = 'logro' | 'actividad' | 'anuncio';

export type SidebarIconName = 'home' | 'children' | 'notices' | 'account';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: SidebarIconName;
  route?: string;
  exactMatch?: boolean;
}

export interface ClassroomProfile {
  brandName: string;
  roomName: string;
  eyebrow: string;
  greeting: string;
  summary: string;
  teacherName: string;
  teacherRole: string;
  teacherInitial: string;
  composerPlaceholder: string;
}

export interface FeedPostAvatar {
  type: 'initial' | 'megaphone';
  label?: string;
  backgroundColor: string;
  foregroundColor: string;
}

export interface FeedPostPhotoPlaceholder {
  caption: string;
}

export interface FeedPost {
  id: string;
  title: string;
  timestamp: string;
  authorNote: string;
  recipient: string;
  category: FeedPostCategory;
  categoryLabel: string;
  body: string;
  avatar: FeedPostAvatar;
  photo?: FeedPostPhotoPlaceholder;
  likesCount: number;
  commentsCount: number;
}
