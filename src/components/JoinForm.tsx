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
      className="bubble-incoming animate-bubble-in mx-auto flex w-full max-w-md flex-col gap-3 p-5"
    >
      <p className="font-[family-name:var(--font-fredoka)] text-2xl font-semibold">
        Let&apos;s Meet Up
      </p>
      <p className="text-sm text-[var(--muted)]">
        Drop your name. Then paint the hours you can actually show up (wild
        concept).
      </p>
      <input type="hidden" name="slug" value={slug} />
      <input
        name="name"
        required
        maxLength={32}
        placeholder="Your name"
        className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 outline-none ring-[var(--bubble-bright)] placeholder:text-white/30 focus:ring-2"
      />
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
