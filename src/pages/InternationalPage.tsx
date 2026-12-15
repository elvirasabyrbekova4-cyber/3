import { useState } from 'react';
import { Globe2, PlaneTakeoff, GraduationCap } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { INTERNATIONAL_DATA } from '../data/universityData';
import { RouteId } from '../types';
import { PageHeader } from '../components/PageHeader';

interface InternationalPageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

type RegionFilter = 'all' | 'europe' | 'cis' | 'asia';

const PARTNER_UNIVERSITIES: {
  name: string;
  country: string;
  region: Exclude<RegionFilter, 'all'>;
  programType: string;
}[] = [
  {
    name: 'Финансовый университет при Правительстве РФ',
    country: 'Москва, Россия',
    region: 'cis',
    programType: 'Двойной диплом · Финансы и кредит',
  },
  {
    name: 'Университет Нархоз (КазЭУ им. Т. Рыскулова)',
    country: 'Алматы, Казахстан',
    region: 'cis',
    programType: 'Академический обмен · Экономика и менеджмент',
  },
  {
    name: 'Университет Кобленца (Universität Koblenz)',
    country: 'Кобленц, Германия',
    region: 'europe',
    programType: 'Erasmus+ KA171 · Цифровая экономика',
  },
  {
    name: 'Университет Норд (Nord University)',
    country: 'Будё, Норвегия',
    region: 'europe',
    programType: 'Совместные исследования · Устойчивое развитие',
  },
  {
    name: 'Университет Кастилия-Ла-Манча',
    country: 'Толедо, Испания',
    region: 'europe',
    programType: 'Erasmus+ · Туризм и бизнес-администрирование',
  },
  {
    name: 'Университет Акдениз (Akdeniz University)',
    country: 'Анталья, Турция',
    region: 'asia',
    programType: 'Программа Мевляна / Стажировки в гостеприимстве',
  },
  {
    name: 'Международный исламский университет Малайзии',
    country: 'Куала-Лумпур, Малайзия',
    region: 'asia',
    programType: 'Исламский банкинг и аудит · Обмен',
  },
  {
    name: 'Синьцзянский университет финансов и экономики',
    country: 'Урумчи, Китай',
    region: 'asia',
    programType: 'Логистика Экономического пояса Шёлкового пути',
  },
];

export function InternationalPage({ dict, onNavigate }: InternationalPageProps) {
  const pageInfo = dict.pages.international;
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');

  const filteredPartners = PARTNER_UNIVERSITIES.filter(
    (p) => regionFilter === 'all' || p.region === regionFilter
  );

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Exchange & Double Degree Programs */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Академическая мобильность
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Программы обмена и двойных дипломов
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTERNATIONAL_DATA.programs.map((prog, idx) => (
              <div
                key={prog.title}
                className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#0F294A] mb-4">
                    {idx === 0 ? (
                      <PlaneTakeoff className="w-4 h-4 text-[#D97706]" />
                    ) : idx === 1 ? (
                      <GraduationCap className="w-4 h-4 text-[#D97706]" />
                    ) : (
                      <Globe2 className="w-4 h-4 text-[#D97706]" />
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F294A] leading-snug">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#B45309]">
                    {prog.partners}
                  </p>
                </div>
                <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {prog.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Directory with Filter */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                География сотрудничества
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
                Ключевые университеты-партнёры
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start">
              {(
                [
                  { id: 'all', label: 'Все регионы' },
                  { id: 'europe', label: 'Европа (Erasmus+)' },
                  { id: 'cis', label: 'СНГ и ЕАЭС' },
                  { id: 'asia', label: 'Азия и Турция' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegionFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    regionFilter === tab.id
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPartners.map((partner) => (
              <div
                key={partner.name}
                className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#0F294A]">
                    {partner.name}
                  </h3>
                  <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {partner.country}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#B45309]">
                  {partner.programType}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foreign Students Conditions */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              International Admissions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Условия обучения для иностранных граждан
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              В НИУ КЭУ обучаются студенты из Казахстана, Узбекистана, России, Таджикистана, Китая, Индии и Пакистана. Отдел международных связей обеспечивает полное административное и визовое сопровождение с момента подачи заявки.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contacts')}
              className="mt-2 inline-flex items-center px-5 py-2.5 text-xs font-semibold text-white bg-[#0F294A] hover:bg-[#163965] rounded-md transition-colors cursor-pointer"
            >
              Связаться с международным отделом
            </button>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-lg divide-y divide-slate-200">
            {INTERNATIONAL_DATA.foreignStudents.map((row) => (
              <div
                key={row.label}
                className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              >
                <p className="sm:col-span-4 text-sm font-semibold text-[#0F294A]">
                  {row.label}
                </p>
                <p className="sm:col-span-8 text-sm text-slate-700 leading-relaxed">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
