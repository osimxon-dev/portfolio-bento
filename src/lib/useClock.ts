import { useEffect, useMemo, useState } from "react";

/** Live time in a given IANA time zone, ticking every second. */
export function useClock(timeZone: string, withSeconds = false) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        ...(withSeconds ? { second: "2-digit" } : {}),
        hour12: false,
      }),
    [timeZone, withSeconds],
  );

  return fmt.format(now);
}
