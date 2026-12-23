export type NoticeCategory = 'general' | 'meeting' | 'works' | 'emergency';

export interface NoticeCategoryInfo {
  en: string;
  hi: string;
  shortEn: string;
  shortHi: string;
  icon: string;
}

export const NOTICE_CATEGORIES: Record<NoticeCategory, NoticeCategoryInfo> = {
  general: {
    en: 'General',
    hi: 'सामान्य',
    shortEn: 'General notices',
    shortHi: 'सामान्य सूचनाएँ',
    icon: 'megaphone',
  },
  meeting: {
    en: 'Meeting',
    hi: 'बैठक',
    shortEn: 'Meetings',
    shortHi: 'बैठकें',
    icon: 'users',
  },
  works: {
    en: 'Works & tenders',
    hi: 'निर्माण व टेंडर',
    shortEn: 'Works & tenders',
    shortHi: 'निर्माण व टेंडर',
    icon: 'building',
  },
  emergency: {
    en: 'Emergency',
    hi: 'आपातकालीन',
    shortEn: 'Emergency',
    shortHi: 'आपातकालीन',
    icon: 'alert-triangle',
  },
};

export const NOTICE_FILTER_ORDER: Array<'all' | NoticeCategory> = [
  'all',
  'general',
  'meeting',
  'works',
  'emergency',
];

/** Pinned items first, emergency pinned items at the very top, then newest first. */
export function sortNotices<T extends { data: { date: Date; pinned: boolean; category: NoticeCategory } }>(
  entries: T[],
): T[] {
  return [...entries].sort((a, b) => {
    const aEmergency = a.data.pinned && a.data.category === 'emergency' ? 1 : 0;
    const bEmergency = b.data.pinned && b.data.category === 'emergency' ? 1 : 0;
    if (aEmergency !== bEmergency) return bEmergency - aEmergency;
    if (a.data.pinned !== b.data.pinned) return Number(b.data.pinned) - Number(a.data.pinned);
    return b.data.date.getTime() - a.data.date.getTime();
  });
}
