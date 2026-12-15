import { BookText, Calendar, FileCheck2 } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { SCIENCE_DATA, UNIVERSITY_IMAGES } from '../data/universityData';
import { RouteId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface SciencePageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

export function SciencePage({ dict, onNavigate }: SciencePageProps) {
  const pageInfo = dict.pages.science;

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Research Directions */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Стратегия НИУ
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Приоритетные направления научных исследований
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCIENCE_DATA.directions.map((dir) => (
              <div
                key={dir.index}
                className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#D97706]">
                    {dir.index}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0F294A] leading-snug">
                    {dir.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{dir.lead}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal "Vestnik KEU" & Conference Hall */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              <BookText className="w-4 h-4" />
              <span>Периодическое издание ВАК КР</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              {SCIENCE_DATA.journal.title}
            </h2>
            <p className="font-mono text-xs text-slate-500">
              {SCIENCE_DATA.journal.issn}
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              {SCIENCE_DATA.journal.description}
            </p>
            <div className="pt-2 border-t border-slate-200 text-sm text-slate-600 flex flex-wrap items-center justify-between gap-4">
              <span>{SCIENCE_DATA.journal.periodicity}</span>
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="text-xs font-semibold text-[#0F294A] hover:text-[#B45309] underline underline-offset-4 cursor-pointer"
              >
                Отправить рукопись в редакцию
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={UNIVERSITY_IMAGES.conferenceHall}
              alt="Международная научная конференция в актовом зале НИУ КЭУ"
              aspectClass="aspect-[16/9] rounded-lg border border-slate-200"
              caption="Ежегодные «Рыскулбековские чтения» и пленарные дискуссии в главном корпусе НИУ КЭУ."
            />
          </div>
        </div>
      </section>

      {/* Dissertation Councils & Conferences */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 text-[#0F294A]">
              <FileCheck2 className="w-5 h-5 text-[#D97706]" />
              <h2 className="font-serif text-2xl font-semibold">
                Диссертационный совет и гранты
              </h2>
            </div>

            {SCIENCE_DATA.councils.map((c) => (
              <div key={c.code} className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="font-mono text-sm font-semibold text-[#B45309]">
                  Шифр совета: {c.code}
                </p>
                <p className="text-sm font-medium text-[#0F294A]">{c.note}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{c.specialties}</p>
                <p className="text-xs text-slate-500">Председатель: {c.chair}</p>
              </div>
            ))}

            <div className="pt-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
              <p className="font-semibold text-[#0F294A]">Грантовая поддержка исследований</p>
              <p>
                Университет реализует совместные исследовательские проекты по линии Министерства образования и науки КР, программ Erasmus+ CBHE, Всемирного банка и Фонда Ага Хана.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 text-[#0F294A]">
              <Calendar className="w-5 h-5 text-[#D97706]" />
              <h2 className="font-serif text-2xl font-semibold">
                Ежегодные конференции и форумы
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-100">
              {SCIENCE_DATA.conferences.map((conf) => (
                <div key={conf.title} className="py-4 space-y-1.5">
                  <p className="font-mono text-xs font-semibold text-[#B45309]">
                    {conf.date}
                  </p>
                  <h3 className="text-base font-semibold text-[#0F294A]">{conf.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{conf.topic}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
