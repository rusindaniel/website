import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rusin Danilo | Webpage",
  description: "Rusin Danilo (RDaniel)'s personal webpage.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    type: "website",
    title: "Rusin Danilo | Webpage",
    description: "Rusin Danilo (RDaniel)'s personal webpage.",
    images: ["/img.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <div className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
