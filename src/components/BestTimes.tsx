import {
  collapseToRanges,
  formatHourRange,
  formatPrettyDate,
} from "@/lib/slots";
import type { OverlapSlot } from "@/lib/types";

export function BestTimes({
  overlaps,
  totalPeople,
}: {
  overlaps: OverlapSlot[];
  totalPeople: number;
}) {
  const perfect = overlaps.filter((o) => o.count === totalPeople && totalPeople > 0);
  const almost = overlaps.filter(
    (o) => o.count >= Math.max(2, totalPeople - 1) && o.count < totalPeople,
  );
  const pool =
    perfect.length > 0 ? perfect : almost.length > 0 ? almost : overlaps;
  const ranges = collapseToRanges(pool);
  const solo = totalPeople === 1;

  if (totalPeople === 0) {
    return (
      <section className="bubble-incoming p-5">
        <h2 className="font-[family-name:var(--font-fredoka)] text-2xl">
          Let&apos;s Meet Up… soon™
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Nobody has said Let&apos;s Meet Up yet. Wild. Share the link so they can
          Let&apos;s Meet Up too.
        </p>
      </section>
    );
  }

  if (ranges.length === 0) {
    return (
      <section className="bubble-incoming p-5">
        <h2 className="font-[family-name:var(--font-fredoka)] text-2xl">
          Zero Let&apos;s Meet Up energy
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Everyone said Let&apos;s Meet Up, then marked nothing. Fill the grid so we
          can Actually Let&apos;s Meet Up.
        </p>
      </section>
    );
  }

  const headline = solo
    ? "Let's Meet Up draft"
    : perfect.length > 0
      ? "Let's Meet Up — for real"
      : "Almost Let's Meet Up";

  const blurb = solo
    ? `${ranges.length} window${ranges.length === 1 ? "" : "s"} so far. Waiting for more friends to Let's Meet Up.`
    : perfect.length > 0
      ? `${ranges.length} window${ranges.length === 1 ? "" : "s"} where everyone can Let's Meet Up.`
      : "Best-effort Let's Meet Up windows, ranked by how many people said yes.";

  return (
    <section className="bubble animate-bubble-in p-5">
      <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-semibold">
        {headline}
      </h2>
      <p className="mt-1 text-sm text-white/80">{blurb}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {ranges.map((range) => (
          <li
            key={`${range.slot_date}-${range.start_hour}-${range.end_hour}`}
            className="flex items-center justify-between gap-3 rounded-xl bg-black/20 px-3 py-2"
          >
            <div>
              <p className="font-extrabold">
                {formatPrettyDate(range.slot_date)} ·{" "}
                {formatHourRange(range.start_hour, range.end_hour)}
              </p>
              <p className="text-xs text-white/70">
                {solo
                  ? `${range.names[0] ?? "Someone"} said Let's Meet Up`
                  : range.names.join(", ")}
              </p>
            </div>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
              {range.count}/{totalPeople}
            </span>
          </li>
        ))}
      </ul>
      {solo ? (
        <p className="mt-3 text-xs text-white/65">
          Tip: ranges beat a novel-length list. More people = more Let&apos;s Meet Up.
        </p>
      ) : null}
    </section>
  );
}
