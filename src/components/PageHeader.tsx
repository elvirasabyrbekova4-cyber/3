import { ArrowLeft } from 'lucide-react';
import { RouteId } from '../types';

interface PageHeaderProps {
  kicker: string;
  title: string;
  lead: string;
  homeLabel: string;
  onNavigate: (route: RouteId) => void;
}

export function PageHeader({
  kicker,
  title,
  lead,
  homeLabel,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0F294A] transition-colors mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{homeLabel}</span>
        </button>

        <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-2">
          {kicker}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0F294A] max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          {lead}
        </p>
      </div>
    </section>
  );
}
