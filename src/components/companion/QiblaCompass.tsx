import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Compass, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { qiblaBearing } from "@/lib/utils/prayer-times";
import { useLocation } from "@/hooks/useLocation";

export function QiblaCompass() {
  const { location, status, request } = useLocation();
  const [heading, setHeading] = useState<number | null>(null);
  const [hasOrientation, setHasOrientation] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = (e: DeviceOrientationEvent) => {
      // iOS-specific webkitCompassHeading is most reliable
      // @ts-expect-error - webkit prop
      const compass: number | undefined = e.webkitCompassHeading;
      if (typeof compass === "number") {
        setHeading(compass);
      } else if (e.alpha != null) {
        setHeading(360 - e.alpha);
      }
      setHasOrientation(true);
    };
    window.addEventListener("deviceorientation", handler, true);
    return () => window.removeEventListener("deviceorientation", handler, true);
  }, []);

  const qibla = location ? qiblaBearing(location) : null;
  const rotation = qibla != null && heading != null ? qibla - heading : qibla ?? 0;

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-8">
      <div className="absolute inset-0 bg-gradient-primary opacity-[0.05]" />
      <div className="relative flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Qibla</p>
        <h3 className="mt-1 font-display text-2xl">Direction to Makkah</h3>

        <div className="relative mt-8 h-64 w-64">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border border-border/70" />
          <div className="absolute inset-3 rounded-full border border-border/40" />
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-primary/10 via-transparent to-gold/10" />

          {/* Cardinal markers */}
          {["N", "E", "S", "W"].map((c, i) => (
            <span
              key={c}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs text-muted-foreground"
              style={{ transform: `translate(-50%, -50%) rotate(${i * 90}deg) translateY(-7rem) rotate(${-i * 90}deg)` }}
            >
              {c}
            </span>
          ))}

          {/* Qibla needle */}
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
            className="absolute inset-0 grid place-items-center"
          >
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="absolute top-2 grid h-12 w-12 -translate-y-1 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
                <Navigation className="h-5 w-5" />
              </div>
              <div className="h-32 w-px bg-gradient-to-b from-primary to-transparent" />
            </div>
          </motion.div>

          {/* Center dot */}
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-gold shadow-gold" />
        </div>

        {!location && (
          <div className="mt-6 space-y-3">
            <p className="text-sm text-muted-foreground">
              Share your location to find Qibla direction.
            </p>
            <Button onClick={request} disabled={status === "loading"}>
              <Compass className="h-4 w-4" />
              {status === "loading" ? "Locating…" : "Enable location"}
            </Button>
            {status === "denied" && (
              <p className="text-xs text-destructive">Location was denied. You can enable it in browser settings.</p>
            )}
          </div>
        )}

        {location && (
          <div className="mt-6 space-y-1">
            <p className="font-display text-xl tabular-nums">{qibla?.toFixed(1)}°</p>
            <p className="text-xs text-muted-foreground">
              {hasOrientation ? "Hold device flat and rotate slowly" : "Bearing from your location"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
