import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Trophy, ExternalLink } from 'lucide-react';
import { NewsItem } from '../types/lab';

// "2026-12-01" 형식이라 문자열 비교로 최신순 정렬이 됩니다.
const byDateDesc = (a: NewsItem, b: NewsItem) => b.date.localeCompare(a.date);

// "images/..."처럼 적어도 어느 주소에서나 사진이 보이도록 앞에 / 를 붙여줍니다.
const toSrc = (path: string) =>
  path.startsWith('http') || path.startsWith('/') ? path : `/${path}`;

// 수상 카드로 보여줄 최대 개수 (나머지 수상 소식은 아래 뉴스 줄에 나옵니다)
const MAX_AWARD_CARDS = 3;

function AwardCard({ item, index }: { item: NewsItem; index: number }) {
  const inner = (
    <>
      {item.image && (
        <div className="aspect-[4/3] overflow-hidden bg-amber-50">
          <img
            src={toSrc(item.image)}
            alt={item.content}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-amber-600">
            <Trophy size={20} />
            <span className="text-xs font-mono text-amber-700/70">{item.date}</span>
          </div>
          {item.link && <ExternalLink size={16} className="text-amber-500 shrink-0" />}
        </div>
        <p className="text-slate-800 font-semibold leading-snug">{item.content}</p>
      </div>
    </>
  );

  const className =
    'group block h-full overflow-hidden bg-white rounded-2xl border border-amber-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      {item.link ? (
        <a href={item.link} target="_blank" rel="noreferrer" className={className}>
          {inner}
        </a>
      ) : (
        <div className={className}>{inner}</div>
      )}
    </motion.div>
  );
}

export default function NewsSection({ news }: { news: NewsItem[] }) {
  const awards = news.filter((n) => n.type === 'award').sort(byDateDesc).slice(0, MAX_AWARD_CARDS);
  const latest = [...news].sort(byDateDesc);

  return (
    <>
      {/* 수상 소식: 대문 바로 아래에 카드로 강조 */}
      {awards.length > 0 && (
        <section className="py-10 bg-gradient-to-b from-amber-50 to-white border-b border-amber-100 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-2 mb-6 text-amber-700 font-bold text-sm tracking-wider">
              <Trophy size={18} />
              <span>AWARDS &amp; HONORS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {awards.map((item, i) => (
                <AwardCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 전체 소식: 최신순, 수상 소식은 트로피 아이콘으로 표시 */}
      <section className="py-8 bg-white border-b border-slate-100 shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex-shrink-0 flex items-center space-x-2 px-4 py-1.5 bg-navy/5 text-navy rounded-full font-bold text-sm">
              <Calendar size={16} />
              <span>LATEST NEWS</span>
            </div>
            {latest.map((item) => {
              const isAward = item.type === 'award';
              const text = (
                <span className={isAward ? 'text-amber-700 font-semibold' : 'text-slate-700 font-medium'}>
                  {item.content}
                </span>
              );
              return (
                <div key={item.id} className="flex-shrink-0 flex items-center space-x-3 text-sm">
                  <span className="text-slate-400 font-mono">{item.date}</span>
                  {isAward && <Trophy size={14} className="text-amber-500" />}
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noreferrer" className="hover:underline">
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                  <span className="text-slate-200">|</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
