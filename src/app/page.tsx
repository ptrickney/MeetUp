import { CreateMeetupForm } from "@/components/CreateMeetupForm";

const CHAT_LINES = [
  "Let's Meet Up",
  "Let's Meet Up",
  "Let's Meet Up",
  "Let's Meet Up",
  "Let's Meet Up",
  "Let's Meet Up",
];

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-6 overflow-hidden opacity-40">
        <div className="marquee-track gap-8 px-4 font-[family-name:var(--font-fredoka)] text-sm tracking-wide text-[var(--muted)]">
          {[...CHAT_LINES, ...CHAT_LINES].map((line, i) => (
            <span key={`${line}-${i}`} className="whitespace-nowrap">
              {line} ·
            </span>
          ))}
        </div>
      </div>

      <section className="relative mx-auto flex min-h-[100svh] w-full max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
        <p className="animate-bubble-in mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
          Let&apos;s Meet Up · group chat energy → calendar reality
        </p>

        <h1 className="animate-brand-pulse font-[family-name:var(--font-fredoka)] text-5xl font-bold leading-[0.95] tracking-tight text-[var(--ink)] sm:text-7xl">
          Let&apos;s Meet Up
        </h1>

        <p className="animate-bubble-in mt-5 max-w-md text-lg text-[var(--muted)] [animation-delay:120ms]">
          The only app that understands your friendship is just three people
          typing Let&apos;s Meet Up forever — until you actually Let&apos;s Meet Up.
        </p>

        <div className="animate-bubble-in mt-8 flex w-full justify-center [animation-delay:220ms]">
          <div className="bubble w-full max-w-md p-5 text-left">
            <p className="mb-4 font-[family-name:var(--font-fredoka)] text-xl">
              Stop scrolling. Let&apos;s Meet Up.
            </p>
            <CreateMeetupForm />
          </div>
        </div>

        <div className="mt-10 flex max-w-lg flex-col gap-2 text-left">
          <ChatPreview name="Tanveer" delay="0ms" />
          <ChatPreview name="You" delay="80ms" align="right" />
          <ChatPreview name="Zeitz" delay="160ms" />
          <ChatPreview name="Tanveer" delay="240ms" />
          <ChatPreview name="Zeitz" delay="320ms" align="right" />
        </div>
      </section>
    </main>
  );
}

function ChatPreview({
  name,
  delay,
  align = "left",
}: {
  name: string;
  delay: string;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <div
      className={`animate-bubble-in flex ${right ? "justify-end" : "justify-start"}`}
      style={{ animationDelay: delay }}
    >
      <div
        className={`${right ? "bubble" : "bubble-incoming"} max-w-[80%] px-4 py-2.5`}
      >
        {!right ? (
          <p className="mb-0.5 text-[11px] font-bold text-[var(--muted)]">{name}</p>
        ) : null}
        <p className="font-semibold">Let&apos;s Meet Up</p>
      </div>
    </div>
  );
}
