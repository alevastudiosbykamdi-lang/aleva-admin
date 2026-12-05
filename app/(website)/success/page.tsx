
"use client";

import Link from "next/link";
import { Check, ArrowRight, LayoutDashboard } from "lucide-react";

const colors = ["#D6A66B", "#E8C9A0", "#A8B9A0", "#D99B9B", "#8CA9B8"];

const confetti = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 10) * 0.25}s`,
  duration: `${3 + (i % 5) * 0.5}s`,
  color: colors[i % colors.length],
  width: `${6 + (i % 4) * 2}px`,
}));

export default function SuccessPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF8F5] px-5 py-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {confetti.map((piece, i) => (
          <span
            key={i}
            className="confetti-piece absolute top-[-20px] block rounded-sm"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              backgroundColor: piece.color,
              width: piece.width,
              height: "12px",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#E9EFE8]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#6D8B70] text-white shadow-lg shadow-[#6D8B70]/20">
            <Check size={34} strokeWidth={2.5} />
          </div>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#A4774F]">
          It's official!
        </p>

        <h1 className="font-serif text-4xl leading-tight text-[#302820] sm:text-5xl">
          Your booking was successful!
        </h1>

        <p className="mx-auto mt-6 max-w-md text-base leading-8 text-[#786F65]">
          Thank you for choosing us. Your booking has been completed
          successfully, and we can't wait to capture your special moments.
        </p>

        <div className="mx-auto mt-9 flex max-w-md items-start gap-4 rounded-2xl border border-[#E8DED2] bg-white/80 p-5 text-left">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EDE5] text-[#A4774F]">
            <LayoutDashboard size={21} />
          </div>

          <div>
            <h2 className="font-medium text-[#302820]">
              Keep an eye on your dashboard
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#786F65]">
              Your pictures will be available in your dashboard once they're
              ready. You can check back anytime to see your memories.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#302820] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#514437]"
        >
          Go to my dashboard
          <ArrowRight size={17} />
        </Link>

        <p className="mt-8 text-xs tracking-wide text-[#A39A90]">
          Thank you for letting us be part of your story.
        </p>
      </div>

      <style jsx>{`
        .confetti-piece {
          opacity: 0;
          animation-name: confetti-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes confetti-fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .confetti-piece {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
