import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Lang, NewsItem } from '../types';
import { SafeImage } from './SafeImage';

interface NewsModalProps {
  article: NewsItem | null;
  lang: Lang;
  closeLabel: string;
  onClose: () => void;
}

export function NewsModal({ article, lang, closeLabel, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#091B33]/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-lg border border-slate-200 shadow-2xl">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#B45309]">
              {article.categoryLabel[lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F294A] hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <span>{closeLabel}</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <article className="p-6 sm:p-8 space-y-6">
          <h2
            id="news-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A] leading-tight"
          >
            {article.title}
          </h2>

          {article.image && (
            <SafeImage
              src={article.image}
              alt={article.title}
              aspectClass="aspect-[16/9] rounded-md"
              caption={article.imageCaption}
            />
          )}

          <div className="space-y-4 text-base text-slate-700 leading-[1.75] max-w-prose">
            {article.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#0F294A] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
