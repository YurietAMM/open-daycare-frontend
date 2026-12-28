export type ChildAvatarTone = 'blue' | 'pink' | 'green' | 'yellow' | 'purple';

export type ChildBadgeTone = 'allergy' | 'link';

export type LinkedParentStatusTone = 'active' | 'pending';

export interface ChildBadge {
  label: string;
  tone: ChildBadgeTone;
}

export interface ChildSummary {
  id: string;
  fullName: string;
  initial: string;
  avatarTone: ChildAvatarTone;
  ageLabel: string;
  parentsSummary: string;
  badge?: ChildBadge;
}

export interface ChildProfileDetailRow {
  label: string;
  value: string;
}

export interface LinkedParentItem {
  id: string;
  fullName: string;
  initial: string;
  avatarColor: string;
  relationStatus: string;
  badgeLabel: string;
  badgeTone: LinkedParentStatusTone;
}

export interface ChildProfileDefaults {
  avatarInitial: string;
  avatarTone: ChildAvatarTone;
  subtitle: string;
  allergyTitle: string;
  allergyDescription: string;
  detailRows: readonly ChildProfileDetailRow[];
  linkedParents: readonly LinkedParentItem[];
}
