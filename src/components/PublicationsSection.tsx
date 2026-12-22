import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, ExternalLink } from 'lucide-react';
import { Publication } from '../types/lab';

// 최신순: date("2026-11-27")가 있으면 그 날짜, 없으면 연도로 비교합니다.
const sortKey = (p: Publication) => p.date ?? `${p.year}`;
export const sortPublications = (pubs: Publication[]) =>
  [...pubs].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

// 구분 표시(labels) 색. 목록에 없는 글자는 회색으로 나옵니다.
const LABEL_STYLES: Record<string, string> = {
  SCI: 'bg-navy text-white',
  SCIE: 'bg-navy text-white',
  Journal: 'bg-blue-100 text-blue-800',
  Conference: 'bg-emerald-100 text-emerald-800',
  Patent: 'bg-violet-100 text-violet-800',
};

function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="p-6 border-l-4 border-navy bg-white shadow-sm hover:shadow-md transition-all"
    >
      {pub.labels && pub.labels.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {pub.labels.map((label) => (
            <span
              key={label}
              className={`px-2 py-0.5 rounded text-xs font-bold tracking-wide ${
                LABEL_STYLES[label] ?? 'bg-slate-100 text-slate-700'
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      )}
      <div className="flex justify-between items-start gap-4">
        <h4 className="text-lg font-bold text-slate-900 mb-2 leading-tight">{pub.title}</h4>
        {pub.link && (
          <a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Link to ${pub.title}`}
            className="text-navy hover:text-navy-dark shrink-0"
          >
            <ExternalLink size={18} />
          </a>
        )}
      </div>
      <p className="text-slate-700 mb-1">{pub.authors}</p>
      <div className="flex items-center space-x-3 text-sm text-slate-500">
        <span className="font-semibold text-navy">{pub.venue}</span>
        <span>•</span>
        <span>{pub.year}</span>
      </div>
      {pub.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {pub.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded uppercase tracking-wider font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function PublicationsSection({ publications }: { publications: Publication[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  // 검색 필터 + 최신순 정렬 + 연도별 묶기
  const byYear = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = q
      ? publications.filter((p) =>
          [p.title, p.authors, p.venue, ...p.tags].some((f) => f.toLowerCase().includes(q))
        )
      : publications;

    const groups: { year: number; items: Publication[] }[] = [];
    sortPublications(list).forEach((pub) => {
      const last = groups[groups.length - 1];
      if (last && last.year === pub.year) last.items.push(pub);
      else groups.push({ year: pub.year, items: [pub] });
    });
    return groups;
  }, [publications, searchTerm]);

  return (
    <section id="publications" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Publications (2026~)</h2>
            <p className="text-slate-500">Our latest contributions to the scientific community.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search papers..."
              value={searchTerm}
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy/20 w-full md:w-64"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {byYear.length === 0 ? (
          <p className="text-center text-slate-400 py-16">No publications found.</p>
        ) : (
          <div className="space-y-12">
            {byYear.map((group) => (
              <div key={group.year}>
                <h3 className="text-xl font-bold text-navy mb-6 flex items-baseline gap-2">
                  {group.year}
                  <span className="text-sm font-normal text-slate-400">({group.items.length})</span>
                </h3>
                <div className="space-y-6">
                  {group.items.map((pub) => (
                    <PublicationCard key={pub.id} pub={pub} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
