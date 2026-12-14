import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#d0d0d0] bg-[#f5f5f5]">
      <div className="mx-auto flex w-[calc(100%-3rem)] max-w-280 flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold tracking-tight text-black">
          Rusin Danilo
        </span>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#555]"
        >
          <Link href="/" className="transition-colors hover:text-black">
            Home
          </Link>

          <Link href="/blog" className="transition-colors hover:text-black">
            Blog
          </Link>

          <Link href="/notebook" className="transition-colors hover:text-black">
            Notebook
          </Link>

          <Link href="/gallery" className="transition-colors hover:text-black">
            Gallery
          </Link>

          <Link href="/projects" className="transition-colors hover:text-black">
            Projects
          </Link>

          <a
            href="https://github.com/rusindaniel"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-black"
          >
            GitHub
          </a>

          <a
            href="mailto:rusindanilo.ol@gmail.com"
            className="transition-colors hover:text-black"
          >
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
