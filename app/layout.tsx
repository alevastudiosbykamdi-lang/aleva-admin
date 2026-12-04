import type { Metadata } from "next";
import { Inter, Poller_One, Prata } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/src/providers/query-provider";
import { cn } from "@/lib/utils";

const prata = Prata({
  variable: "--font-prata",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const pollerOne = Poller_One({
  variable: "--font-poller-one",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aleva Studio",
  description: "Aleva Studio — Photography and beauty experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        inter.variable,
        prata.variable,
        pollerOne.variable,
        "antialiased",
      )}
    >
      <body className="min-h-screen font-sans antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}