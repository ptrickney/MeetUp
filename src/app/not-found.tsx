import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-5 text-center">
      <h1 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold">
        Let&apos;s Meet Up… nowhere
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        This meetup link is lost in the group chat. Start a new one.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-2xl bg-[var(--bubble-bright)] px-5 py-3 font-extrabold text-[#062016]"
      >
        Let&apos;s Meet Up
      </Link>
    </main>
  );
}
