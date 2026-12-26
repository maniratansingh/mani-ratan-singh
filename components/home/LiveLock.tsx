"use client";

import * as React from "react";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";

const TIME_ZONE = "Asia/Kolkata";

function useAyodhyaClock() {
  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    const onVisibility = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return now;
}

/**
 * A live Lock Screen-style glass overlay on the hero photograph: real time and
 * date in Ayodhya, updated quietly every few seconds. Server renders "--:--"
 * so hydration stays clean; the clock fills in immediately on the client.
 */
export function LiveLock() {
  const now = useAyodhyaClock();

  const info = React.useMemo(() => {
    if (!now) return null;
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(now);
    const date = new Intl.DateTimeFormat("en-GB", {
      timeZone: TIME_ZONE,
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(now);
    const hour = Number(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        hourCycle: "h23",
      }).format(now),
    );
    const daypart =
      hour >= 5 && hour < 12
        ? "Morning"
        : hour >= 12 && hour < 17
          ? "Afternoon"
          : hour >= 17 && hour < 21
            ? "Evening"
            : "Night";
    const isNight = daypart === "Night" || daypart === "Evening";
    const [hh, mm] = time.split(":");
    return { hh, mm, date, daypart, isNight };
  }, [now]);

  return (
    <div className="mrps-lock">
      <span className="mrps-lock__chip">
        {info?.isNight ? <IoMoonOutline aria-hidden /> : <IoSunnyOutline aria-hidden />}
        {info ? `${info.date} · ${info.daypart} in Ayodhya` : "Ayodhya, India"}
      </span>
      <div className="mrps-lock__time" aria-label="Current time in Ayodhya, India">
        <span>{info?.hh ?? "--"}</span>
        <span className="mrps-lock__colon" aria-hidden="true">
          :
        </span>
        <span>{info?.mm ?? "--"}</span>
        <span className="mrps-lock__tz">IST</span>
      </div>
    </div>
  );
}
