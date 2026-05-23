import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  back?: boolean;
};

export function ScreenHeader({ eyebrow, title, description, back = true }: Props) {
  return (
    <header className="space-y-4 pt-2 animate-fade-in-up">
      {back && (
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Home
        </Link>
      )}
      <div className="space-y-2">
        <span className="font-display text-xs font-medium tracking-[0.25em] text-primary-glow">
          {eyebrow}
        </span>
        <h1 className="text-gradient font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
    </header>
  );
}
