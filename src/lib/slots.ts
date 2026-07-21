import { addDays, format, parseISO } from "date-fns";
import type { OverlapRange, OverlapSlot, SlotKey } from "./types";

export function eachDate(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  let cursor = parseISO(startDate);
  const end = parseISO(endDate);
  while (cursor <= end) {
    dates.push(format(cursor, "yyyy-MM-dd"));
    cursor = addDays(cursor, 1);
  }
  return dates;
}

export function eachHour(hourStart: number, hourEnd: number): number[] {
  const hours: number[] = [];
  for (let h = hourStart; h < hourEnd; h += 1) hours.push(h);
  return hours;
}

export function slotKey(date: string, hour: number): SlotKey {
  return `${date}|${hour}`;
}

export function formatHour(hour: number): string {
  const suffix = hour >= 12 ? "pm" : "am";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}${suffix}`;
}

export function formatPrettyDate(date: string): string {
  return format(parseISO(date), "EEE M/d");
}

export function formatHourRange(startHour: number, endHourExclusive: number): string {
  if (endHourExclusive <= startHour + 1) return formatHour(startHour);
  return `${formatHour(startHour)}–${formatHour(endHourExclusive)}`;
}

/** Merge same-day consecutive hours with identical attendance into ranges. */
export function collapseToRanges(slots: OverlapSlot[]): OverlapRange[] {
  const ordered = [...slots].sort((a, b) => {
    if (a.slot_date !== b.slot_date) return a.slot_date.localeCompare(b.slot_date);
    return a.slot_hour - b.slot_hour;
  });

  const ranges: OverlapRange[] = [];

  for (const slot of ordered) {
    const namesKey = slot.names.join("|");
    const prev = ranges[ranges.length - 1];
    const prevNamesKey = prev?.names.join("|");

    if (
      prev &&
      prev.slot_date === slot.slot_date &&
      prev.count === slot.count &&
      prevNamesKey === namesKey &&
      prev.end_hour === slot.slot_hour
    ) {
      prev.end_hour = slot.slot_hour + 1;
      continue;
    }

    ranges.push({
      slot_date: slot.slot_date,
      start_hour: slot.slot_hour,
      end_hour: slot.slot_hour + 1,
      count: slot.count,
      names: slot.names,
    });
  }

  return ranges;
}

export function computeOverlaps(
  participantNamesById: Record<string, string>,
  rows: { participant_id: string; slot_date: string; slot_hour: number }[],
): OverlapSlot[] {
  const map = new Map<SlotKey, Set<string>>();

  for (const row of rows) {
    const key = slotKey(row.slot_date, row.slot_hour);
    const set = map.get(key) ?? new Set<string>();
    set.add(row.participant_id);
    map.set(key, set);
  }

  const overlaps: OverlapSlot[] = [];
  for (const [key, ids] of map) {
    const [slot_date, hourStr] = key.split("|");
    const names = [...ids]
      .map((id) => participantNamesById[id] ?? "???")
      .sort((a, b) => a.localeCompare(b));
    overlaps.push({
      slot_date,
      slot_hour: Number(hourStr),
      count: ids.size,
      names,
    });
  }

  return overlaps.sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    if (a.slot_date !== b.slot_date) return a.slot_date.localeCompare(b.slot_date);
    return a.slot_hour - b.slot_hour;
  });
}
