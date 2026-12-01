import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NewsItem } from '../types/lab';
import { sortNews, newsTypeOf, toSrc } from '../utils/news';
import NewsBadge from './NewsBadge';

function NewsCard({ item, index }: { item: NewsItem; index: number }) {
  const type = newsTypeOf(item);
  const isAward = type === 'award';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Link
        to={`/news/${item.id}`}
        className={`group flex flex-col h-full overflow-hidden bg-white rounded-2xl border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
          isAward ? 'border-amber-200 hover:border-amber-300' : 'border-slate-100 hover:border-navy/20'
        }`}
      >
        {item.image && (
          <div className="aspect-[16/10] overflow-hidden bg-slate-100">
            <img
              src={toSrc(item.image)}
              alt={item.content}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-center gap-3 mb-3">
            <NewsBadge type={type} />
            <span className="text-xs font-mono text-slate-400">{item.date}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-3 mb-2">{item.content}</h3>
          {item.description && (
            <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{item.description}</p>
          )}
          <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy">
            Read more
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

/** 메인 화면용 News 미리보기: 최신 소식 limit개(기본 3개)를 카드로 보여주고, 전체는 /news 페이지로 */
export default function NewsSection({ news, limit = 3 }: { news: NewsItem[]; limit?: number }) {
  const latest = sortNews(news).slice(0, limit);

  return (
    // scroll-mt: 상단 메뉴바에 제목이 가려지지 않도록 여백
    <section id="news" className="scroll-mt-20 py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-2">News</h2>
            <p className="text-slate-500">Latest updates and achievements from EPASA LAB.</p>
          </div>
          <Link to="/news" className="group inline-flex items-center gap-1 text-navy font-semibold">
            View all news
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {latest.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latest.map((item, i) => (
              <NewsCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-10">No news yet.</p>
        )}
      </div>
    </section>
  );
}
