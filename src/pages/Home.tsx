import { Link } from "react-router-dom";
import {
  MessageSquare,
  Type,
  Siren,
  Bookmark,
  BookOpenText,
  ArrowUpRight,
  Volume2,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

const CARDS = [
  {
    to: "/quick",
    title: "Quick Speak",
    desc: "One-tap phrases for fast communication.",
    icon: MessageSquare,
    accent: "from-primary/40 via-primary-glow/20 to-transparent",
    badge: "Fast",
  },
  {
    to: "/type",
    title: "Type to Speak",
    desc: "Write anything and let the app speak.",
    icon: Type,
    accent: "from-primary-glow/40 via-primary/20 to-transparent",
    badge: "Flexible",
  },
  {
    to: "/emergency",
    title: "Emergency SOS",
    desc: "Send urgent help messages instantly.",
    icon: Siren,
    accent: "from-destructive/45 via-destructive/20 to-transparent",
    badge: "SOS",
    emergency: true,
  },
  {
    to: "/saved",
    title: "Saved Phrases",
    desc: "Keep your most useful phrases ready.",
    icon: Bookmark,
    accent: "from-primary/35 via-primary-glow/15 to-transparent",
    badge: "Library",
  },
  {
    to: "/journal",
    title: "Personal Journal",
    desc: "A private place for your unspoken thoughts.",
    icon: BookOpenText,
    accent: "from-primary-glow/35 via-primary/15 to-transparent",
    badge: "Private",
  },
];

export default function Home() {
  return (
    <div className="relative space-y-8 overflow-hidden pb-8">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[90px]" />
      <div className="pointer-events-none absolute right-[-90px] top-72 h-60 w-60 rounded-full bg-primary-glow/10 blur-[80px]" />

      {/* Header */}
      <header className="relative space-y-5 pt-2 animate-fade-in-up">
        <div className="flex items-center justify-between">
          <div className="glass flex items-center gap-2 rounded-2xl px-3 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/30">
              <Volume2 className="h-4 w-4 text-primary-glow" />
            </div>

            <span className="font-display text-xs font-semibold tracking-[0.24em] text-muted-foreground">
              SILENCESPEAK
            </span>
          </div>

          <div className="glass flex h-10 w-10 items-center justify-center rounded-2xl">
            <Sparkles className="h-4 w-4 text-primary-glow" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-glow">
            <Zap className="h-3.5 w-3.5" />
            Smart voice assistant
          </div>

          <h1 className="text-gradient font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            Your voice
            <br />
            when words
            <br />
            are hard.
          </h1>

          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            A calm, premium communication tool made for clarity, dignity, and speed.
          </p>
        </div>
      </header>

      {/* Status card */}
      <div
        className="glass relative overflow-hidden rounded-3xl p-4 animate-fade-in"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary-glow" />
          </span>

          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">
              Voice engine ready
            </p>
            <p className="text-xs text-muted-foreground">
              Tap any card below to begin speaking.
            </p>
          </div>

          <ShieldCheck className="h-5 w-5 text-primary-glow" />
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-4">
        {CARDS.map((c, i) => {
          const Icon = c.icon;
          const isLast = i === CARDS.length - 1;

          return (
            <Link
              key={c.to}
              to={c.to}
              className={`
                group glass relative flex min-h-[190px] flex-col justify-between 
                overflow-hidden rounded-[2rem] p-5 
                transition-all duration-500 ease-luxe 
                hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10
                active:scale-[0.98] animate-fade-in-up
                ${isLast ? "col-span-2 min-h-[160px]" : ""}
              `}
              style={{ animationDelay: `${0.3 + i * 0.08}s` }}
            >
              <div
                className={`pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-gradient-to-br ${c.accent} blur-2xl opacity-70 transition-all duration-500 group-hover:scale-125 group-hover:opacity-100`}
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/30 to-transparent" />

              <div className="relative flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                    c.emergency
                      ? "bg-destructive/15 text-destructive ring-destructive/25"
                      : "bg-primary/15 text-primary-glow ring-primary/25"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    {c.badge}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
              </div>

              <div className="relative space-y-2">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {c.title}
                </h3>

                <p className="max-w-[260px] text-xs leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom note */}
      <div className="glass rounded-3xl px-5 py-4 text-center">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Built to support communication with confidence, calmness, and respect.
        </p>
      </div>

      <p className="pt-2 text-center text-[11px] uppercase tracking-[0.28em] text-muted-foreground/60">
        Designed for everyone
      </p>
    </div>
  );
}