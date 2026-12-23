import { Hills, Sparkles, Sun } from "@/components/Scene";
import { StoreButtons } from "@/components/StoreButtons";

export function DownloadBand({ location, title, text }: { location: string; title: string; text: string }) {
  return (
    <section id="download" className="sky relative isolate scroll-mt-16 overflow-hidden text-center text-white">
      <Sparkles />
      <div className="mx-auto max-w-3xl px-4 pt-16 pb-32 sm:pt-24 md:pb-44">
        <Sun className="mx-auto w-44" />
        <h2 className="title mt-10 text-5xl sm:text-6xl">{title}</h2>
        <p className="mt-4 text-lg font-semibold text-balance">{text}</p>
        <StoreButtons location={location} className="mt-8 justify-center" />
      </div>
      <Hills />
    </section>
  );
}
