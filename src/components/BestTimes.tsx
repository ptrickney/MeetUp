import { formatHour, formatPrettyDate } from "@/lib/slots";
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
  const top = (perfect.length > 0 ? perfect : almost.length > 0 ? almost : overlaps).slice(
    0,
    8,
  );

  if (totalPeople === 0) {
    return (
      <section className="bubble-incoming p-5">
        <h2 className="font-[family-name:var(--font-fredoka)] text-2xl">
          Let&apos;s Meet Up… soon™
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Nobody has joined yet. Wild. Share the link.
        </p>
      </section>
    );
  }

  if (top.length === 0) {
    return (
      <section className="bubble-incoming p-5">
        <h2 className="font-[family-name:var(--font-fredoka)] text-2xl">
          Zero overlap. Peak friendship.
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Everyone said Let&apos;s Meet Up, then marked nothing. Fill the grid.
        </p>
      </section>
    );
  }

  const headline =
    perfect.length > 0
      ? "Let's Meet Up — for real"
      : totalPeople >= 2
        ? "Almost Let's Meet Up"
        : "Your solo Let's Meet Up";

  return (
    <section className="bubble animate-bubble-in p-5">
      <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-semibold">
        {headline}
      </h2>
      <p className="mt-1 text-sm text-white/80">
        {perfect.length > 0
          ? `${perfect.length} slot${perfect.length === 1 ? "" : "s"} where everyone can Let's Meet Up.`
          : "Best-effort times ranked by how many people said yes."}
      </p>
      <ul className="mt-4 flex flex-col gap-2">
        {top.map((slot) => (
          <li
            key={`${slot.slot_date}-${slot.slot_hour}`}
            className="flex items-center justify-between gap-3 rounded-xl bg-black/20 px-3 py-2"
          >
            <div>
              <p className="font-extrabold">
                {formatPrettyDate(slot.slot_date)} · {formatHour(slot.slot_hour)}
              </p>
              <p className="text-xs text-white/70">{slot.names.join(", ")}</p>
            </div>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
              {slot.count}/{totalPeople}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
