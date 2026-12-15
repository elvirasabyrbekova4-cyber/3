import { useMemo, useState } from 'react';
import { BookOpen, GraduationCap, Home, Users } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import {
  INSTITUTES,
  SCHEDULE_DATA,
  STUDENT_LIFE,
  UNIVERSITY_IMAGES,
} from '../data/universityData';
import { RouteId, ScheduleSlot } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface StudentsPageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

const COURSES: { id: ScheduleSlot['course']; label: string }[] = [
  { id: '1', label: '1 курс' },
  { id: '2', label: '2 курс' },
  { id: '3', label: '3 курс' },
  { id: '4', label: '4 курс' },
  { id: 'm1', label: 'Магистратура 1' },
  { id: 'm2', label: 'Магистратура 2' },
];

export function StudentsPage({ dict, onNavigate }: StudentsPageProps) {
  const pageInfo = dict.pages.students;
  const [courseFilter, setCourseFilter] = useState<'all' | ScheduleSlot['course']>('all');
  const [instituteFilter, setInstituteFilter] = useState<string>('all');

  const filteredSchedule = useMemo(() => {
    return SCHEDULE_DATA.filter(
      (slot) =>
        (courseFilter === 'all' || slot.course === courseFilter) &&
        (instituteFilter === 'all' || slot.instituteId === instituteFilter)
    );
  }, [courseFilter, instituteFilter]);

  const getInstituteShort = (id: string) =>
    INSTITUTES.find((i) => i.id === id)?.shortName || id.toUpperCase();

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Interactive Schedule Filter */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                Осенний / Весенний семестр
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
                Интерактивное расписание занятий
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCourseFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    courseFilter === 'all'
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  Все курсы
                </button>
                {COURSES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCourseFilter(c.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      courseFilter === c.id
                        ? 'bg-[#0F294A] text-white'
                        : 'text-slate-600 hover:text-[#0F294A]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <select
                aria-label="Фильтр по институту"
                value={instituteFilter}
                onChange={(e) => setInstituteFilter(e.target.value)}
                className="px-3 py-2 text-xs font-medium text-[#0F294A] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
              >
                <option value="all">Все институты</option>
                {INSTITUTES.slice(0, 3).map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.shortName} — {inst.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredSchedule.length === 0 ? (
            <div className="border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-600 bg-[#F8FAFC]">
              По выбранным параметрам занятий не найдено. Сбросьте фильтр курса или института.
            </div>
          ) : (
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5">День / Время</th>
                      <th className="py-3.5 px-5">Курс / Институт</th>
                      <th className="py-3.5 px-5">Дисциплина</th>
                      <th className="py-3.5 px-5">Аудитория</th>
                      <th className="py-3.5 px-5">Преподаватель</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredSchedule.map((slot) => (
                      <tr key={slot.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-4 px-5 whitespace-nowrap">
                          <p className="font-semibold text-[#0F294A]">{slot.day}</p>
                          <p className="text-xs font-mono text-[#B45309] tabular-nums mt-0.5">
                            {slot.time}
                          </p>
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap text-xs text-slate-600">
                          <span className="font-semibold text-[#0F294A]">
                            {COURSES.find((c) => c.id === slot.course)?.label}
                          </span>
                          <span className="mx-1.5 text-slate-400">·</span>
                          <span>{getInstituteShort(slot.instituteId)}</span>
                        </td>
                        <td className="py-4 px-5">
                          <p className="font-medium text-[#0F294A]">{slot.subject}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{slot.type}</p>
                        </td>
                        <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                          {slot.room}
                        </td>
                        <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                          {slot.lecturer}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Scholarships */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Материальная поддержка
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Стипендии и академические льготы
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_LIFE.scholarships.map((sch) => (
              <div
                key={sch.title}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <GraduationCap className="w-6 h-6 text-[#D97706] mb-3" />
                  <h3 className="font-serif text-xl font-semibold text-[#0F294A]">
                    {sch.title}
                  </h3>
                  <p className="mt-2 font-mono text-sm font-semibold text-[#B45309] tabular-nums">
                    {sch.amount}
                  </p>
                </div>
                <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {sch.criteria}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Library, Dormitory & Clubs */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SafeImage
              src={UNIVERSITY_IMAGES.libraryHall}
              alt="Научная библиотека и студенческий кампус НИУ КЭУ"
              aspectClass="aspect-[4/3] rounded-lg border border-slate-200"
              caption="Научная библиотека НИУ КЭУ: доступ к международным наукометрическим базам и читальный зал."
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Инфраструктура, общежитие и студенческие клубы
            </h2>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {STUDENT_LIFE.campusServices.map((srv, idx) => (
                <div key={srv.title} className="py-5 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#0F294A] shrink-0">
                    {idx === 0 ? (
                      <BookOpen className="w-4 h-4" />
                    ) : idx === 1 ? (
                      <Home className="w-4 h-4" />
                    ) : (
                      <Users className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[#0F294A]">{srv.title}</h3>
                      <span className="text-xs text-[#B45309] font-medium">· {srv.hours}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{srv.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
