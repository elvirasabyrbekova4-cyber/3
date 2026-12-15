import { ArrowRight, ChevronRight } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { INSTITUTES, NEWS_ITEMS, UNIVERSITY_IMAGES } from '../data/universityData';
import { Lang, NewsItem, RouteId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  dict: Dictionary;
  lang: Lang;
  onNavigate: (route: RouteId, instituteId?: string) => void;
  onOpenNews: (article: NewsItem) => void;
}

export function HomePage({ dict, lang, onNavigate, onOpenNews }: HomePageProps) {
  const featuredNews = NEWS_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Hero Split Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-3">
                {dict.hero.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#0F294A] leading-[1.12]">
                {dict.hero.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {dict.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('applicants')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F294A] hover:bg-[#163965] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A]"
                >
                  <span>{dict.hero.primaryBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('faculties')}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-sm font-semibold text-[#0F294A] border border-slate-300 hover:border-[#0F294A] bg-white rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{dict.hero.secondaryBtn}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-lg overflow-hidden border border-slate-200 bg-[#0F294A]">
                <img
                  src={UNIVERSITY_IMAGES.campusLife}
                  alt={dict.hero.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091B33]/80 via-[#091B33]/15 to-transparent pointer-events-none"
                />
                <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm text-white/95 font-medium">
                  {dict.hero.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section className="bg-[#0F294A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {dict.stats.map((stat, idx) => (
              <div key={idx} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#F59E0B] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutes & Faculties Showcase */}
      <section className="bg-[#F8FAFC] py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                {dict.home.institutesKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F294A]">
                {dict.home.institutesTitle}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {dict.home.institutesLead}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('faculties')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F294A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{dict.home.allFacultiesBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTITUTES.map((inst, index) => (
              <button
                key={inst.id}
                type="button"
                onClick={() => onNavigate('faculties', inst.id)}
                className="group text-left bg-white border border-slate-200 hover:border-[#0F294A] rounded-lg p-6 sm:p-7 transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                    <span className="font-mono font-semibold text-[#B45309] tabular-nums">
                      0{index + 1} · {inst.shortName}
                    </span>
                    <span className="tabular-nums">
                      {inst.departments.length} {dict.common.departmentsCount.toLowerCase()} ·{' '}
                      {inst.programs.length} {dict.common.programsCount.toLowerCase()}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F294A] group-hover:text-[#163965] leading-snug">
                    {inst.name}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {inst.overview}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-[#0F294A]">
                  <span className="text-slate-500">{inst.building}</span>
                  <span className="inline-flex items-center gap-1 text-[#0F294A] group-hover:text-[#B45309] font-semibold">
                    Подробнее <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News & Announcements */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                {dict.home.newsKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F294A]">
                {dict.home.newsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F294A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{dict.home.allNewsBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredNews.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-slate-200 rounded-lg overflow-hidden bg-white hover:border-[#0F294A] transition-colors duration-150"
              >
                <div>
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                      <span className="font-semibold text-[#B45309]">
                        {item.categoryLabel[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F294A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2">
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
        </div>
      </section>

      {/* Admission Callout Section */}
      <section className="bg-[#F8FAFC] border-t border-slate-200 py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F294A] text-white rounded-lg p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-2">
                2026–2027
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                {dict.home.admissionBannerTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {dict.home.admissionBannerDesc}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('applicants')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{dict.home.admissionBannerBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
