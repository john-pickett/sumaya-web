import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-dusk text-white">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 sm:gap-7">
        <Link href="/" className="mr-auto flex items-center gap-2.5">
          <Image src="/icon.png" alt="" width={40} height={40} className="rounded-full" />
          <span className="title text-2xl">Sumaya</span>
        </Link>
        <Link href="/#breathe" className="hidden font-extrabold text-mist hover:text-white sm:block">
          Breathe
        </Link>
        <Link href="/#faq" className="hidden font-extrabold text-mist hover:text-white sm:block">
          FAQ
        </Link>
        <Link href="/blog" className="font-extrabold text-mist hover:text-white">
          Blog
        </Link>
        <Link href="/#download" className="rounded-full bg-sun px-5 py-2 font-extrabold text-ink hover:brightness-105">
          Get the app
        </Link>
      </nav>
    </header>
  );
}
