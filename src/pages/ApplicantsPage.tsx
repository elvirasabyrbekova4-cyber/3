import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Calculator } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { ADMISSION_RULES, INSTITUTES } from '../data/universityData';
import { RouteId, StudyProgram } from '../types';
import { PageHeader } from '../components/PageHeader';

interface ApplicantsPageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

type InterestKey = 'all' | StudyProgram['interestTags'][number];

const INTEREST_OPTIONS: { key: InterestKey; label: string }[] = [
  { key: 'all', label: 'Все профили' },
  { key: 'finance', label: 'Финансы и банки' },
  { key: 'it', label: 'IT и цифровая экономика' },
  { key: 'analytics', label: 'Аналитика данных' },
  { key: 'management', label: 'Менеджмент и бизнес' },
  { key: 'tourism', label: 'Туризм и сервис' },
  { key: 'law', label: 'Бизнес-право' },
];

export function ApplicantsPage({ dict, onNavigate }: ApplicantsPageProps) {
  const pageInfo = dict.pages.applicants;
  const [ortScore, setOrtScore] = useState<number>(132);
  const [interest, setInterest] = useState<InterestKey>('all');
  const [formatPref, setFormatPref] = useState<'all' | 'fulltime' | 'distance'>('all');

  const allPrograms = useMemo(() => {
    return INSTITUTES.flatMap((inst) =>
      inst.programs.map((prog) => ({
        ...prog,
        instituteName: inst.name,
        instituteShort: inst.shortName,
      }))
    );
  }, []);

  const matchedPrograms = useMemo(() => {
    return allPrograms
      .filter((p) => p.degree === 'bachelor')
      .filter((p) => interest === 'all' || p.interestTags.includes(interest))
      .filter((p) => {
        if (formatPref === 'distance') return p.format.toLowerCase().includes('заоч') || p.format.toLowerCase().includes('дист');
        if (formatPref === 'fulltime') return p.format.toLowerCase().includes('очн');
        return true;
      })
      .map((p) => ({
        ...p,
        eligible: ortScore >= p.minOrt,
        grantEligible: ortScore >= 130 && p.degree === 'bachelor' && !p.code.includes('-З'),
        delta: ortScore - p.minOrt,
      }))
      .sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.minOrt - b.minOrt);
  }, [allPrograms, ortScore, interest, formatPref]);

  const eligibilitySummary = useMemo(() => {
    if (ortScore >= 130) {
      return {
        status: 'Высокие шансы на бюджет и любые контрактные программы',
        detail:
          'С результатом 130+ баллов ОРТ вы проходите минимальный порог для участия в конкурсе на государственные грантовые (бюджетные) места и все контрактные направления НИУ КЭУ.',
        ok: true,
      };
    }
    if (ortScore >= 115) {
      return {
        status: 'Доступны все контрактные очные программы экономики, права и бизнеса',
        detail:
          'Ваш балл достаточен для поступления на очную контрактную форму большинства направлений (кроме «Прикладной информатики», где порог 120 баллов).',
        ok: true,
      };
    }
    if (ortScore >= 105) {
      return {
        status: 'Доступна заочная форма с ДОТ (или колледж КЭУ)',
        detail:
          'При результате от 105 до 114 баллов рекомендуем дистанционную заочную программу или поступление в Колледж экономики и сервиса КЭУ с последующим ускоренным переводом на 2–3 курс.',
        ok: true,
      };
    }
    return {
      status: 'Балл ниже порога ОРТ для вузов — доступно СПО (Колледж КЭУ)',
      detail:
        'Для программ высшего образования минимальный порог ОРТ в КР начинается от 105–110 баллов. Вы можете поступить на программы среднего профессионального образования (Колледж при НИУ КЭУ) по аттестату без ОРТ.',
      ok: false,
    };
  }, [ortScore]);

  return (
    <div>
      <PageHeader
        kicker={pageInfo.kicker}
        title={pageInfo.title}
        lead={pageInfo.lead}
        homeLabel={dict.nav[0].label}
        onNavigate={onNavigate}
      />

      {/* Interactive ORT Calculator & Program Matcher */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Интерактивный сервис
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Калькулятор поступления и подбор специальности по ОРТ
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls Panel */}
            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label
                    htmlFor="ort-score-input"
                    className="text-sm font-semibold text-[#0F294A] flex items-center gap-2"
                  >
                    <Calculator className="w-4 h-4 text-[#D97706]" />
                    <span>Ваш балл основного теста ОРТ</span>
                  </label>
                  <input
                    id="ort-score-input"
                    type="number"
                    min={60}
                    max={245}
                    value={ortScore}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setOrtScore(Math.max(60, Math.min(245, val)));
                      }
                    }}
                    className="w-20 px-2.5 py-1.5 text-right font-mono text-base font-semibold text-[#0F294A] bg-white border border-slate-300 rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
                  />
                </div>
                <input
                  type="range"
                  min={60}
                  max={245}
                  value={ortScore}
                  aria-label="Слайдер балла ОРТ"
                  onChange={(e) => setOrtScore(Number(e.target.value))}
                  className="w-full accent-[#D97706] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                  <span>60</span>
                  <span>110 (порог)</span>
                  <span>130 (грант)</span>
                  <span>245</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#0F294A] mb-2.5">
                  Сфера интересов
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setInterest(opt.key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        interest === opt.key
                          ? 'bg-[#0F294A] text-white border-[#0F294A]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0F294A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#0F294A] mb-2.5">
                  Форма обучения
                </p>
                <div className="grid grid-cols-3 gap-1 p-1 bg-white border border-slate-200 rounded-lg">
                  {(
                    [
                      { id: 'all', label: 'Любая' },
                      { id: 'fulltime', label: 'Очная' },
                      { id: 'distance', label: 'Заочная / ДОТ' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormatPref(item.id)}
                      className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        formatPref === item.id
                          ? 'bg-[#0F294A] text-white'
                          : 'text-slate-600 hover:text-[#0F294A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Verdict Box */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex items-start gap-2.5">
                  {eligibilitySummary.ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#0F294A]">
                      {eligibilitySummary.status}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {eligibilitySummary.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Matching Programs Output */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-3">
                <span>
                  Подходящие программы бакалавриата при балле{' '}
                  <strong className="font-mono text-[#0F294A] tabular-nums">{ortScore}</strong>
                </span>
                <span className="font-mono tabular-nums">
                  Доступно: {matchedPrograms.filter((p) => p.eligible).length} из {matchedPrograms.length}
                </span>
              </div>

              <div className="space-y-3">
                {matchedPrograms.map((prog) => (
                  <div
                    key={prog.code}
                    className={`border rounded-lg p-5 transition-colors ${
                      prog.eligible
                        ? 'bg-white border-slate-200'
                        : 'bg-[#F8FAFC] border-slate-200 opacity-80'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#B45309]">
                          {prog.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.instituteShort}</span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.format}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        {prog.eligible ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                            <span className="text-emerald-800">
                              {prog.grantEligible
                                ? 'Допуск к гранту и контракту'
                                : 'Проходит на контракт'}
                            </span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0" />
                            <span className="text-[#B45309] tabular-nums">
                              Не хватает {Math.abs(prog.delta)} б. (порог {prog.minOrt})
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-[#0F294A]">
                      {prog.title}
                    </h3>

                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 tabular-nums">
                      <span>
                        Порог ОРТ: <strong className="text-[#0F294A]">{prog.minOrt} баллов</strong> · Срок: {prog.duration}
                      </span>
                      <span className="font-semibold text-[#0F294A]">
                        {prog.tuitionSom.toLocaleString('ru-RU')} {dict.common.somPerYear}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thresholds, Stages & Document List */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* ORT Thresholds Table */}
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A] mb-6">
              Пороговые баллы ОРТ и условия конкурса
            </h2>
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5">Категория конкурса</th>
                      <th className="py-3.5 px-5">Порог ОРТ</th>
                      <th className="py-3.5 px-5">Примечание</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {ADMISSION_RULES.thresholds.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-4 px-5 font-medium text-[#0F294A]">{row.track}</td>
                        <td className="py-4 px-5 font-mono font-semibold text-[#B45309] whitespace-nowrap tabular-nums">
                          {row.score}
                        </td>
                        <td className="py-4 px-5 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Stages & Documents 2-col */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#0F294A] mb-6">
                Этапы зачисления («Абитуриент Онлайн»)
              </h2>
              <div className="space-y-6">
                {ADMISSION_RULES.stages.map((st, idx) => (
                  <div key={idx} className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <h3 className="text-base font-semibold text-[#0F294A]">{st.step}</h3>
                    <p className="mt-1 text-xs font-mono text-[#B45309] tabular-nums">
                      {st.period}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0F294A] mb-6">
                  Перечень документов
                </h2>
                <ul className="space-y-3 text-sm text-slate-700">
                  {ADMISSION_RULES.documents.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#D97706] mt-0.5 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-3">
                  Приёмная комиссия: г. Бишкек, ул. Тоголок Молдо, 58, ауд. 102 · +996 (312) 32-55-08
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contacts')}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F294A] hover:bg-[#163965] rounded-md transition-colors cursor-pointer"
                >
                  Задать вопрос приёмной комиссии
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
