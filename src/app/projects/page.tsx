import fs from "fs";
import path from "path";

type Project = {
  name: string;
  description: string;
  link: string;
  image: string;
};

function readProjectInfo(content: string) {
  const get = (key: string) =>
    content.match(new RegExp(`^${key}:"(.*)"$`, "m"))?.[1] ?? "";

  return {
    name: get("n"),
    description: get("d"),
    link: get("l").match(/\[.*?\]\((.*?)\)/)?.[1] ?? get("l"),
  };
}

export default function Projects() {
  const projectsDir = path.join(process.cwd(), "public", "proj"); // slopsearch appears once again

  const projects: Project[] = fs
    .readdirSync(projectsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d+$/.test(entry.name))
    .sort((a, b) => Number(a.name) - Number(b.name))
    .flatMap((entry) => {
      const dir = path.join(projectsDir, entry.name);
      const infoPath = path.join(dir, "inf.txt");
      const imagePath = path.join(dir, "cov.png");

      if (!fs.existsSync(infoPath) || !fs.existsSync(imagePath)) return [];

      const info = readProjectInfo(fs.readFileSync(infoPath, "utf8"));

      if (!info.name) return [];

      return [
        {
          ...info,
          image: `/proj/${entry.name}/cov.png`,
        },
      ];
    });

  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-280 py-12 sm:py-16 lg:py-28">
      <section className="animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
        <header className="mx-auto mb-12 max-w-[65ch] text-center sm:mb-16">
          <h1 className="mb-5 text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.055em] text-black text-balance">
            \\ Projects
          </h1>

          <p className="text-[1.0625rem] leading-[1.75] text-[#454545]">
            Projects I make which range from coding, books, etc.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="group animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{
                animationDelay: `${Math.min(index * 0.06, 0.6)}s`,
              }}
            >
              <div className="relative isolate">
                <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-black transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

                <div className="overflow-hidden border border-black bg-[#e8e8e8]">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-square h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-lg font-semibold tracking-tight text-black">
                  {project.name}
                </h2>

                <p className="mt-2 text-sm leading-[1.75] text-[#555]">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-5 inline-flex items-center gap-2 border border-[#d0d0d0] px-4 py-2.5 text-sm font-semibold text-[#111] transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
                >
                  <img
                    src="https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/github.svg"
                    alt=""
                    width="18"
                    height="18"
                    className="transition-[filter] duration-200 group-hover/link:invert"
                  />
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
