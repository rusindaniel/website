export default function Home() {
  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-280 py-12 sm:py-16 lg:py-28">
      <div className="grid grid-cols-1 items-start gap-10 min-[801px]:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] min-[801px]:gap-[clamp(2.5rem,6vw,5rem)]">
        <section className="max-w-[65ch] animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
          <nav
            className="mb-7 flex flex-wrap gap-3 sm:mb-12"
            aria-label="Social links"
          >
            <a
              href="https://github.com/rusindaniel"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-[#d0d0d0] bg-white px-4 py-2.5 text-sm font-semibold text-[#111] transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
            >
              <img
                src="https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/github.svg"
                alt=""
                width="18"
                height="18"
                className="transition-[filter] duration-200 group-hover:invert"
              />
              GitHub
            </a>
          </nav>

          <h1 className="mb-7 text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.055em] text-black text-balance">
            \\ Welcome
          </h1>

          <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-[#454545] max-[480px]:text-base">
            <p>
              Hello, I am{" "}
              <b className="font-semibold text-[#111]">Rusin Danilo</b>, or
              Daniel. I am a 15-year old (born May 25th, 2011) working on hobby
              projects. Some hobbies are digital art and chess. I do low-level
              coding, although worked with Next.Js, Typescript, etc. Mostly
              frontend, don't expect much functionality.
            </p>

            <p>
              I work mostly on math, and math-related programming; my main areas
              are{" "}
              <i className="mx-[-0.1em] rounded-none bg-[#e8e8e8] px-[0.3em] py-[0.05em] font-semibold not-italic text-black [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
                Modular Forms, Analysis, Complex Analysis, Elliptic Curves,
                Lattice Theory, and Langlands.
              </i>{" "}
              There are different things, and they're mostly connected, but
              these are my main ones.
            </p>

            <p>
              I keep a notebook of my math ideas, and you can download it I
              titled it "Modular and Complex Analysis", and you're free to read
              it anytime.&nbsp;
              <i className="mx-[-0.1em] rounded-none bg-[#e8e8e8] px-[0.3em] py-[0.05em] font-semibold not-italic text-black [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
                I usually update my notebook spontaneously, so don't expect the
                latest stuff from the download you see.
              </i>{" "}
              I do periodically update it, though.
            </p>

            <p>
              And also, don't expect much from it. Sure there might be error
              analysis missing, or some proof or definition is quite
              "interesting", but it's a notebook. A personal thing. And if you
              find something cool, then i'd be more than happy.
            </p>
          </div>
        </section>

        <aside className="flex w-full flex-col gap-5 animate-[rise_0.8s_cubic-bezier(0.16,1,0.3,1)_0.1s_both] min-[801px]:sticky min-[801px]:top-12 min-[801px]:self-start max-[800px]:mx-auto max-[800px]:max-w-95">
          <figure className="relative isolate">
            <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-black" />

            <div className="relative overflow-hidden border border-black bg-[#e8e8e8]">
              <img
                src="/viz.png"
                alt="Photo"
                loading="eager"
                decoding="async"
                className="block aspect-4/5 h-auto w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>

            <figcaption className="mt-3 flex items-center justify-between text-xs font-medium tracking-wide text-[#777]">
              <span></span>
              <span>Svalyava, Zakkarpatska Oblast, Ukraine</span>
            </figcaption>
          </figure>

          <div className="border-t border-[#d0d0d0] pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-black">Currently</span>
              <span className="text-[#999]">2026::2011</span>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#555]">
              <div className="flex items-center justify-between gap-4">
                <span>Working on</span>
                <span className="font-medium text-black">Mathematics</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Building</span>
                <span className="font-medium text-black">Software</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Learning</span>
                <span className="font-medium text-black">Math, CS, Chess</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#d0d0d0] pt-4 text-[11px] font-medium tracking-[0.15em] text-[#999]">
            <span>Rusin Danilo</span>
            <span>RD</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
