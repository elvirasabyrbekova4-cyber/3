import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { NEWS_ITEMS } from '../data/universityData';
import { Lang, NewsCategory, NewsItem, RouteId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface NewsPageProps {
  dict: Dictionary;
  lang: Lang;
  onNavigate: (route: RouteId) => void;
  onOpenNews: (article: NewsItem) => void;
}

const CATEGORIES: { id: NewsCategory; label: Record<Lang, string> }[] = [
  { id: 'all', label: { ru: 'Все', kg: 'Баары', en: 'All' } },
  { id: 'science', label: { ru: 'Наука', kg: 'Илим', en: 'Research' } },
  { id: 'applicants', label: { ru: 'Абитуриентам', kg: 'Абитуриенттерге', en: 'Admissions' } },
  { id: 'events', label: { ru: 'События', kg: 'Иш-чаралар', en: 'Events' } },
];

export function NewsPage({ dict, lang, onNavigate, onOpenNews }: NewsPageProps) {
  const pageInfo = dict.pages.news;
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Категории новостей"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#0F294A] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по заголовкам..."
              aria-label="Поиск по новостям"
              className="w-full pl-9 pr-3 py-2 text-sm text-[#0F294A] bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F294A] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* News Feed */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredNews.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-10 text-center space-y-3">
              <p className="text-base font-medium text-[#0F294A]">
                По вашему запросу публикаций не найдено
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 hover:border-[#0F294A] rounded-lg overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    {item.image && (
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        aspectClass="aspect-[4/3]"
                      />
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                        <span className="font-semibold text-[#B45309]">
                          {item.categoryLabel[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.readTime}</span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold text-[#0F294A] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenNews(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F294A] hover:text-[#B45309] transition-colors cursor-pointer"
                    >
                      <span>{dict.home.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
