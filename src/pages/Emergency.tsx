import { useState } from "react";
import {
  Siren,
  MapPin,
  PhoneCall,
  Volume2,
  ShieldAlert,
  AlertTriangle,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useSettings } from "@/lib/settings";
import { speak } from "@/lib/speech";
import { toast } from "sonner";

export default function Emergency() {
  const { lang, gender, emergencyContact } = useSettings();

  const [pressing, setPressing] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const playEmergencyAlarm = () => {
    try {
      const AudioContext =
        window.AudioContext || (window as any).webkitAudioContext;

      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(850, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.05);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();

      let high = true;
      const interval = window.setInterval(() => {
        oscillator.frequency.setValueAtTime(high ? 850 : 520, ctx.currentTime);
        high = !high;
      }, 250);

      window.setTimeout(() => {
        clearInterval(interval);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        oscillator.stop(ctx.currentTime + 0.25);
      }, 5000);

      if ("vibrate" in navigator) {
        navigator.vibrate([250, 120, 250, 120, 500]);
      }

      toast.success("Alert sound playing");
    } catch {
      toast.error("Alarm could not play on this browser.");
    }
  };

  const handleNeedHelp = () => {
    speak("I need help. Please assist me immediately.", lang, gender);

    if ("vibrate" in navigator) {
      navigator.vibrate([300, 100, 300]);
    }

    setPressing(true);
    setTimeout(() => setPressing(false), 1200);

    toast.success("SOS message spoken");
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Location is not supported on this device.");
      return;
    }

    if (!window.isSecureContext && location.hostname !== "localhost") {
      toast.error("Location needs HTTPS on phone", {
        description: "Deploy the app or open it with HTTPS.",
      });
      return;
    }

    setLoadingLocation(true);
    toast("Getting your location...");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLoadingLocation(false);

        const { latitude, longitude } = pos.coords;
        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        const message = `I need help. Here is my location: ${url}`;

        try {
          if (navigator.share) {
            await navigator.share({
              title: "Emergency Location",
              text: message,
              url,
            });

            toast.success("Location shared");
            return;
          }

          await navigator.clipboard.writeText(message);
          toast.success("Location copied");
        } catch {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      },
      (error) => {
        setLoadingLocation(false);

        if (error.code === error.PERMISSION_DENIED) {
          toast.error("Location permission denied", {
            description: "Allow location from your phone browser settings.",
          });
        } else {
          toast.error("Could not get location", {
            description: "Try again or check GPS permission.",
          });
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };

  const handleCall = () => {
    const phone = emergencyContact?.trim();

    if (!phone) {
      toast.error("Add emergency contact in Settings first.");
      return;
    }

    window.location.assign(`tel:${phone}`);
  };

  const actions = [
    {
      icon: MapPin,
      title: loadingLocation ? "Getting Location..." : "Share Location",
      desc: "Share or copy your GPS location.",
      onClick: handleLocation,
      loading: loadingLocation,
    },
    {
      icon: PhoneCall,
      title: "Call Family",
      desc: emergencyContact ? `Call ${emergencyContact}` : "Add contact in Settings.",
      onClick: handleCall,
      loading: false,
    },
    {
      icon: Volume2,
      title: "Alert Sound",
      desc: "Play alarm and vibrate phone.",
      onClick: playEmergencyAlarm,
      loading: false,
    },
  ];

  return (
    <div className="relative space-y-6 overflow-hidden pb-10">
      <div className="pointer-events-none absolute -right-24 top-6 h-72 w-72 rounded-full bg-destructive/25 blur-[100px]" />
      <div className="pointer-events-none absolute -left-24 bottom-16 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />

      <ScreenHeader
        eyebrow="EMERGENCY"
        title="Get help, fast."
        description="Speak, share location, call family, or play an alarm."
      />

      <section className="glass relative overflow-hidden rounded-[2rem] p-4">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-destructive/70 to-transparent" />

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/15 text-destructive ring-1 ring-destructive/25">
            <ShieldAlert className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <p className="font-display text-sm font-bold text-foreground">
              Emergency tools ready
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              For phone features, open the app with HTTPS or deploy it.
            </p>
          </div>
        </div>
      </section>

      <button
        onClick={handleNeedHelp}
        className={`group relative w-full overflow-hidden rounded-[2.4rem] bg-gradient-emergency p-7 text-left shadow-[0_0_60px_hsl(0_85%_58%/0.35)] transition-all duration-500 hover:scale-[1.01] active:scale-[0.97] ${
          pressing ? "animate-pulse" : ""
        }`}
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/30 to-transparent" />

        <div className="relative flex items-center justify-between gap-4">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white/85 ring-1 ring-white/20">
              <AlertTriangle className="h-3.5 w-3.5" />
              Tap to broadcast
            </span>

            <h2 className="font-display text-5xl font-black leading-none text-white">
              Need Help
            </h2>

            <p className="max-w-[230px] text-sm leading-relaxed text-white/80">
              Speaks an emergency message aloud immediately.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/30 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
            <Siren className="h-10 w-10 text-white" />
          </div>
        </div>
      </button>

      <div className="grid grid-cols-1 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={action.onClick}
              disabled={action.loading}
              className="glass group relative flex items-center gap-4 overflow-hidden rounded-[2rem] p-5 text-left transition-all duration-500 hover:-translate-y-0.5 hover:border-destructive/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-destructive/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-destructive/15 text-destructive ring-1 ring-destructive/20">
                {action.loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>

              <div className="relative flex-1">
                <p className="font-display text-base font-bold text-foreground">
                  {action.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {action.desc}
                </p>
              </div>

              <ArrowUpRight className="relative h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </button>
          );
        })}
      </div>

      {/* <section className="glass rounded-[2rem] px-5 py-4 text-center">
        <p className="text-xs leading-relaxed text-muted-foreground">
          If location still does not work on phone, deploy the app with HTTPS. Phone browsers block GPS on unsafe local links.
        </p>
      </section> */}
    </div>
  );
}