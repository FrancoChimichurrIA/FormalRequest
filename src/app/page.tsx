import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

const stack = [
  {
    title: "Next.js App Router",
    body: "TypeScript, Turbopack y layouts listos para producción en Vercel.",
  },
  {
    title: "AI SDK + Gateway",
    body: "Chat streaming en /api/chat. Modelos vía Vercel AI Gateway, sin keys de proveedor en el cliente.",
  },
  {
    title: "Marca ChimichurrIA",
    body: "Tokens, tipografía y atmósfera alineados con chimichurria.com para arrancar sin rediseñar.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-16 pt-10 md:pt-16">
      <section className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/60 px-6 py-14 md:px-12 md:py-20">
        <div
          className="animate-glow pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          aria-hidden
        />

        <p className="eyebrow animate-rise">Boiler · team@chimichurria.com</p>
        <h1 className="display animate-rise mt-6 max-w-3xl text-5xl md:text-7xl">
          <BrandMark className="text-[clamp(2.75rem,10vw,5.5rem)]" />
        </h1>
        <p className="animate-rise-delay mt-6 max-w-xl font-serif text-xl italic text-ink-muted md:text-2xl">
          Ordenamos. Automatizamos. Capacitamos. Este repo es el punto de partida
          para productos del estudio.
        </p>

        <div className="animate-rise-delay mt-10 flex flex-wrap gap-4">
          <Link
            href="/chat"
            className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-background transition hover:brightness-110"
          >
            Abrir chat demo →
          </Link>
          <a
            href="https://www.chimichurria.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-border px-6 py-3 text-sm text-ink-muted transition hover:border-brand/40 hover:text-foreground"
          >
            chimichurria.com
          </a>
        </div>
      </section>

      <section className="mt-16">
        <p className="eyebrow">Qué viene incluido</p>
        <h2 className="display mt-4 text-3xl md:text-5xl">Stack base</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {stack.map((item) => (
            <li key={item.title}>
              <h3 className="font-sans text-xl tracking-tight text-brand">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <p className="eyebrow">Arranque</p>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-border bg-surface p-5 text-sm text-ink-muted">
{`cp .env.example .env.local
npm install
npm run dev`}
        </pre>
      </section>
    </main>
  );
}
