import Image from "next/image";

import { StoreButtons } from "@/components/StoreButtons";

export function AppCta({ children }: { children?: React.ReactNode }) {
  return (
    <aside
      aria-label="Get the Sumaya app"
      className="not-prose my-14 flex flex-col items-center gap-6 rounded-[2rem] bg-linear-to-br from-dusk via-violet to-[#9465a4] p-6 text-center text-white shadow-xl shadow-dusk/25 sm:flex-row sm:gap-8 sm:p-8 sm:text-left lg:-mx-12"
    >
      <Image
        src="/icon.png"
        alt=""
        width={176}
        height={176}
        className="h-36 w-36 shrink-0 rounded-full ring-8 ring-sun/50 sm:h-44 sm:w-44"
      />
      <div>
        <p className="title text-3xl sm:text-4xl">Take a breath with Sumaya</p>
        <div className="mt-2 text-lg leading-snug font-semibold text-white/95">
          {children ?? "Short breathing exercises and a simple meditation timer, whenever you need them."}
        </div>
        <StoreButtons location="post" large className="mt-6 justify-center sm:justify-start" />
        <p className="mt-3 font-bold text-mist">Free, with no account or ads.</p>
      </div>
    </aside>
  );
}

// Posts carry a quote with both store links and, usually, a line about when the app helps.
// A post without one gets a banner before its second heading.
const STORE_LINKS =
  /^> \[Download on the App Store\]\([^)]*\) [*·] \[Get it on Google Play\]\([^)]*\)[ ]*(?:\n>[ ]*(?=\n))*(?:\n> ?(\S.*))?$/gm;

export function withAppCtas(markdown: string): string {
  const result = markdown.replace(STORE_LINKS, (_, line?: string) => (line ? `<AppCta>${line}</AppCta>` : "<AppCta />"));
  if (result !== markdown) return result;
  const secondHeading = [...markdown.matchAll(/^## /gm)][1]?.index;
  return secondHeading ? `${markdown.slice(0, secondHeading)}<AppCta />\n\n${markdown.slice(secondHeading)}` : markdown;
}
