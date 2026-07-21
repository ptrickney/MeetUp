"use client";

import { useActionState } from "react";
import { joinMeetup } from "@/app/actions";

type State = { error?: string } | undefined;

async function action(_prev: State, formData: FormData): Promise<State> {
  return joinMeetup(formData);
}

export function JoinForm({ slug }: { slug: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form
      action={formAction}
      className="bubble-incoming animate-bubble-in mx-auto flex w-full max-w-lg flex-col gap-3 p-5"
    >
      <input type="hidden" name="slug" value={slug} />
      <label className="flex flex-col gap-1.5">
        <span className="font-[family-name:var(--font-fredoka)] text-xl font-semibold">
          Your name to Let&apos;s Meet Up
        </span>
        <input
          name="name"
          required
          autoFocus
          maxLength={32}
          placeholder="Type it. Let's Meet Up."
          className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-base outline-none ring-[var(--bubble-bright)] placeholder:text-white/30 focus:ring-2"
        />
      </label>
      <p className="text-sm text-[var(--muted)]">
        Then paint the hours you can actually show up. Wild concept: Let&apos;s Meet
        Up for real.
      </p>
      {state?.error ? (
        <p className="text-sm text-red-200">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-2xl bg-[var(--bubble)] px-4 py-3 font-extrabold text-[var(--bubble-ink)] disabled:opacity-60"
      >
        {pending ? "Let's Meet Up…" : "Let's Meet Up"}
      </button>
    </form>
  );
}
