import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductArtworkProps {
  name: string;
  image: string;
  className?: string;
  paddingClass?: string;
}

export function ProductArtwork({
  name,
  image,
  className = '',
  paddingClass = 'p-4',
}: ProductArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-white ${paddingClass} ${className}`}
      >
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#edf2f8] p-6 text-center text-[#526277] ${className}`}
    >
      <Package className="h-8 w-8 opacity-45" aria-hidden="true" />
      <span className="max-w-[180px] text-xs font-medium leading-snug">
        {name}
      </span>
    </div>
  );
}
