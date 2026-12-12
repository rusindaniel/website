import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { getArticle, getArticles } from "@/lib/blog";
import { Suspense } from "react";
import remarkGfm from "remark-gfm";

type Props = {
  params: Promise<{
    number: string;
  }>;
};

export async function generateStaticParams() {
  return getArticles().map((article) => ({
    number: String(article.number),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { number } = await params;
  const article = getArticle(Number(number));

  if (!article) {
    return {
      title: "Article not found | Rusin Danilo",
    };
  }

  return {
    title: `${article.name} | Rusin Danilo`,
    description: article.description,
    openGraph: {
      title: `${article.name} | Rusin Danilo`,
      description: article.description,
      images: [article.image],
    },
  };
}

export default function ArticlePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-[calc(100%-3rem)] max-w-205 py-24">
          <p className="text-sm text-[#777]">Loading article...</p>
        </main>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: Props) {
  const { number: numberParam } = await params;
  const number = Number(numberParam);

  if (!Number.isSafeInteger(number) || number < 1) {
    notFound();
  }

  const articles = getArticles();
  const article = articles.find((item) => item.number === number);

  if (!article) {
    notFound();
  }

  const index = articles.findIndex((item) => item.number === number);
  const newerArticle = articles[index - 1];
  const olderArticle = articles[index + 1];

  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-205 py-12 sm:py-16 lg:py-24">
      <div className="mb-10 animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#666] transition-colors hover:text-black"
        >
          <span>&lt;</span>
          Back to blog
        </Link>
      </div>

      <article>
        <header className="mb-10 animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#888]">
            Article {String(article.number).padStart(2, "0")}
            <span className="mx-3 text-[#ccc]">/</span>
            {article.date}
          </p>

          <h1 className="text-6xl font-bold leading-[1.05] tracking-[-0.055em] text-black">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
            >
              {article.name}
            </ReactMarkdown>
          </h1>

          <p className="mt-6 max-w-[65ch] text-lg leading-8 text-[#666]">
            {article.description}
          </p>
        </header>

        <figure className="mb-12 border border-black bg-white animate-[rise_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
          <img
            src={article.image}
            alt={article.name}
            className="block h-auto max-h-130 w-full object-cover"
          />
        </figure>

        <div className="markdown animate-[rise_0.8s_cubic-bezier(0.16,1,0.3,1)_both] text-[1.0625rem] leading-[1.85] text-[#333]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex]}
          >
            {article.content}
          </ReactMarkdown>
        </div>
      </article>

      <nav
        aria-label="Article navigation"
        className="mt-20 grid grid-cols-2 border-y border-[#d0d0d0]"
      >
        {newerArticle ? (
          <Link
            href={`/blog/${newerArticle.number}`}
            className="group flex items-center justify-center border-r border-[#d0d0d0] px-4 py-6 transition-colors hover:bg-white"
          >
            <div className="min-w-0 max-w-full text-left">
              <span className="block text-xs text-[#888]">
                &lt; Previous article
              </span>
              <span className="mt-2 block font-semibold text-black">
                {newerArticle.name}
              </span>
            </div>
          </Link>
        ) : (
          <div className="flex flex-col justify-center border-r border-[#d0d0d0] py-6 pr-4">
            <span className="text-xs text-[#aaa]">No previous article</span>
          </div>
        )}

        {olderArticle ? (
          <Link
            href={`/blog/${olderArticle.number}`}
            className="group flex items-center justify-center px-4 py-6 transition-colors hover:bg-white"
          >
            <div className="min-w-0 max-w-full text-right">
              <span className="block text-xs text-[#888]">
                Next article &gt;
              </span>
              <span className="mt-2 block font-semibold text-black">
                {olderArticle.name}
              </span>
            </div>
          </Link>
        ) : (
          <div className="flex flex-col justify-center py-6 pl-4 text-right">
            <span className="text-xs text-[#aaa]">No next article</span>
          </div>
        )}
      </nav>

      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-flex border border-black bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
        >
          &lt; All articles
        </Link>
      </div>
    </main>
  );
}
