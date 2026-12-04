"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { submitContactMessage } from "@/src/api/features/contact";

const serif = "font-[var(--font-fraunces)]";

const details: { icon: LucideIcon; text: string; href?: string }[] = [
  { icon: MapPin, text: "Rivers State, Port Harcourt" },
  {
    icon: Mail,
    text: "hello@alevaphoto.com",
    href: "mailto:hello@alevaphoto.com",
  },
  { icon: Phone, text: "+234 905 075 8912", href: "tel:+2349050758912" },
  { icon: Clock, text: "Open Monday–Saturday" },
];

// Replace these URLs with the real profile links.
const socials = [
  {
    platform: "Instagram",
    handle: "@alevaphoto",
    href: "https://www.instagram.com/alevaphoto",
  },
  {
    platform: "Facebook",
    handle: "Aleva Photography",
    href: "https://www.facebook.com/alevaphoto",
  },
  {
    platform: "TikTok",
    handle: "@alevaphoto",
    href: "https://www.tiktok.com/@alevaphoto",
  },
  {
    platform: "Pinterest",
    handle: "Aleva Photography",
    href: "https://www.pinterest.com/alevaphoto",
  },
];

const services = [
  "Portraits",
  "Weddings",
  "Couples",
  "Birthdays",
  "Maternity",
  "Events",
];

const labelClass =
  "mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9BBA5]";

const fieldClass =
  "w-full rounded-[3px] bg-[#F7F0E8] px-4 py-3 text-sm text-[#2C2825] outline-none transition-shadow placeholder:text-[#8A7F72] focus:ring-2 focus:ring-[#D9B48F] focus:ring-offset-2 focus:ring-offset-[#2C2825]";

const outlineButton =
  "border px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9B48F]";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");
    setSuccess(false);

    // The API takes name, email and message, so service and date travel
    // at the top of the message. If the backend gains separate fields,
    // send them directly instead.
    const extras = [
      form.service && `Service of interest: ${form.service}`,
      form.date && `Approximate date: ${form.date}`,
    ]
      .filter(Boolean)
      .join("\n");

    const message = extras ? `${extras}\n\n${form.message}` : form.message;

    try {
      await submitContactMessage({
        name: form.name,
        email: form.email,
        message,
      });

      setSuccess(true);
      setForm({ name: "", email: "", service: "", date: "", message: "" });
    } catch (err: unknown) {
      const apiError = err as {
        message?: string;
        response?: { data?: { message?: string } };
      };

      setError(
        apiError.response?.data?.message ||
          apiError.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#F7F0E8] text-[#2C2825]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1F1B18]">
        <img
          src="/contact-hero.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#1F1B18]/70" />

        <div className="anim-fade-up relative z-10 mx-auto grid max-w-6xl gap-8 px-5 pb-40 pt-36 sm:px-8 md:grid-cols-2 md:items-end md:gap-16 md:pb-48 md:pt-44">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-white/65">
              Contact
            </p>
            <h1
              className={`${serif} text-5xl font-light  leading-none text-white sm:text-6xl lg:text-7xl`}
            >
              Let’s talk
            </h1>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/80 md:justify-self-end">
            Whether you’re ready to book or just curious about what a session
            might look like, I’d love to hear from you. No question is too
            small.
          </p>
        </div>
      </section>

      {/* Details + form */}
      <section className="relative z-10 mx-auto -mt-28 max-w-6xl px-5 sm:px-8 md:-mt-32">
        <div className="grid gap-10 rounded-lg bg-[#E7DDCF] p-6 shadow-[0_24px_60px_-32px_rgba(44,40,37,0.45)] sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
          {/* Left: details and socials */}
          <div className="flex flex-col  gap-14">
            <ul className="space-y-6">
              {details.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-4">
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden
                    className="shrink-0"
                  />
                  {href ? (
                    <a
                      href={href}
                      className={`${serif} text-base  underline-offset-4 hover:underline`}
                    >
                      {text}
                    </a>
                  ) : (
                    <span className={`${serif} text-base `}>{text}</span>
                  )}
                </li>
              ))}
            </ul>

            <div>
              <h2 className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B5F4D]">
                Follow the work
              </h2>

              <ul className="space-y-5">
                {socials.map((s) => (
                  <li key={s.platform}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 border-b border-[#2C2825]/15 pb-3 transition-colors hover:border-[#2C2825]/50"
                    >
                      <span className={`${serif} text-base `}>
                        {s.handle}
                      </span>
                      <span className="text-xs text-[#6B5F4D]">
                        {s.platform}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-lg bg-[#2C2825] p-6 text-[#F7F0E8] sm:p-9">
            <h2 className={`${serif} mb-8 text-3xl font-light `}>
              Send Us A Message
            </h2>

            {success && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 border border-[#8FA583]/50 bg-[#8FA583]/10 p-4"
              >
                <CheckCircle2
                  size={18}
                  aria-hidden
                  className="mt-0.5 shrink-0 text-[#B5CBA8]"
                />
                <div>
                  <p className="text-sm font-medium text-[#D6E5CC]">
                    Message sent
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#B5CBA8]">
                    Thank you for reaching out. I’ll reply as soon as I can.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="service" className={labelClass}>
                  Service of interest
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    aria-hidden
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6B5F4D]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="date" className={labelClass}>
                  Approximate date
                </label>
                <input
                  id="date"
                  name="date"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. March 2027"
                  value={form.date}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  minLength={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${fieldClass} resize-none leading-7`}
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${outlineButton} border-[#F7F0E8]/80 text-[#F7F0E8] hover:bg-[#F7F0E8] hover:text-[#2C2825] disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </button>

                <p className="mt-4 text-xs text-[#C9BBA5]">
                  Name, email and message are required.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Ready to book */}
      <section className="mx-auto mt-10 max-w-6xl px-5 pb-20 sm:px-8 md:mt-14 md:pb-28">
        <div className="relative overflow-hidden rounded-lg bg-[#1F1B18]">
          <img
            src="/contact-hero.jpg"
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center md:py-20">
            <h2
              className={`${serif} text-4xl font-light  text-white md:text-5xl`}
            >
              Ready to book?
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
              Skip the chat and go straight to securing your date. We are
              always ready to take a perfect shot.
            </p>
            <Link
              href="/booking"
              className={`${outlineButton} mt-8 border-white/80 text-white hover:bg-white hover:text-[#2C2825]`}
            >
              Book a session
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}