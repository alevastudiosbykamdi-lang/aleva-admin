import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface SummaryCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  href: string;
}

export const SummaryCard = ({
  title,
  value,
  description,
  icon,
  href,
}: SummaryCardProps) => {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-[#e8dfd5] bg-white p-5 transition hover:border-[#cbb6a3] hover:shadow-sm"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#887a6d]">
          {title}
        </span>

        <span className="text-[#9b654b] transition group-hover:scale-110">
          {icon}
        </span>
      </div>

      <p className="mt-5 font-serif text-4xl text-[#29251f]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[#a39487]">
        {description}
      </p>
    </Link>
  );
};

interface QuickLinkProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export const QuickLink = ({
  href,
  icon,
  title,
  description,
}: QuickLinkProps) => {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.09]"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9b654b]/20 text-[#d8ad91]">
        {icon}
      </span>

      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">
          {title}
        </span>

        <span className="mt-1 block text-xs text-white/50">
          {description}
        </span>
      </span>

      <ArrowRight
        size={15}
        className="ml-auto shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-white"
      />
    </Link>
  );
};

export const LoadingMessage = ({ message }: { message: string }) => {
  return (
    <p className="px-5 py-10 text-center text-sm text-[#887a6d]">
      {message}
    </p>
  );
};

export const ErrorMessage = ({ message }: { message: string }) => {
  return (
    <p className="px-5 py-10 text-center text-sm text-red-600">
      {message}
    </p>
  );
};

interface EmptyMessageProps {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  action: string;
}

export const EmptyMessage = ({
  icon,
  title,
  description,
  href,
  action,
}: EmptyMessageProps) => {
  return (
    <div className="flex flex-col items-center px-5 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3ebe2] text-[#9b654b]">
        {icon}
      </span>

      <h3 className="mt-4 font-serif text-xl text-[#29251f]">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#887a6d]">
        {description}
      </p>

      <Link
        href={href}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d8c5b3] px-5 py-2.5 text-xs font-semibold text-[#9b654b] transition hover:bg-[#f3ebe2]"
      >
        {action}
        <ArrowRight size={14} />
      </Link>
    </div>
  );
};