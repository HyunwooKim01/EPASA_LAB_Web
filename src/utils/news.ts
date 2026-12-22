import { NewsItem, NewsType } from '../types/lab';

// "2026-12-01" 형식이라 문자열 비교로 최신순 정렬이 됩니다.
export const byDateDesc = (a: NewsItem, b: NewsItem) => b.date.localeCompare(a.date);

export const sortNews = (news: NewsItem[]) => [...news].sort(byDateDesc);

export const newsTypeOf = (item: NewsItem): NewsType => item.type ?? 'news';

// "images/..."처럼 적어도 어느 주소에서나 사진이 보이도록 앞에 / 를 붙여줍니다.
export const toSrc = (path: string) =>
  path.startsWith('http') || path.startsWith('/') ? path : `/${path}`;

// 종류별 표시 이름과 색 (탭 순서도 이 순서를 따릅니다)
export const NEWS_TYPES: Record<NewsType, { label: string; badge: string }> = {
  award: { label: 'Award', badge: 'bg-amber-100 text-amber-800' },
  paper: { label: 'Paper', badge: 'bg-blue-100 text-blue-800' },
  patent: { label: 'Patent', badge: 'bg-violet-100 text-violet-800' },
  member: { label: 'Member', badge: 'bg-emerald-100 text-emerald-800' },
  news: { label: 'News', badge: 'bg-slate-100 text-slate-700' },
};
