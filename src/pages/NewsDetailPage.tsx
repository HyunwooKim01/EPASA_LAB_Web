import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { NewsItem } from '../types/lab';
import { sortNews, newsTypeOf, toSrc } from '../utils/news';
import NewsBadge from '../components/NewsBadge';

/** /news/:id : 소식 상세 페이지 */
export default function NewsDetailPage({ news }: { news: NewsItem[] }) {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const sorted = sortNews(news);
  const index = sorted.findIndex((n) => n.id === id);
  if (index === -1) return <Navigate to="/news" replace />;

  const item = sorted[index];
  const newer = sorted[index - 1];
  const older = sorted[index + 1];

  return (
    <article className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          to="/news"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          All News
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <NewsBadge type={newsTypeOf(item)} />
          <time className="text-sm font-mono text-slate-400">{item.date}</time>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-navy leading-tight mb-8">{item.content}</h1>

        {item.image && (
          <img src={toSrc(item.image)} alt={item.content} className="w-full rounded-2xl shadow-sm mb-8" />
        )}

        {item.description && (
          <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-line mb-8">{item.description}</p>
        )}

        {item.gallery && item.gallery.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {item.gallery.map((src) => (
              <img
                key={src}
                src={toSrc(src)}
                alt=""
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            ))}
          </div>
        )}

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            View details
            <ExternalLink size={16} />
          </a>
        )}

        {/* 이전·다음 소식 */}
        <nav className="grid grid-cols-2 gap-4 mt-16 pt-8 border-t border-slate-200">
          <div>
            {newer && (
              <Link to={`/news/${newer.id}`} className="group block">
                <span className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                  <ChevronLeft size={14} /> Newer
                </span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-navy line-clamp-2">
                  {newer.content}
                </span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {older && (
              <Link to={`/news/${older.id}`} className="group block">
                <span className="flex items-center justify-end gap-1 text-xs text-slate-400 mb-1">
                  Older <ChevronRight size={14} />
                </span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-navy line-clamp-2">
                  {older.content}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
