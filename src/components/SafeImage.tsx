import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  caption,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div className={`relative overflow-hidden bg-[#0F294A] ${aspectClass}`}>
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${className}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F294A] via-[#163965] to-[#091B33] text-white/90">
            <Building2 className="w-10 h-10 text-[#D97706] mb-3" strokeWidth={1.5} />
            <span className="font-serif text-base font-medium max-w-xs">{alt}</span>
            <span className="text-xs text-slate-300 mt-1">НИУ КЭУ им. М. Рыскулбекова</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 font-serif italic leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
