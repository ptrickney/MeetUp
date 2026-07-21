"use client";

import { useActionState } from "react";
import { createMeetup } from "@/app/actions";

type State = { error?: string } | undefined;

async function action(_prev: State, formData: FormData): Promise<State> {
  return createMeetup(formData);
}

export function CreateMeetupForm() {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex w-full max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-sm font-semibold text-[var(--muted)]">
          Your name (so we know who keeps saying it)
        </span>
        <input
          name="creatorName"
          required
          maxLength={32}
          placeholder="e.g. Tanveer"
          className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-base outline-none ring-[var(--bubble-bright)] placeholder:text-white/30 focus:ring-2"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-sm font-semibold text-[var(--muted)]">
          How many days of &quot;Let&apos;s Meet Up&quot;?
        </span>
        <select
          name="days"
          defaultValue="7"
          className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-base outline-none ring-[var(--bubble-bright)] focus:ring-2"
        >
          <option value="3">3 days of cope</option>
          <option value="7">7 days (classic)</option>
          <option value="14">14 days of pure hope</option>
        </select>
      </label>

      {state?.error ? (
        <p className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 rounded-2xl bg-[var(--bubble-bright)] px-5 py-3.5 text-lg font-extrabold text-[#062016] transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Let's Meet Up…" : "Let's Meet Up"}
      </button>
    </form>
  );
}
