import { Award, ShieldCheck } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import {
  ACCREDITATIONS,
  HISTORY_TIMELINE,
  RECTORATE,
  UNIVERSITY_IMAGES,
} from '../data/universityData';
import { RouteId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

export function AboutPage({ dict, onNavigate }: AboutPageProps) {
  const pageInfo = dict.pages.about;

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Mission & Institutional Overview */}
      <section className="bg-white py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
                Миссия и академическое призвание
              </h2>
              <p className="text-base text-slate-700 leading-[1.75]">
                Миссия НИУ «Кыргызский экономический университет им. М. Рыскулбекова» заключается в подготовке конкурентоспособных кадров новой генерации и проведении фундаментальных и прикладных исследований, способствующих устойчивому социально-экономическому развитию Кыргызской Республики и стран Центральной Азии.
              </p>

              <blockquote className="py-6 border-y border-slate-200">
                <p className="font-serif italic text-xl sm:text-2xl text-[#0F294A] leading-snug">
                  «Соединяя академическую школу, цифровую аналитику и открытость миру, мы формируем экономическую элиту независимого Кыргызстана.»
                </p>
                <footer className="mt-3 text-xs font-medium text-slate-500">
                  Учёный совет НИУ КЭУ им. М. Рыскулбекова
                </footer>
              </blockquote>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Университет носит имя выдающегося учёного-экономиста, первого доктора экономических наук из числа кыргызов, ректора и государственного деятеля Мусы Рыскулбековича Рыскулбекова.
              </p>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={UNIVERSITY_IMAGES.libraryHall}
                alt="Читальный зал Научной библиотеки НИУ КЭУ им. М. Рыскулбекова"
                aspectClass="aspect-[4/3] rounded-lg border border-slate-200"
                caption="Рис. 1 — Научная библиотека и исследовательский читальный зал главного кампуса."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Хронология становления
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              От техникума 1953 года до Научно-исследовательского университета
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-lg px-6 sm:px-8">
            {HISTORY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#D97706] tabular-nums">
                    {milestone.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-base sm:text-lg font-semibold text-[#0F294A]">
                    {milestone.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rectorate */}
      <section className="bg-white py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Руководство университета
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Ректорат НИУ КЭУ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RECTORATE.map((person) => (
              <div
                key={person.name}
                className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#B45309] mb-1">
                    {person.degree}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#0F294A]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {person.role}
                  </p>
                </div>
                <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {person.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses & Accreditations */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Гарантия качества образования
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Лицензии и аккредитации
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.code}
                className="bg-white border border-slate-200 rounded-lg p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-md bg-[#0F294A] text-[#F59E0B] flex items-center justify-center shrink-0">
                  {acc.code.includes('Eduniversal') ? (
                    <Award className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="font-mono text-xs font-medium text-[#B45309]">
                    {acc.code}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#0F294A]">
                    {acc.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {acc.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
