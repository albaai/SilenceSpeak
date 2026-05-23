import { ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  label: string;
  icon?: ReactNode;
  onSpeak: () => void;
  variant?: 'default' | 'emergency';
  className?: string;
};

export function PhraseButton({ label, icon, onSpeak, variant = 'default', className }: Props) {
  const [pulse, setPulse] = useState(false);
  return (
    <button
      onClick={() => {
        onSpeak();
        setPulse(true);
        setTimeout(() => setPulse(false), 600);
      }}
      className={cn(
        'group relative flex min-h-[120px] w-full flex-col items-center justify-center gap-2 rounded-3xl p-5 text-center transition-all duration-500 ease-luxe active:scale-[0.97]',
        'glass hover:-translate-y-1',
        variant === 'emergency'
          ? 'hover:shadow-[0_0_50px_hsl(0_85%_58%/0.5)] hover:border-destructive/60'
          : 'hover:shadow-[0_0_50px_hsl(226_100%_52%/0.4)] hover:border-primary/60',
        pulse && (variant === 'emergency' ? 'animate-pulse-emergency' : 'animate-pulse-glow'),
        className
      )}
    >
      <div
        className={cn(
          'absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100',
          variant === 'emergency'
            ? 'bg-gradient-to-br from-destructive/10 to-transparent'
            : 'bg-gradient-to-br from-primary/15 to-transparent'
        )}
      />
      {icon && (
        <div
          className={cn(
            'relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-500',
            variant === 'emergency'
              ? 'bg-destructive/15 text-destructive group-hover:bg-destructive/25'
              : 'bg-primary/15 text-primary-glow group-hover:bg-primary/25'
          )}
        >
          {icon}
        </div>
      )}
      <span className="relative font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
        {label}
      </span>
    </button>
  );
}
