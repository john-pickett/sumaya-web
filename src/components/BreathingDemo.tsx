"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";
import { EXERCISES, type Exercise, type Shape } from "@/lib/exercises";

type Step = { round: number; phase: number; left: number };

const SHAPES: Record<Shape, React.ReactNode> = {
  square: <rect x="14" y="14" width="172" height="172" rx="22" />,
  circle: <circle cx="100" cy="100" r="92" />,
  triangle: <path d="M100 26 L182 170 H18 Z" strokeWidth="18" strokeLinejoin="round" />,
  star: (
    <path
      d="M100 16 L125 70 L184 77 L140 117 L152 176 L100 146 L48 176 L60 117 L16 77 L75 70 Z"
      strokeWidth="12"
      strokeLinejoin="round"
    />
  ),
};

function next({ phases, rounds }: Exercise, step: Step): Step | null {
  if (step.left > 1) return { ...step, left: step.left - 1 };
  const phase = (step.phase + 1) % phases.length;
  const round = step.round + (phase === 0 ? 1 : 0);
  return round < rounds ? { round, phase, left: phases[phase].seconds } : null;
}

export default function BreathingDemo() {
  const [exercise, setExercise] = useState(EXERCISES[0]);
  const [step, setStep] = useState<Step | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!step) return;
    const timer = setTimeout(() => {
      const upcoming = next(exercise, step);
      setStep(upcoming);
      if (!upcoming) {
        setDone(true);
        track("demo_finished", { exercise: exercise.id });
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [step, exercise]);

  function choose(chosen: Exercise) {
    setExercise(chosen);
    setStep(null);
    setDone(false);
  }

  function start() {
    setDone(false);
    setStep({ round: 0, phase: 0, left: exercise.phases[0].seconds });
    track("demo_started", { exercise: exercise.id });
  }

  const phase = step && exercise.phases[step.phase];
  const total = exercise.rounds * exercise.phases.reduce((sum, p) => sum + p.seconds, 0);
  const remaining = step ? exercise.rounds - step.round : 0;

  return (
    <section
      id="breathe"
      aria-labelledby="breathe-title"
      className="scroll-mt-14 py-9 text-white transition-colors duration-700 sm:py-24"
      style={{ backgroundColor: exercise.band }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 md:grid-cols-2 md:gap-12">
        <div>
          <h2 id="breathe-title" className="title text-4xl sm:text-5xl">
            How are you feeling?
          </h2>
          <p className="mt-4 max-w-md text-lg font-semibold text-white/90">
            Sumaya matches a breathing exercise to your mood. Pick one and try it here.
          </p>
          <div role="group" aria-labelledby="breathe-title" className="mt-5 grid max-w-md grid-cols-5 gap-2 md:grid-cols-1">
            {EXERCISES.map((e) => {
              const active = e.id === exercise.id;
              return (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(e)}
                  className={`flex cursor-pointer items-center justify-center gap-3 rounded-2xl px-4 py-2.5 text-left md:justify-start transition-colors ${
                    active ? "bg-white text-ink" : "bg-black/20 hover:bg-black/30"
                  }`}
                >
                  <span className="text-3xl md:text-2xl" aria-hidden>
                    {e.emoji}
                  </span>
                  <span className="sr-only leading-tight md:not-sr-only">
                    <span className="block font-extrabold">{e.feeling}</span>
                    <span className={`text-sm font-semibold ${active ? "text-ink-soft" : "text-white/85"}`}>{e.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-center font-extrabold md:hidden" aria-hidden>
            {exercise.feeling}
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative grid aspect-square w-full max-w-48 place-items-center sm:max-w-80">
            <svg
              viewBox="0 0 200 200"
              aria-hidden
              className="h-full w-full"
              style={{
                fill: exercise.color,
                stroke: exercise.color,
                transform: `scale(${phase ? phase.scale : done ? 0.45 : 0.75})`,
                transition: `transform ${phase ? phase.seconds : 0.8}s ease-in-out, fill 0.7s, stroke 0.7s`,
              }}
            >
              {SHAPES[exercise.shape]}
            </svg>
            {phase && (
              <span className="title absolute text-4xl text-ink tabular-nums" aria-hidden>
                {step.left}
              </span>
            )}
          </div>

          <p className="title mt-2 text-3xl sm:mt-4" aria-live="polite">
            {phase ? phase.label : done ? "Nicely done" : exercise.name}
          </p>
          <p className="mt-2 min-h-14 max-w-sm font-semibold text-white/90">
            {phase
              ? `${remaining} ${remaining === 1 ? "round" : "rounds"} left`
              : done
                ? "Notice how you feel now. The app adds chimes and gentle taps, so you can close your eyes."
                : exercise.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {step ? (
              <button
                type="button"
                onClick={() => choose(exercise)}
                className="cursor-pointer rounded-full border-2 border-white/60 px-7 py-3 text-lg font-extrabold hover:bg-white/10"
              >
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={start}
                className="cursor-pointer rounded-full bg-white px-7 py-3 text-lg font-extrabold text-ink hover:bg-white/90"
              >
                {done ? "Go again" : `Start, ${total} seconds`}
              </button>
            )}
            {done && (
              <a href="#download" className="font-extrabold underline underline-offset-4">
                Get the app
              </a>
            )}
            {!step && !done && exercise.post && (
              <Link href={exercise.post} className="font-extrabold underline underline-offset-4">
                How it works
              </Link>
            )}
          </div>
          <p className="mt-5 text-sm font-semibold text-white/85">If you feel light-headed, stop and breathe normally.</p>
        </div>
      </div>
    </section>
  );
}
