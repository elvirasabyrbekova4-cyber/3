import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { INSTITUTES, UNIVERSITY_IMAGES } from '../data/universityData';
import { RouteId, StudyProgram } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface FacultiesPageProps {
  dict: Dictionary;
  initialInstituteId?: string;
  onNavigate: (route: RouteId) => void;
}

type DegreeFilter = 'all' | StudyProgram['degree'];

export function FacultiesPage({
  dict,
  initialInstituteId,
  onNavigate,
}: FacultiesPageProps) {
  const pageInfo = dict.pages.faculties;
  const [selectedInstId, setSelectedInstId] = useState<string>(
    initialInstituteId || INSTITUTES[0].id
  );
  const [openDeptIndex, setOpenDeptIndex] = useState<number>(0);
  const [degreeFilter, setDegreeFilter] = useState<DegreeFilter>('all');

  useEffect(() => {
    if (initialInstituteId && INSTITUTES.some((i) => i.id === initialInstituteId)) {
      setSelectedInstId(initialInstituteId);
      setOpenDeptIndex(0);
    }
  }, [initialInstituteId]);

  const activeInstitute =
    INSTITUTES.find((i) => i.id === selectedInstId) || INSTITUTES[0];

  const filteredPrograms = activeInstitute.programs.filter(
    (p) => degreeFilter === 'all' || p.degree === degreeFilter
  );

  const degreeLabel = (deg: StudyProgram['degree']) => {
    if (deg === 'bachelor') return dict.common.bachelor;
    if (deg === 'master') return dict.common.master;
    return dict.common.phd;
  };

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Institute Selector Tabs */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div
            role="tablist"
            aria-label="Выбор института или факультета"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {INSTITUTES.map((inst) => {
              const isSelected = inst.id === activeInstitute.id;
              return (
                <button
                  key={inst.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedInstId(inst.id);
                    setOpenDeptIndex(0);
                    setDegreeFilter('all');
                  }}
                  className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F294A] border-[#0F294A] text-white'
                      : 'bg-[#F8FAFC] border-slate-200 text-[#0F294A] hover:border-[#0F294A]'
                  }`}
                >
                  <p
                    className={`font-mono text-xs font-semibold ${
                      isSelected ? 'text-[#F59E0B]' : 'text-[#B45309]'
                    }`}
                  >
                    {inst.shortName}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug">
                    {inst.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Institute Detail */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#B45309]">
                  {activeInstitute.shortName}
                </span>
                <span aria-hidden="true">·</span>
                <span>Директор: {activeInstitute.director}</span>
                <span aria-hidden="true">·</span>
                <span>{activeInstitute.building}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
                {activeInstitute.name}
              </h2>

              <p className="text-base text-slate-700 leading-relaxed">
                {activeInstitute.overview}
              </p>

              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                  Ключевые преимущества
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeInstitute.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#D97706] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SafeImage
                src={
                  activeInstitute.id === 'iceb'
                    ? UNIVERSITY_IMAGES.digitalLab
                    : activeInstitute.id === 'ief'
                    ? UNIVERSITY_IMAGES.conferenceHall
                    : UNIVERSITY_IMAGES.libraryHall
                }
                alt={activeInstitute.name}
                aspectClass="aspect-[4/3] rounded-lg border border-slate-200"
                caption={`${activeInstitute.name} — учебно-исследовательская база`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Departments Accordion & Programs List */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 cols: Departments Accordion */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-1">
                Структура института
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0F294A]">
                Профильные кафедры
              </h3>
            </div>

            <div className="space-y-3">
              {activeInstitute.departments.map((dept, index) => {
                const isOpen = openDeptIndex === index;
                return (
                  <div
                    key={dept.name}
                    className="bg-white border border-slate-200 rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDeptIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#0F294A]">
                        {dept.name}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="text-xs text-slate-500">
                          Заведующий кафедрой: <strong className="text-[#0F294A]">{dept.head}</strong> · {dept.room}
                        </p>
                        <p className="leading-relaxed">{dept.focus}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 7 cols: Degree Programs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-1">
                  Направления подготовки
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F294A]">
                  Образовательные программы
                </h3>
              </div>

              <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg self-start">
                {(
                  [
                    { id: 'all', label: 'Все' },
                    { id: 'bachelor', label: dict.common.bachelor },
                    { id: 'master', label: dict.common.master },
                    { id: 'phd', label: 'PhD' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDegreeFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      degreeFilter === tab.id
                        ? 'bg-[#0F294A] text-white'
                        : 'text-slate-600 hover:text-[#0F294A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredPrograms.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-600">
                По выбранному уровню подготовки в данном институте программ нет. Выберите «Все» или другой институт.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPrograms.map((prog) => (
                  <article
                    key={prog.code}
                    className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-[#B45309]">
                          {prog.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0F294A]">
                          {degreeLabel(prog.degree)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.format}</span>
                      </div>
                      <span className="font-mono font-semibold text-[#0F294A] tabular-nums">
                        {dict.common.ortFrom} {prog.minOrt} · {prog.tuitionSom.toLocaleString('ru-RU')} {dict.common.somPerYear}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl font-semibold text-[#0F294A]">
                      {prog.title}
                    </h4>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {prog.description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs text-slate-500">
                        Кем работать: <span className="text-slate-700">{prog.careerPaths.join(' · ')}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('applicants')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F294A] hover:text-[#B45309] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Рассчитать поступление</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
