import { useEffect, useState } from "react";

const KEY = "nur:location";

export interface SavedLocation {
  lat: number;
  lng: number;
  label: string;
}

export function useLocation() {
  const [location, setLocation] = useState<SavedLocation | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "granted" | "denied" | "unsupported">("idle");

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try { setLocation(JSON.parse(raw)); setStatus("granted"); } catch { /* noop */ }
    }
  }, []);

  const request = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus("unsupported");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: SavedLocation = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: "Your location",
        };
        localStorage.setItem(KEY, JSON.stringify(loc));
        setLocation(loc);
        setStatus("granted");
      },
      () => setStatus("denied"),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 60 * 60_000 },
    );
  };

  const clear = () => {
    localStorage.removeItem(KEY);
    setLocation(null);
    setStatus("idle");
  };

  return { location, status, request, clear };
}
