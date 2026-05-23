import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Type, Siren, Bookmark, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/quick', icon: MessageSquare, label: 'Quick' },
  { to: '/type', icon: Type, label: 'Type' },
  { to: '/emergency', icon: Siren, label: 'SOS' },
  { to: '/saved', icon: Bookmark, label: 'Saved' },
  { to: '/settings', icon: SettingsIcon, label: 'Settings' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <div className="grid-bg absolute inset-0" />
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-primary-glow/10 blur-[120px]" />

      <main className="relative z-10 mx-auto w-full max-w-md px-5 pb-32 pt-8 sm:max-w-lg">
        {children}
      </main>

      {/* Floating glass nav */}
      <nav className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:max-w-lg">
        <div className="glass-strong flex items-center justify-between rounded-3xl px-2 py-2">
          {NAV.map(({ to, icon: Icon, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  'group relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 transition-all duration-300 ease-luxe',
                  active ? 'text-white' : 'text-muted-foreground hover:text-white'
                )}
                aria-label={label}
              >
                {active && (
                  <span className="absolute inset-0 rounded-2xl bg-primary/20 ring-1 ring-primary/40 glow-soft animate-scale-in" />
                )}
                <Icon className={cn('relative h-5 w-5 transition-transform duration-300', active && 'scale-110')} />
                <span className="relative text-[10px] font-medium tracking-wide">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
