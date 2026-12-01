import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { NewsItem, NewsType } from '../types/lab';
import { sortNews, newsTypeOf, toSrc, NEWS_TYPES } from '../utils/news';
import NewsBadge from '../components/NewsBadge';

type Tab = 'all' | NewsType;

/** /news : 전체 소식 목록 (종류별 탭) */
export default function NewsPage({ news }: { news: NewsItem[] }) {
  const [tab, setTab] = useState<Tab>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sorted = sortNews(news);
  const count = (t: Tab) => (t === 'all' ? sorted.length : sorted.filter((n) => newsTypeOf(n) === t).length);

  // 소식이 1건 이상 있는 종류만 탭으로 보여줍니다.
  const tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'All' },
    ...(Object.keys(NEWS_TYPES) as NewsType[])
      .filter((t) => count(t) > 0)
      .map((t) => ({ key: t, label: NEWS_TYPES[t].label })),
  ];

  const list = tab === 'all' ? sorted : sorted.filter((n) => newsTypeOf(n) === tab);

  return (
    <section className="pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2">News</h1>
        <p className="text-slate-500 mb-8">Papers, awards, and other updates from EPASA LAB.</p>

        <div role="tablist" className="flex gap-1 mb-8 border-b border-slate-200 overflow-x-auto">
          {tabs.map(({ key, label }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(key)}
                className={`px-4 py-2 -mb-px border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active ? 'border-navy text-navy' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {label}
                <span
                  className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                    active ? 'bg-navy text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count(key)}
                </span>
              </button>
            );
          })}
        </div>

        {list.length === 0 ? (
          <p className="text-slate-400 text-center py-16">No news yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100 border-y border-slate-100">
            {list.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/news/${item.id}`}
                  className="group flex items-center gap-4 md:gap-6 py-5 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <span className="hidden sm:block w-24 shrink-0 text-sm font-mono text-slate-400">{item.date}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <NewsBadge type={newsTypeOf(item)} />
                      <span className="sm:hidden text-xs font-mono text-slate-400">{item.date}</span>
                    </div>
                    <p className="font-semibold text-slate-800 group-hover:text-navy transition-colors">
                      {item.content}
                    </p>
                    {item.description && (
                      <p className="text-sm text-slate-500 mt-1 truncate">{item.description}</p>
                    )}
                  </div>
                  {item.image && (
                    <img
                      src={toSrc(item.image)}
                      alt=""
                      loading="lazy"
                      className="hidden sm:block w-28 h-20 shrink-0 rounded-lg object-cover"
                    />
                  )}
                  <ChevronRight size={18} className="shrink-0 text-slate-300 group-hover:text-navy transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
