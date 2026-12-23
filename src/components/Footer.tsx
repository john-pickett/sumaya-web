import Image from "next/image";
import Link from "next/link";

import { StoreButtons } from "@/components/StoreButtons";

const GROUPS = [
  { title: "Sumaya", links: [["/#breathe", "Try a breath"], ["/#faq", "FAQ"], ["/blog", "Blog"]] },
  { title: "Legal", links: [["/privacy", "Privacy policy"]] },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/icon.png" alt="" width={40} height={40} className="rounded-full" />
            <span className="title text-2xl">Sumaya</span>
          </Link>
          <p className="mt-4 max-w-sm font-semibold text-mist">
            Meditation and breathing exercises for everyday life. Free on iPhone and Android.
          </p>
          <StoreButtons location="footer" className="mt-6" />
        </div>
        {GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="title text-lg">{group.title}</h2>
            <ul className="mt-3 space-y-2 font-bold text-mist">
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="px-4 pb-24 text-center text-sm font-semibold text-mist/80 md:pb-8">
        © {new Date().getFullYear()}{" "}
        <a href="https://fiveamsoftware.com" className="hover:text-white">
          Five AM Software
        </a>
      </p>
    </footer>
  );
}
