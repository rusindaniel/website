import Link from "next/link";
import { getArticles } from "@/lib/blog";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const ARTICLES_PER_PAGE = 6;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

async function BlogContent({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const articles = getArticles();

  const totalPages = Math.max(
    1,
    Math.ceil(articles.length / ARTICLES_PER_PAGE),
  );

  const requestedPage = Number(pageParam) || 1;
  const page = Math.min(Math.max(1, requestedPage), totalPages);

  const visibleArticles = articles.slice(
    (page - 1) * ARTICLES_PER_PAGE,
    page * ARTICLES_PER_PAGE,
  );

  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-280 py-16 sm:py-20 lg:py-28">
      <header className="mb-14 animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777]">
          Archive / Writing
        </p>

        <h1 className="text-[clamp(3rem,8vw,5rem)] font-bold leading-none tracking-[-0.06em] text-black">
          Blog
        </h1>

        <p className="mt-6 max-w-[55ch] text-base leading-7 text-[#555]">
          Articles that I write time to time.
        </p>

        <div className="mt-8 flex items-center gap-4 text-xs text-[#777]">
          <span>{articles.length} articles</span>
          <span className="h-1 w-1 bg-[#999]" />
          <span>
            Page {page} of {totalPages}
          </span>
        </div>
      </header>

      {visibleArticles.length > 0 ? (
        <section
          aria-label="Articles"
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleArticles.map((article, index) => (
            <Link
              key={article.number}
              href={`/blog/${article.number}`}
              className="group flex flex-col border border-[#d0d0d0] bg-white transition-colors duration-200 hover:border-black animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{
                animationDelay: `${index * 70}ms`,
              }}
            >
              <div className="aspect-16/10 overflow-hidden border-b border-[#d0d0d0] bg-[#eaeaea]">
                <img
                  src={article.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="mb-4 text-xs font-medium text-[#888]">
                  {article.date}
                </span>

                <h2 className="text-xl font-semibold leading-snug tracking-tight text-black">
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {article.name}
                  </ReactMarkdown>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-6 text-[#666]">
                  {article.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#e5e5e5] pt-4 text-xs font-semibold text-black">
                  <span>Read article</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &gt;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="border border-[#d0d0d0] bg-white px-6 py-16 text-center">
          <p className="text-sm text-[#666]">
            No articles yet. Check back soon :P
          </p>
        </div>
      )}

      <nav
        aria-label="Article pagination"
        className="mt-14 flex items-center justify-between border-t border-[#d0d0d0] pt-6"
      >
        {page > 1 ? (
          <Link
            href={`/blog?page=${page - 1}`}
            className="border border-[#ccc] bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            &lt; Previous
          </Link>
        ) : (
          <span className="border border-[#e5e5e5] px-5 py-3 text-sm text-[#aaa]">
            &lt; Previous
          </span>
        )}

        <span className="text-xs tabular-nums text-[#777]">
          {String(page).padStart(2, "0")} /{" "}
          {String(totalPages).padStart(2, "0")}
        </span>

        {page < totalPages ? (
          <Link
            href={`/blog?page=${page + 1}`}
            className="border border-[#ccc] bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            Next &gt;
          </Link>
        ) : (
          <span className="border border-[#e5e5e5] px-5 py-3 text-sm text-[#aaa]">
            Next &gt;
          </span>
        )}
      </nav>
    </main>
  );
}

export default function BlogPage({ searchParams }: Props) {
  return (
    <Suspense fallback={null}>
      <BlogContent searchParams={searchParams} />
    </Suspense>
  );
}
