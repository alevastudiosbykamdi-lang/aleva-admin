// import type { Metadata } from "next";
// import { Fraunces, Outfit, Geist } from "next/font/google";
// import "./globals.css";
// import Navbar from "../src/components/navigation/Navbar";
// import Footer from "../src/components/navigation/Footer";
// import { QueryProvider } from "@/src/providers/query-provider";
// import { cn } from "@/lib/utils";

// const fraunces = Fraunces({
//   variable: "--font-serif",
//   subsets: ["latin"],
// });

// const geist = Geist({subsets:['latin'],variable:'--font-sans'});

// export const metadata: Metadata = {
//   title: "My Website",
//   description: "My website",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className={cn("font-sans", geist.variable)}>
//       <body className={`${fraunces.variable} ${geist.variable} antialiased`}>
//         <QueryProvider>
//           <Navbar />
//           {children}
//           <Footer />
//         </QueryProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import { Inter, Poller_One, Prata } from "next/font/google";
import "../globals.css";
import Navbar from "../../src/components/navigation/Navbar";
import Footer from "../../src/components/navigation/Footer";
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
  <div
    className={cn(
      inter.variable,
      prata.variable,
      pollerOne.variable,
      "min-h-screen antialiased",
    )}
  >
    <QueryProvider>
      <Navbar />
    <div className="min-h-screen">  {children}</div>
      <Footer />
    </QueryProvider>
  </div>
);
}
