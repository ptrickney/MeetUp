import { addDays, format, parseISO } from "date-fns";
import type { OverlapSlot, SlotKey } from "./types";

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
