import { useEffect, useMemo, useState } from "react";

// Constants

const TICK_MS = 1000;

// Types

interface Props {
  timeZone: string;
}

// Local time

export default function LocalTime({ timeZone }: Props) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const { clock, zone } = useMemo(
    () => ({
      clock: new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }),
      zone: new Intl.DateTimeFormat("en-US", {
        timeZone,
        timeZoneName: "short",
      }),
    }),
    [timeZone],
  );
  const label = clock.format(now);
  const zoneName = zone
    .formatToParts(now)
    .find((part) => part.type === "timeZoneName")?.value;

  return (
    <time dateTime={now.toISOString()}>
      {label}
      {zoneName && ` ${zoneName}`}
    </time>
  );
}
