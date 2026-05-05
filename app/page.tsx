import Image from "next/image";
import WaitlistForm from "./components/WaitlistForm";

const painPoints = [
  "A webhook fails once… and disappears forever",
  "You don't know what was sent or what your server returned",
  "You're restarting ngrok every day and updating URLs",
  "You accidentally process the same event twice",
];

const consequences = [
  {
    title: "Missed payments",
    desc: "A single failed Stripe webhook means an invoice that never closes.",
  },
  {
    title: "Duplicate orders",
    desc: "Retry logic without deduplication means customers get charged twice.",
  },
  {
    title: "Data out of sync",
    desc: "Your database diverges from reality with every silent failure.",
  },
  {
    title: "Hours wasted debugging",
    desc: "No logs. No history. Just guessing what happened and why.",
  },
];

const features = [
  {
    label: "DEVELOP",
    title: "Develop locally",
    desc: "Persistent URL + real-time inspector. No more ngrok resets.",
  },
  {
    label: "DELIVER",
    title: "Deliver reliably",
    desc: "Webhooks are queued and retried until they succeed.",
  },
  {
    label: "DEBUG",
    title: "Debug anything",
    desc: "See every event, every attempt, every response.",
  },
];

const steps = [
  {
    step: "1",
    title: "Run one command",
    desc: "Get a persistent tunnel URL that never changes — no account restarts, no config updates.",
    code: "hooklit listen",
  },
  {
    step: "2",
    title: "Point your provider at it",
    desc: "Paste the URL into Stripe, GitHub, Shopify, or any webhook source. Update it once, never again.",
    code: "https://your-id.hooklit.dev → localhost:3000",
  },
  {
    step: "3",
    title: "Watch events in real time",
    desc: "Inspect headers, bodies, and responses for every delivery attempt. Replay any event with one click.",
    code: "hooklit events --tail",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 font-sans">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-surface-border backdrop-blur-sm bg-background/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-2">
          <Image src="/logo-hooklit.png" alt="Hooklit" width={96} height={32} priority />
          <span className="text-2xl font-bold text-foreground">HookLit</span>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-8">
              Early Access
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Your webhooks are breaking.{" "}
              <span className="text-muted">You just don&apos;t see it.</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
              Hooklit gives you visibility, retries, and a persistent dev
              tunnel — all in one place.
            </p>
            <WaitlistForm />
          </div>
        </section>

        {/* Pain Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-surface-border">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-base font-mono text-muted mb-8">
              $ if you&apos;ve worked with webhooks, you&apos;ve hit this:
            </h2>
            <ul className="space-y-5">
              {painPoints.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-accent font-mono mt-0.5 shrink-0 select-none">
                    →
                  </span>
                  <span className="text-foreground text-base sm:text-lg leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Consequence Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                This isn&apos;t just annoying.
              </h2>
              <p className="text-accent font-semibold text-2xl sm:text-3xl mt-1">
                It breaks your product.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {consequences.map(({ title, desc }) => (
                <div
                  key={title}
                  className="bg-surface border border-surface-border rounded-lg p-5"
                >
                  <h3 className="font-semibold text-foreground mb-1.5">
                    {title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Overview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-surface-border">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
              One tool for the entire webhook lifecycle
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {features.map(({ label, title, desc }) => (
                <div key={label} className="border-l-2 border-accent pl-5">
                  <span className="text-accent text-xs font-mono font-semibold tracking-widest uppercase mb-2 block">
                    {label}
                  </span>
                  <h3 className="text-foreground font-semibold text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
              From dev to production in minutes
            </h2>
            <div className="space-y-10">
              {steps.map(({ step, title, desc, code }) => (
                <div key={step} className="flex gap-5">
                  <div className="shrink-0 w-8 h-8 rounded-full border border-accent text-accent flex items-center justify-center font-mono text-sm font-semibold mt-0.5">
                    {step}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">
                      {title}
                    </h3>
                    <p className="text-muted text-sm mb-3 leading-relaxed">
                      {desc}
                    </p>
                    <code className="block font-mono text-sm bg-surface border border-surface-border rounded-md px-4 py-3 text-accent">
                      {code}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Second CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface border-t border-surface-border">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Join the waitlist.
            </h2>
            <p className="text-muted mb-8">Be first when we launch.</p>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-surface-border py-8 px-4">
        <p className="text-center text-muted text-sm">© 2026 Hooklit</p>
      </footer>
    </div>
  );
}
