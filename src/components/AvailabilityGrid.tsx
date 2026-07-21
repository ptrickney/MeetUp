"use client";

import { useMemo, useState, useTransition } from "react";
import { saveAvailability } from "@/app/actions";
import {
  eachDate,
  eachHour,
  formatHour,
  formatPrettyDate,
  slotKey,
} from "@/lib/slots";
import type { Availability, Meetup, Participant } from "@/lib/types";

type Props = {
  meetup: Meetup;
  me: Participant;
  participants: Participant[];
  availability: Availability[];
};

export function AvailabilityGrid({
  meetup,
  me,
  participants,
  availability,
}: Props) {
  const dates = useMemo(
    () => eachDate(meetup.start_date, meetup.end_date),
    [meetup.start_date, meetup.end_date],
  );
  const hours = useMemo(
    () => eachHour(meetup.hour_start, meetup.hour_end),
    [meetup.hour_start, meetup.hour_end],
  );

  const initialMine = useMemo(() => {
    const set = new Set<string>();
    for (const row of availability) {
      if (row.participant_id === me.id) {
        set.add(slotKey(row.slot_date, row.slot_hour));
      }
    }
    return set;
  }, [availability, me.id]);

  const [mine, setMine] = useState(initialMine);
  const [paintMode, setPaintMode] = useState<"add" | "remove" | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const othersBySlot = useMemo(() => {
    const map = new Map<string, number>();
    for (const row of availability) {
      if (row.participant_id === me.id) continue;
      const key = slotKey(row.slot_date, row.slot_hour);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [availability, me.id]);

  const othersCount = participants.length - 1;

  function cellState(date: string, hour: number) {
    const key = slotKey(date, hour);
    const iAmIn = mine.has(key);
    const otherHits = othersBySlot.get(key) ?? 0;
    const everyoneElse = othersCount > 0 && otherHits === othersCount;

    if (iAmIn && everyoneElse) return "full";
    if (iAmIn && otherHits > 0) return "both";
    if (iAmIn) return "mine";
    if (otherHits > 0) return "theirs";
    return "empty";
  }

  function toggle(date: string, hour: number, force?: "add" | "remove") {
    const key = slotKey(date, hour);
    setMine((prev) => {
      const next = new Set(prev);
      const mode = force ?? (next.has(key) ? "remove" : "add");
      if (mode === "add") next.add(key);
      else next.delete(key);
      return next;
    });
  }

  function onPointerDown(date: string, hour: number) {
    const key = slotKey(date, hour);
    const mode = mine.has(key) ? "remove" : "add";
    setPaintMode(mode);
    toggle(date, hour, mode);
  }

  function onPointerEnter(date: string, hour: number) {
    if (!paintMode) return;
    toggle(date, hour, paintMode);
  }

  function onPointerUp() {
    setPaintMode(null);
  }

  function save() {
    setMessage(null);
    const slots = [...mine].map((key) => {
      const [slot_date, hour] = key.split("|");
      return { slot_date, slot_hour: Number(hour) };
    });

    startTransition(async () => {
      const result = await saveAvailability({
        slug: meetup.slug,
        participantId: me.id,
        slots,
      });
      if (result?.error) {
        setMessage(result.error);
        return;
      }
      setMessage("Saved. Let's Meet Up (eventually).");
    });
  }

  return (
    <div className="flex flex-col gap-4" onPointerUp={onPointerUp} onPointerLeave={onPointerUp}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-semibold">
            Tap when you can Let&apos;s Meet Up
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Green = you · Blue = friends · Gold = Let&apos;s Meet Up overlap · Drag to paint
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="rounded-2xl bg-[var(--bubble-bright)] px-4 py-2.5 font-extrabold text-[#062016] disabled:opacity-60"
        >
          {pending ? "Saving…" : "Let's Meet Up (save)"}
        </button>
      </div>

      {message ? (
        <p className="text-sm text-[var(--bubble-bright)]">{message}</p>
      ) : null}

      <div className="grid-scroll rounded-2xl border border-white/10 bg-black/20 p-3">
        <table className="border-separate border-spacing-1">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-[var(--bg)]/90 px-2 py-1 text-left text-xs text-[var(--muted)] backdrop-blur">
                hour
              </th>
              {dates.map((date) => (
                <th
                  key={date}
                  className="px-1 py-1 text-center text-xs font-bold text-[var(--muted)]"
                >
                  {formatPrettyDate(date)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map((hour) => (
              <tr key={hour}>
                <th className="sticky left-0 z-10 bg-[var(--bg)]/90 px-2 py-1 text-left text-xs font-semibold text-[var(--muted)] backdrop-blur">
                  {formatHour(hour)}
                </th>
                {dates.map((date) => {
                  const state = cellState(date, hour);
                  return (
                    <td key={`${date}-${hour}`} className="p-0">
                      <button
                        type="button"
                        aria-label={`${formatPrettyDate(date)} ${formatHour(hour)}`}
                        data-state={state}
                        className={`slot-cell ${state !== "empty" ? "animate-cell-pop" : ""}`}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          onPointerDown(date, hour);
                        }}
                        onPointerEnter={() => onPointerEnter(date, hour)}
                      >
                        {state === "full" ? "✓" : ""}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
