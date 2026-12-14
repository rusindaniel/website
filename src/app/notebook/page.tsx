import { Download } from "lucide-react";

export default function Home() {
  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-280 py-12 sm:py-16 lg:py-28">
      <div className="grid grid-cols-1 items-start gap-10 min-[801px]:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] min-[801px]:gap-[clamp(2.5rem,6vw,5rem)]">
        <section className="max-w-[65ch] animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#999] sm:mb-12">
            Notebook
          </p>

          <h1 className="mb-7 text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.055em] text-black text-balance">
            Modular And
            <br />
            Complex Analysis
          </h1>

          <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-[#454545] max-[480px]:text-base">
            <p>
              A personal notebook with my math ideas, notes, and own
              definitions/theorems.
            </p>

            <p>
              The main topics here are{" "}
              <i className="mx-[-0.1em] rounded-none bg-[#e8e8e8] px-[0.3em] py-[0.05em] font-semibold not-italic text-black [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
                Modular Forms, Analysis, Complex Analysis, Elliptic Curves,
                Lattice Theory, and Langlands, alongside proofs, Groups,
                existing conjectures, etc.
              </i>
            </p>

            <p>
              This is a personal notebook, and errors/stylistic choices are
              likely to appear. However, anyone is free to read it and get
              inspired.
            </p>

            <p>
              I update it periodically, but the latest version may not always be
              available here.
            </p>
          </div>

          <a
            href="/files/note.pdf"
            download
            className="mt-9 inline-flex w-full items-center justify-center gap-3 border border-black bg-black px-6 py-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-black sm:w-auto"
          >
            <Download size={18} strokeWidth={1.8} />
            Download notebook (PDF)
          </a>
        </section>

        <aside className="flex w-full flex-col gap-4 animate-[rise_0.8s_cubic-bezier(0.16,1,0.3,1)_0.1s_both] min-[801px]:sticky min-[801px]:top-12 min-[801px]:self-start max-[800px]:mx-auto max-[800px]:max-w-95">
          <figure className="relative isolate">
            <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-black" />

            <img
              src="/files/cov.png"
              alt="Modular And Complex Analysis notebook cover"
              loading="eager"
              decoding="async"
              className="block h-auto w-full border border-black bg-white transition-transform duration-300 ease-out hover:-translate-x-1 hover:-translate-y-1"
            />
          </figure>
        </aside>
      </div>
    </main>
  );
}
