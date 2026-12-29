import { Trees } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-[#EEECDF] border-[#788535] text-[#221F17]'
      : 'bg-[#2E291D] border-[#C8B994]/70 text-[#EEECDF]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <Trees
        className={
          size === 'sm'
            ? 'w-3.5 h-3.5 text-[#788535]'
            : size === 'lg'
              ? 'w-5 h-5 text-[#788535]'
              : 'w-4 h-4 text-[#788535]'
        }
      />
      <span
        className={`font-display leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-xs'
        }`}
      >
        TLM
      </span>
    </span>
  );
}
