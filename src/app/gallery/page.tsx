import fs from "fs";
import path from "path";
import { Download } from "lucide-react";

export default function Gallery() {
  const artworkDir = path.join(process.cwd(), "public", "artwork");

  const artworks = fs
    .readdirSync(artworkDir)
    .filter((file) => file.toLowerCase().endsWith(".png")) // slop search
    .sort((a, b) => a.localeCompare(b));

  const titleFromFilename = (filename: string) =>
    path
      .parse(filename)
      .name.replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-280 py-12 sm:py-16 lg:py-28">
      <section className="animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
        <header className="mx-auto mb-12 max-w-[65ch] text-center sm:mb-16">
          <h1 className="mb-5 text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.055em] text-black text-balance">
            \\ Artwork
          </h1>

          <p className="text-[1.0625rem] leading-[1.75] text-[#454545]">
            A collection of artworks/digital arts I make time to time, inspired
            by styles like Radiohead/Digital core. All artworks are 2000x2000,
            and are free to download.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((file, index) => (
            <figure
              key={file}
              className="group animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{
                animationDelay: `${Math.min(index * 0.06, 0.6)}s`,
              }}
            >
              <div className="relative isolate">
                <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-black transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

                <div className="overflow-hidden border border-black bg-[#e8e8e8]">
                  <img
                    src={`/artwork/${encodeURIComponent(file)}`}
                    alt={titleFromFilename(file)}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-square h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              <figcaption className="mt-4 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-black">
                  {titleFromFilename(file)}
                </span>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-[#999]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <a
                    href={`/artwork/${encodeURIComponent(file)}`}
                    download={file}
                    aria-label={`Download ${titleFromFilename(file)}`}
                    className="text-[#999] transition-colors duration-200 hover:text-black"
                  >
                    <Download size={15} strokeWidth={1.8} />
                  </a>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {artworks.length === 0 && (
          <p className="border border-[#d0d0d0] py-12 text-center text-sm text-[#999]">
            No artworks found.
          </p>
        )}
      </section>
    </main>
  );
}
