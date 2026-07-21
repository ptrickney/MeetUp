"use client";

import { useState } from "react";

export function ShareLink({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/m/${slug}`
      : `/m/${slug}`;

  async function copy() {
    const full =
      typeof window !== "undefined"
        ? `${window.location.origin}/m/${slug}`
        : url;
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <code className="max-w-full truncate rounded-xl bg-black/30 px-3 py-2 text-sm text-[var(--bubble-bright)]">
        /m/{slug}
      </code>
      <button
        type="button"
        onClick={copy}
        className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/15"
      >
        {copied ? "Copied. Let's Meet Up." : "Copy Let's Meet Up link"}
      </button>
      <p className="w-full text-xs text-[var(--muted)]">
        Send this so they can also Let&apos;s Meet Up.
      </p>
    </div>
  );
}
