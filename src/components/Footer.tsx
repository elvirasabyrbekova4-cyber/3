import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Dictionary } from '../data/i18n';
import { RouteId } from '../types';

interface FooterProps {
  dict: Dictionary;
  onNavigate: (route: RouteId) => void;
}

export function Footer({ dict, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0F294A] text-white border-t border-[#163965]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Identity Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <svg
                width="34"
                height="34"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="32" height="32" rx="4" fill="#163965" />
                <path d="M8 23V11L16 7L24 11V23" stroke="#D97706" strokeWidth="2" />
                <path d="M12 23V14M16 23V12M20 23V14" stroke="#FFFFFF" strokeWidth="1.75" />
                <path d="M7 24.5H25" stroke="#D97706" strokeWidth="1.75" />
              </svg>
              <div>
                <p className="font-serif text-lg font-bold tracking-tight text-white">
                  {dict.brandShort}
                </p>
                <p className="text-xs text-slate-300">{dict.brandSub}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {dict.brandFull}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-200">
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contacts');
                }}
                className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
              >
                Telegram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contacts');
                }}
                className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contacts');
                }}
                className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
              >
                YouTube <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Portal Sections */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-4">
              {dict.footer.sectionsTitle}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-slate-200">
              {dict.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Admissions */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
              {dict.footer.contactsTitle}
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-400">{dict.footer.addressLabel}</dt>
                  <dd className="text-slate-100">{dict.footer.addressValue}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-400">{dict.footer.admissionsPhoneLabel}</dt>
                  <dd className="text-slate-100 tabular-nums">{dict.footer.admissionsPhoneValue}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-400">{dict.footer.emailLabel}</dt>
                  <dd className="text-slate-100">rectorat@keu.kg · abiturient@keu.kg</dd>
                </div>
              </div>
            </dl>
            <p className="text-xs text-slate-300 pt-1">{dict.footer.hoursValue}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{dict.footer.copyright}</p>
          <p>{dict.footer.accreditationNote}</p>
        </div>
      </div>
    </footer>
  );
}
