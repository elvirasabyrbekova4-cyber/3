import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { Lang, RouteId } from '../types';

interface HeaderProps {
  dict: Dictionary;
  currentRoute: RouteId;
  lang: Lang;
  onNavigate: (route: RouteId) => void;
  onChangeLang: (lang: Lang) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const LANGUAGES: Lang[] = ['ru', 'kg', 'en'];

export function Header({
  dict,
  currentRoute,
  lang,
  onNavigate,
  onChangeLang,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const handleLinkClick = (route: RouteId) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] rounded-sm"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="4" fill="#0F294A" />
              <path d="M8 23V11L16 7L24 11V23" stroke="#D97706" strokeWidth="2" />
              <path d="M12 23V14M16 23V12M20 23V14" stroke="#FFFFFF" strokeWidth="1.75" />
              <path d="M7 24.5H25" stroke="#D97706" strokeWidth="1.75" />
            </svg>
            <span className="font-serif text-lg font-bold tracking-tight text-[#0F294A]">
              {dict.brandShort}
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Основная навигация"
            className="hidden xl:flex items-center gap-4 2xl:gap-5"
          >
            {dict.nav.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] ${
                    isActive
                      ? 'text-[#0F294A] font-semibold'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#D97706]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher, Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Выбор языка"
              className="hidden sm:flex items-center border border-slate-200 rounded-md p-0.5 bg-[#F8FAFC]"
            >
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-xs font-medium uppercase rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === code
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('applicants')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D97706]"
            >
              {dict.applyCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0F294A] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-[#091B33]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Мобильное меню"
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#0F294A]">
                  {dict.brandShort}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Закрыть меню"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-600 hover:text-[#0F294A] hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Язык интерфейса"
                  className="flex items-center border border-slate-200 rounded-md p-0.5 bg-[#F8FAFC]"
                >
                  {LANGUAGES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeLang(code)}
                      className={`px-2.5 py-1.5 text-xs font-medium uppercase rounded cursor-pointer ${
                        lang === code
                          ? 'bg-[#0F294A] text-white'
                          : 'text-slate-600 hover:text-[#0F294A]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleLinkClick('applicants')}
                  className="flex-1 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-md text-center whitespace-nowrap cursor-pointer"
                >
                  {dict.applyCta}
                </button>
              </div>

              <nav className="p-3 space-y-1">
                {dict.nav.map((item) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0F294A] text-white'
                          : 'text-[#0F294A] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[11px] text-[#F59E0B] font-semibold">•</span>
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="p-5 bg-[#F8FAFC] border-t border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-[#0F294A]">{dict.footer.addressLabel}</p>
              <p>{dict.footer.addressValue}</p>
              <p className="tabular-nums pt-1 text-[#0F294A] font-medium">
                +996 (312) 32-55-08
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
