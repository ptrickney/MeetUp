import Link from "next/link";
import { notFound } from "next/navigation";
import { AvailabilityGrid } from "@/components/AvailabilityGrid";
import { BestTimes } from "@/components/BestTimes";
import { JoinForm } from "@/components/JoinForm";
import { ShareLink } from "@/components/ShareLink";
import { computeOverlaps } from "@/lib/slots";
import { createClient } from "@/lib/supabase/server";
import type { Availability, Meetup, Participant } from "@/lib/types";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string }>;
};

export default async function MeetupPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { name } = await searchParams;
  const supabase = await createClient();

  const { data: meetup, error } = await supabase
    .from("meetups")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !meetup) notFound();

  const typedMeetup = meetup as Meetup;

  const { data: participantsData } = await supabase
    .from("participants")
    .select("*")
    .eq("meetup_id", typedMeetup.id)
    .order("created_at", { ascending: true });

  const participants = (participantsData ?? []) as Participant[];

  const participantIds = participants.map((p) => p.id);
  let availability: Availability[] = [];

  if (participantIds.length > 0) {
    const { data: availabilityData } = await supabase
      .from("availability")
      .select("*")
      .in("participant_id", participantIds);
    availability = (availabilityData ?? []) as Availability[];
  }

  const me =
    name &&
    participants.find((p) => p.name.toLowerCase() === name.trim().toLowerCase());

  let current = me;
  if (name && !current) {
    const cleaned = name.trim().slice(0, 32);
    const { data: inserted } = await supabase
      .from("participants")
      .insert({ meetup_id: typedMeetup.id, name: cleaned })
      .select("*")
      .maybeSingle();
    if (inserted) {
      current = inserted as Participant;
      participants.push(current);
    }
  }

  const namesById = Object.fromEntries(participants.map((p) => [p.id, p.name]));
  const overlaps = computeOverlaps(namesById, availability);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/"
            className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
          >
            ← Let&apos;s Meet Up home
          </Link>
          <h1 className="mt-2 font-[family-name:var(--font-fredoka)] text-4xl font-bold sm:text-5xl">
            Let&apos;s Meet Up
          </h1>
          <p className="mt-1 text-[var(--muted)]">
            Started by{" "}
            <span className="text-[var(--ink)]">{typedMeetup.creator_name}</span> who
            said Let&apos;s Meet Up · {participants.length} friend
            {participants.length === 1 ? "" : "s"} in the Let&apos;s Meet Up loop
          </p>
        </div>
        <ShareLink slug={slug} />
      </header>

      {!current ? (
        <JoinForm slug={slug} />
      ) : (
        <p className="rounded-2xl border border-[var(--bubble-bright)]/30 bg-black/20 px-4 py-3 text-sm text-[var(--muted)]">
          Signed in as <strong className="text-[var(--ink)]">{current.name}</strong> —
          time to paint your Let&apos;s Meet Up hours.
        </p>
      )}

      <BestTimes overlaps={overlaps} totalPeople={participants.length} />

      {current ? (
        <AvailabilityGrid
          meetup={typedMeetup}
          me={current}
          participants={participants}
          availability={availability}
        />
      ) : (
        <p className="text-center text-sm text-[var(--muted)]">
          Enter your name above to Let&apos;s Meet Up on the grid.
        </p>
      )}

      {participants.length > 0 ? (
        <section className="bubble-incoming p-4">
          <h3 className="font-[family-name:var(--font-fredoka)] text-lg">
            Who keeps saying Let&apos;s Meet Up
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {participants.map((p) => (
              <li
                key={p.id}
                className="rounded-full bg-black/25 px-3 py-1 text-sm font-semibold"
              >
                {p.name} · Let&apos;s Meet Up
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
