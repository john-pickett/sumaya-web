// The app's exercises: names, feelings, timings and shapes match src/data/breathing.json in the app repo.
export type Phase = { label: string; seconds: number; scale: number };
export type Shape = "square" | "circle" | "triangle" | "star";

export type Exercise = {
  id: string;
  name: string;
  feeling: string;
  emoji: string;
  description: string;
  shape: Shape;
  phases: Phase[];
  rounds: number;
  band: string;
  color: string;
  post?: string;
};

const FULL = 1;
const EMPTY = 0.45;

export const EXERCISES: Exercise[] = [
  {
    id: "box_breathing",
    name: "Box Breathing",
    feeling: "Stressed or overwhelmed",
    emoji: "😰",
    description: "A structured rhythm to anchor a racing mind.",
    shape: "square",
    phases: [
      { label: "Inhale", seconds: 4, scale: FULL },
      { label: "Hold", seconds: 4, scale: FULL },
      { label: "Exhale", seconds: 4, scale: EMPTY },
      { label: "Hold", seconds: 4, scale: EMPTY },
    ],
    rounds: 2,
    band: "#2b5677",
    color: "#9cc9ec",
    post: "/blog/box-breathing-technique",
  },
  {
    id: "four_seven_eight",
    name: "4-7-8 Breathing",
    feeling: "Anxious or restless",
    emoji: "😟",
    description: "A deep exhale technique to calm anxiety and prepare for sleep.",
    shape: "circle",
    phases: [
      { label: "Inhale", seconds: 4, scale: FULL },
      { label: "Hold", seconds: 7, scale: FULL },
      { label: "Exhale", seconds: 8, scale: EMPTY },
    ],
    rounds: 2,
    band: "#4f3f8c",
    color: "#b9a8ee",
    post: "/blog/4-7-8-breathing",
  },
  {
    id: "coherent",
    name: "Coherent Breathing",
    feeling: "Sad or emotionally low",
    emoji: "😔",
    description: "Slow, even breathing to gently lift a low mood.",
    shape: "circle",
    phases: [
      { label: "Inhale", seconds: 5, scale: FULL },
      { label: "Exhale", seconds: 5, scale: EMPTY },
    ],
    rounds: 3,
    band: "#2c6049",
    color: "#93d4b4",
  },
  {
    id: "physiological_sigh",
    name: "Physiological Sigh",
    feeling: "Panicked or need help now",
    emoji: "😱",
    description: "Two breaths in, one long breath out. One or two rounds is enough.",
    shape: "triangle",
    phases: [
      { label: "Inhale", seconds: 2, scale: 0.85 },
      { label: "Inhale again", seconds: 1, scale: FULL },
      { label: "Exhale", seconds: 6, scale: EMPTY },
    ],
    rounds: 2,
    band: "#9a4327",
    color: "#ffb597",
  },
  {
    id: "energizing",
    name: "Energizing Breath",
    feeling: "Tired or foggy",
    emoji: "😴",
    description: "Short, sharp cycles to shake off fatigue and restore focus.",
    shape: "star",
    phases: [
      { label: "Inhale", seconds: 1, scale: FULL },
      { label: "Exhale", seconds: 1, scale: EMPTY },
    ],
    rounds: 8,
    band: "#86305a",
    color: "#f7d465",
  },
];
