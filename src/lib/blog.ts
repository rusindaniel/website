import fs from "node:fs";
import path from "node:path";

const BLOG_DIRECTORY = path.join(process.cwd(), "public", "blog");

export type BlogArticle = {
  number: number;
  name: string;
  description: string;
  date: string;
  image: string;
  content: string;
};

function parseInfo(text: string) {
  const result: Record<string, string> = {};

  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^(\w+):\s*"(.*)"\s*$/);

    if (match) {
      result[match[1]] = match[2];
    }
  }

  return result;
}

export function getArticles(): BlogArticle[] {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return [];
  }

  const directories = fs.readdirSync(BLOG_DIRECTORY, {
    withFileTypes: true,
  });

  const articles = directories
    .filter((entry) => entry.isDirectory() && /^\d+$/.test(entry.name))
    .map((entry) => {
      const number = Number(entry.name);
      const directory = path.join(BLOG_DIRECTORY, entry.name);

      const infoPath = path.join(directory, "inf.txt");
      const markdownPath = path.join(directory, "file.md");

      if (!fs.existsSync(infoPath) || !fs.existsSync(markdownPath)) {
        return null;
      }

      const info = parseInfo(fs.readFileSync(infoPath, "utf8"));

      return {
        number,
        name: info.name ?? "Untitled",
        description: info.description ?? "",
        date: info.date ?? "",
        image: `/blog/${number}/img.png`,
        content: fs.readFileSync(markdownPath, "utf8"),
      };
    })
    .filter((article): article is BlogArticle => article !== null);

  return articles.sort((a, b) => b.number - a.number);
}

export function getArticle(number: number): BlogArticle | undefined {
  return getArticles().find((article) => article.number === number);
}
