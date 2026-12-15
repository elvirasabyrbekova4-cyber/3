import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { CONTACT_DEPARTMENTS } from '../data/universityData';
import { RouteId } from '../types';
import { PageHeader } from '../components/PageHeader';

interface ContactsPageProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

interface CampusBuilding {
  id: string;
  label: string;
  title: string;
  address: string;
  details: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const CAMPUS_BUILDINGS: CampusBuilding[] = [
  {
    id: 'main',
    label: 'Главный корпус',
    title: 'Главный учебно-административный корпус',
    address: 'ул. Тоголок Молдо, 58',
    details: 'Ректорат, Приёмная комиссия (ауд. 102), Институт экономики и финансов (ИЭФ), ИНОО, Актовый зал.',
    x: 110,
    y: 90,
    w: 220,
    h: 72,
  },
  {
    id: 'b',
    label: 'Корпус «Б»',
    title: 'Учебно-лабораторный корпус «Б»',
    address: 'ул. Тоголок Молдо, 58/1',
    details: 'Институт цифровой экономики и бизнеса (ИЦЭБ), Лаборатория анализа данных, Бизнес-инкубатор Enactus.',
    x: 365,
    y: 90,
    w: 150,
    h: 72,
  },
  {
    id: 'lib',
    label: 'Научная библиотека',
    title: 'Информационно-библиотечный центр',
    address: 'внутренний двор кампуса',
    details: 'Читальный зал на 140 мест, электронная библиотека, фонд более 185 000 научных и учебных изданий.',
    x: 110,
    y: 192,
    w: 150,
    h: 64,
  },
  {
    id: 'c2',
    label: 'Корпус №2',
    title: 'Учебный корпус №2 (Гостеприимство и право)',
    address: 'ул. Тоголок Молдо, 58/2',
    details: 'Факультет туризма, гостеприимства и предпринимательства (ФТГиП), Учебно-тренинговый центр сервиса.',
    x: 285,
    y: 192,
    w: 165,
    h: 64,
  },
  {
    id: 'dorm',
    label: 'Общежитие',
    title: 'Студенческий дом №1 НИУ КЭУ',
    address: 'в шаговой доступности от кампуса',
    details: 'Жилые секции, комнаты самоподготовки, высокоскоростной интернет и медпункт.',
    x: 470,
    y: 192,
    w: 95,
    h: 64,
  },
];

interface SubmittedTicket {
  id: string;
  fullName: string;
  contact: string;
  category: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'keu_submitted_inquiries';

export function ContactsPage({ dict, onNavigate }: ContactsPageProps) {
  const pageInfo = dict.pages.contacts;
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('main');

  // Form state
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('Приёмная комиссия и поступление');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<SubmittedTicket | null>(null);
  const [history, setHistory] = useState<SubmittedTicket[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const selectedBuilding =
    CAMPUS_BUILDINGS.find((b) => b.id === selectedBuildingId) || CAMPUS_BUILDINGS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 3) {
      setFormError('Пожалуйста, укажите ваши ФИО (не менее 3 символов).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;
    if (!emailRegex.test(trimmedContact) && !phoneRegex.test(trimmedContact)) {
      setFormError('Укажите корректный Email или номер телефона (например, +996 555 123 456).');
      return;
    }

    if (trimmedMsg.length < 10) {
      setFormError('Текст обращения должен содержать не менее 10 символов.');
      return;
    }

    const ticket: SubmittedTicket = {
      id: `KEU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: trimmedName,
      contact: trimmedContact,
      category,
      message: trimmedMsg,
      createdAt: new Date().toLocaleString('ru-RU'),
    };

    const updatedHistory = [ticket, ...history].slice(0, 5);
    setHistory(updatedHistory);
    setLastReceipt(ticket);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage errors
    }

    setFullName('');
    setContact('');
    setMessage('');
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

      {/* Directory Grid */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
              Справочник подразделений
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F294A]">
              Телефоны, аудитории и график приёма
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONTACT_DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0F294A]">
                    {dept.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{dept.headOrNote}</p>
                </div>

                <dl className="space-y-2.5 text-sm border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
                    <a
                      href={`tel:${dept.phone.replace(/[^\d+]/g, '')}`}
                      className="font-mono font-medium tabular-nums hover:underline"
                    >
                      {dept.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
                    <a href={`mailto:${dept.email}`} className="hover:underline">
                      {dept.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600 text-xs">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{dept.room}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600 text-xs">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{dept.hours}</span>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Campus Schematic + Working Feedback Form */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Campus Map */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-1">
                г. Бишкек · Центр города
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#0F294A]">
                Интерактивная схема кампуса (ул. Тоголок Молдо, 58)
              </h2>
              <p className="mt-1.5 text-xs text-slate-500">
                Нажмите на корпус на схеме, чтобы посмотреть расположенные там факультеты и службы.
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden bg-[#F8FAFC]">
              <svg
                viewBox="0 0 600 320"
                className="w-full h-auto block"
                role="img"
                aria-label="Схема расположения корпусов НИУ КЭУ на ул. Тоголок Молдо, 58"
              >
                {/* Streets */}
                <rect x="0" y="0" width="600" height="320" fill="#F8FAFC" />
                <rect x="46" y="0" width="32" height="320" fill="#E2E8F0" />
                <text
                  x="66"
                  y="165"
                  textAnchor="middle"
                  transform="rotate(-90 66 165)"
                  fill="#475569"
                  fontSize="11"
                  fontWeight="600"
                >
                  ул. Тоголок Молдо (58)
                </text>

                <rect x="0" y="22" width="600" height="24" fill="#E2E8F0" />
                <text x="330" y="38" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                  ул. Токтогула (ориентир — Дворец спорта)
                </text>

                <rect x="0" y="284" width="600" height="24" fill="#E2E8F0" />
                <text x="330" y="300" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                  ул. Московская
                </text>

                {/* Campus Courtyard Boundary */}
                <rect
                  x="92"
                  y="64"
                  width="488"
                  height="206"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                />

                {/* Clickable Campus Buildings */}
                {CAMPUS_BUILDINGS.map((b) => {
                  const isSelected = b.id === selectedBuilding.id;
                  return (
                    <g
                      key={b.id}
                      onClick={() => setSelectedBuildingId(b.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={b.label}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedBuildingId(b.id);
                        }
                      }}
                    >
                      <rect
                        x={b.x}
                        y={b.y}
                        width={b.w}
                        height={b.h}
                        rx="6"
                        fill={isSelected ? '#0F294A' : '#F1F5F9'}
                        stroke={isSelected ? '#D97706' : '#94A3B8'}
                        strokeWidth={isSelected ? '2.5' : '1.2'}
                      />
                      <text
                        x={b.x + b.w / 2}
                        y={b.y + b.h / 2 + 4}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : '#0F294A'}
                        fontSize="12"
                        fontWeight="600"
                      >
                        {b.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0F294A]">
                  {selectedBuilding.title}
                </h3>
                <span className="text-xs font-medium text-[#B45309]">
                  {selectedBuilding.address}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedBuilding.details}
              </p>
            </div>
          </div>

          {/* Working Feedback Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-1">
                Электронная приёмная
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#0F294A]">
                Форма обратной связи
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Задайте вопрос приёмной комиссии, деканату или администрации университета.
              </p>
            </div>

            {lastReceipt && (
              <div
                role="status"
                className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-emerald-900">
                    Обращение зарегистрировано ({lastReceipt.id})
                  </p>
                  <p className="mt-1 text-xs text-emerald-800 leading-relaxed">
                    Спасибо, {lastReceipt.fullName}. Ваш запрос по теме «{lastReceipt.category}» передан в профильное подразделение. Ответ поступит на {lastReceipt.contact}.
                  </p>
                </div>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-amber-900"
              >
                <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-fullname"
                  className="block text-xs font-semibold text-[#0F294A] mb-1.5"
                >
                  ФИО *
                </label>
                <input
                  id="contact-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Например, Асанова Айгерим Бактыбековна"
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F294A] bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-info"
                  className="block text-xs font-semibold text-[#0F294A] mb-1.5"
                >
                  Email или телефон *
                </label>
                <input
                  id="contact-info"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="name@example.com или +996 555 000 000"
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F294A] bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-xs font-semibold text-[#0F294A] mb-1.5"
                >
                  Категория обращения *
                </label>
                <select
                  id="contact-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F294A] bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
                >
                  <option value="Приёмная комиссия и поступление">
                    Приёмная комиссия и поступление
                  </option>
                  <option value="Учебный процесс и деканат">
                    Учебный процесс и деканат
                  </option>
                  <option value="Наука и публикации в «Вестнике КЭУ»">
                    Наука и публикации в «Вестнике КЭУ»
                  </option>
                  <option value="Международное сотрудничество и обмен">
                    Международное сотрудничество и обмен
                  </option>
                  <option value="Общие вопросы и предложения">
                    Общие вопросы и предложения
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0F294A] mb-1.5"
                >
                  Сообщение *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Опишите ваш вопрос или предложение..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F294A] bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F294A]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Отправить обращение</span>
              </button>
            </form>

            {history.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Ваши недавние обращения
                </p>
                <ul className="space-y-2">
                  {history.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs bg-[#F8FAFC] border border-slate-200 rounded-md p-3 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-mono font-semibold text-[#0F294A]">
                          {item.id}
                        </span>
                        <span className="mx-1.5 text-slate-400">·</span>
                        <span className="text-slate-700">{item.category}</span>
                      </div>
                      <span className="text-slate-500 tabular-nums">{item.createdAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
