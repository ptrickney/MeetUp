"use server";

import { customAlphabet } from "nanoid";
import { addDays, format } from "date-fns";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const makeSlug = customAlphabet("abcdefghijklmnopqrstuvwxyz23456789", 8);

function cleanName(name: string) {
  return name.trim().replace(/\s+/g, " ").slice(0, 32);
}

export async function createMeetup(formData: FormData) {
  const creatorName = cleanName(String(formData.get("creatorName") ?? ""));
  const days = Number(formData.get("days") ?? 7);

  if (!creatorName) {
    return { error: "Say your name so we know who wants to Let's Meet Up." };
  }

  const dayCount = [3, 7, 14].includes(days) ? days : 7;
  const start = new Date();
  const startDate = format(start, "yyyy-MM-dd");
  const endDate = format(addDays(start, dayCount - 1), "yyyy-MM-dd");
  const slug = makeSlug();

  const supabase = await createClient();
  const { data: meetup, error } = await supabase
    .from("meetups")
    .insert({
      slug,
      title: "Let's Meet Up",
      creator_name: creatorName,
      start_date: startDate,
      end_date: endDate,
      hour_start: 9,
      hour_end: 22,
    })
    .select("id")
    .single();

  if (error || !meetup) {
    return { error: `Couldn't Let's Meet Up: ${error?.message ?? "unknown"}` };
  }

  await supabase.from("participants").insert({
    meetup_id: meetup.id,
    name: creatorName,
  });

  redirect(`/m/${slug}?name=${encodeURIComponent(creatorName)}`);
}

export async function joinMeetup(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  const name = cleanName(String(formData.get("name") ?? ""));

  if (!slug || !name) {
    return { error: "Name required. Let's Meet Up needs faces (well, names)." };
  }

  const supabase = await createClient();
  const { data: meetup, error: meetupError } = await supabase
    .from("meetups")
    .select("id")
    .eq("slug", slug)
    .single();

  if (meetupError || !meetup) {
    return { error: "This Let's Meet Up vanished into the chat abyss." };
  }

  const { data: existing } = await supabase
    .from("participants")
    .select("id, name")
    .eq("meetup_id", meetup.id)
    .ilike("name", name)
    .maybeSingle();

  if (!existing) {
    const { error } = await supabase.from("participants").insert({
      meetup_id: meetup.id,
      name,
    });
    if (error) {
      return { error: `Join failed: ${error.message}` };
    }
  }

  revalidatePath(`/m/${slug}`);
  redirect(`/m/${slug}?name=${encodeURIComponent(name)}`);
}

export async function saveAvailability(input: {
  slug: string;
  participantId: string;
  slots: { slot_date: string; slot_hour: number }[];
}) {
  const supabase = await createClient();

  const { error: deleteError } = await supabase
    .from("availability")
    .delete()
    .eq("participant_id", input.participantId);

  if (deleteError) {
    return { error: deleteError.message };
  }

  if (input.slots.length > 0) {
    const { error } = await supabase.from("availability").insert(
      input.slots.map((slot) => ({
        participant_id: input.participantId,
        slot_date: slot.slot_date,
        slot_hour: slot.slot_hour,
      })),
    );
    if (error) return { error: error.message };
  }

  revalidatePath(`/m/${input.slug}`);
  return { ok: true as const };
}
