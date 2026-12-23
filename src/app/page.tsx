import type { Metadata } from "next";
import Link from "next/link";

import BreathingDemo from "@/components/BreathingDemo";
import { DownloadBand } from "@/components/DownloadBand";
import { Phone } from "@/components/Phone";
import { Hills, Sparkles, Sun } from "@/components/Scene";
import { StickyCta } from "@/components/StickyCta";
import { StoreButtons } from "@/components/StoreButtons";

export const metadata: Metadata = {
  title: { absolute: "Sumaya: Free Meditation Timer & Breathing Exercises" },
  description:
    "Sumaya is a free meditation and breathing exercise app for iPhone and Android. Five breathing exercises matched to how you feel, a simple meditation timer, and a calendar to track your habit.",
  alternates: { canonical: "/" },
};

const TABS = [
  {
    title: "Meditate",
    body: "Set a timer from 2 to 30 minutes and sit. Soft chimes keep you company, and a fanfare marks the end.",
    src: "/app-screens/meditate.png",
    alt: "Sumaya’s meditation timer with 4:56 left",
  },
  {
    title: "Breathe",
    body: "Say how you feel and get an exercise to match. The shape on screen shows you when to breathe.",
    src: "/app-screens/breathing.png",
    alt: "Sumaya asking “How are you feeling?” with a breathing exercise for each mood",
  },
  {
    title: "Journey",
    body: "See every session on a calendar, keep a streak going and notice how you usually feel afterward.",
    src: "/app-screens/history.png",
    alt: "Sumaya’s Journey calendar with a completed breathing session",
  },
];

const GUIDE = [
  {
    title: "Sit however you like",
    body: "You don’t need to sit cross-legged on the floor. A chair is fine, as long as your spine is upright and you’re comfortable.",
  },
  {
    title: "Your mind will wander",
    body: "That’s not a failure, it’s the whole game. The moment you notice you’ve drifted off, that noticing is the meditation.",
  },
  {
    title: "Little and often wins",
    body: "Five minutes every day will change you more than forty-five minutes once a week. Think of it like brushing your teeth.",
  },
];

const FAQ = [
  { q: "Is Sumaya free?", a: "Yes. There are no ads, no subscription and no account to create." },
  { q: "I’ve never meditated. Where do I start?", a: "Start with the 2-minute timer. The app includes a plain-language guide that covers how to sit, what to focus on and what to do when your mind wanders." },
  { q: "Which breathing exercise should I use?", a: "Tell Sumaya how you feel and it suggests one: Box Breathing for stress, 4-7-8 for anxiety, Coherent Breathing for low moods, the Physiological Sigh for panic and Energizing Breath for tiredness." },
  { q: "Does it work without an internet connection?", a: "Yes. The timer, breathing exercises and your history all work offline." },
  { q: "What happens to my mood check-ins?", a: "They stay on your phone. We never receive how you say you feel after a session." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="sky relative isolate overflow-hidden text-white">
        <Sparkles />
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-14 pb-32 md:grid-cols-[1.1fr_1fr] md:pt-24 md:pb-44">
          <div>
            <h1 className="title text-5xl sm:text-6xl lg:text-7xl">Your pocket of peace.</h1>
            <p className="mt-5 max-w-lg text-lg font-semibold text-pretty text-white/95 sm:text-xl">
              A meditation timer and five breathing exercises matched to how you feel. Whether you have 2 minutes or 30.
            </p>
            <StoreButtons location="hero" className="mt-8" />
            <p className="mt-5 text-lg font-bold">
              Free, with no account.{" "}
              <a href="#breathe" className="underline decoration-sun decoration-2 underline-offset-4">
                Or take a breath right here.
              </a>
            </p>
          </div>
          <Sun className="mx-auto w-64 sm:w-80 lg:w-96" preload />
        </div>
        <Hills />
      </section>

      <BreathingDemo />

      {/* The app */}
      <section className="bg-lavender py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="title max-w-2xl text-4xl sm:text-5xl">One simple idea. That’s the whole app.</h2>
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto px-4 pb-12 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {TABS.map((tab) => (
              <article key={tab.title} className="flex w-64 shrink-0 snap-center flex-col md:w-auto">
                <h3 className="title text-2xl text-violet">{tab.title}</h3>
                <p className="mt-2 mb-6 max-w-sm font-semibold text-ink-soft">{tab.body}</p>
                <Phone src={tab.src} alt={tab.alt} className="mt-auto max-w-64" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-apricot py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="title max-w-2xl text-4xl sm:text-5xl">New to meditation? You can’t do it wrong.</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {GUIDE.map((g) => (
              <div key={g.title} className="border-t-4 border-ink pt-4">
                <dt className="title text-2xl">{g.title}</dt>
                <dd className="mt-2 text-lg font-semibold text-ink/85">{g.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-lg font-semibold">
            The full guide is built into the app.{" "}
            <Link href="/blog/how-to-start-meditating" className="font-extrabold underline underline-offset-4">
              Or read how to start on the blog.
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 bg-violet py-16 text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="title text-4xl sm:text-5xl">Questions, answered calmly</h2>
          <div className="mt-8 grid gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-dusk px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl text-sun transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-2 font-semibold text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <DownloadBand location="download" title="Meditate. Breathe. Reset." text="Two quiet minutes is a good place to start." />
      <StickyCta />
    </>
  );
}
