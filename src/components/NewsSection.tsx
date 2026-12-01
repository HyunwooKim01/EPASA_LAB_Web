import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Trophy, ExternalLink, ArrowRight } from 'lucide-react';
import { NewsItem } from '../types/lab';

// "2026-12-01" 형식이라 문자열 비교로 최신순 정렬이 됩니다.
export const byDateDesc = (a: NewsItem, b: NewsItem) => b.date.localeCompare(a.date);

// "images/..."처럼 적어도 어느 주소에서나 사진이 보이도록 앞에 / 를 붙여줍니다.
const toSrc = (path: string) =>
  path.startsWith('http') || path.startsWith('/') ? path : `/${path}`;

// 수상 카드로 보여줄 최대 개수 (나머지 수상 소식은 아래 목록에 나옵니다)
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

function NewsRow({ item }: { item: NewsItem }) {
  const isAward = item.type === 'award';
  const text = (
    <span className={`leading-relaxed ${isAward ? 'text-amber-800 font-semibold' : 'text-slate-700'}`}>
      {item.content}
    </span>
  );

  return (
    <li className="flex items-center gap-4 md:gap-6 py-5">
      <span className="w-24 shrink-0 text-sm font-mono text-slate-400">{item.date}</span>
      <div className="flex-1 min-w-0 flex items-start gap-2">
        {isAward && <Trophy size={16} className="text-amber-500 mt-1 shrink-0" />}
        {item.link ? (
          <a href={item.link} target="_blank" rel="noreferrer" className="hover:underline">
            {text}
            <ExternalLink size={14} className="inline ml-1.5 -mt-0.5 text-slate-400" />
          </a>
        ) : (
          text
        )}
      </div>
      {item.image && (
        <img
          src={toSrc(item.image)}
          alt=""
          loading="lazy"
          className="hidden sm:block w-24 h-16 shrink-0 rounded-lg object-cover"
        />
      )}
    </li>
  );
}

/**
 * News 섹션
 * - limit을 주면 최신 limit개만 보여주고, 더 있으면 "View all" 버튼으로 /news 페이지 연결 (메인 화면용)
 * - limit이 없으면 전체 소식 (/news 페이지용)
 */
export default function NewsSection({ news, limit }: { news: NewsItem[]; limit?: number }) {
  const sorted = [...news].sort(byDateDesc);
  const awards = sorted.filter((n) => n.type === 'award').slice(0, MAX_AWARD_CARDS);
  const list = limit ? sorted.slice(0, limit) : sorted;
  const hasMore = limit !== undefined && sorted.length > limit;

  return (
    // scroll-mt: 상단 메뉴바에 제목이 가려지지 않도록 여백
    <section id="news" className="scroll-mt-20 py-20 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-2">News</h2>
            <p className="text-slate-500">Latest updates and achievements from EPASA LAB.</p>
          </div>
          {hasMore && (
            <Link
              to="/news"
              className="group inline-flex items-center gap-1 text-navy font-semibold text-sm"
            >
              View all news
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* 수상 소식: 카드로 강조 */}
        {awards.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-5 text-amber-700 font-bold text-sm tracking-wider">
              <Trophy size={18} />
              <span>AWARDS &amp; HONORS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {awards.map((item, i) => (
                <AwardCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* 전체 소식 목록 (최신순) */}
        {list.length > 0 ? (
          <ul className="divide-y divide-slate-100 border-y border-slate-100">
            {list.map((item) => (
              <NewsRow key={item.id} item={item} />
            ))}
          </ul>
        ) : (
          <p className="text-slate-400 text-center py-10">No news yet.</p>
        )}
      </div>
    </section>
  );
}
