import React from 'react';
import { Trophy } from 'lucide-react';
import { NewsType } from '../types/lab';
import { NEWS_TYPES } from '../utils/news';

export default function NewsBadge({ type }: { type: NewsType }) {
  const t = NEWS_TYPES[type];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${t.badge}`}
    >
      {type === 'award' && <Trophy size={12} />}
      {t.label}
    </span>
  );
}
