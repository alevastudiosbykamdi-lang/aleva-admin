"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/src/components/shared/Container";
import { useBlogPosts } from "@/src/api/features/blog";

const formatDate = (date: string | null) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// Strip HTML so excerpts never contain broken tags
const toPlainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const getExcerpt = (html: string, max = 160) => {
  const text = toPlainText(html);
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
};

const getReadTime = (html: string) => {
  const words = toPlainText(html).split(" ").filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

const Cover = ({
  src,
  alt,
  sizes,
}: {
  src: string | null;
  alt: string;
  sizes: string;
}) =>
  src ? (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-serif text-xl font-light uppercase tracking-[0.3em] text-[#7B6B52]/50">
        Aleva
      </span>
    </div>
  );

const ReadMore = () => (
  <span className="inline-flex items-center gap-2 border-b border-transparent pb-1 font-sans text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#2C2825] transition-colors duration-300 group-hover:border-[#2C2825]">
    Read more
    <ArrowRight
      size={14}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </span>
);

const Meta = ({
  date,
  content,
}: {
  date: string | null;
  content: string;
}) => (
  <p className="flex items-center gap-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
    {date && <span>{formatDate(date)}</span>}
    {date && <span className="h-[3px] w-[3px] rounded-full bg-[#B89562]" />}
    <span>{getReadTime(content)}</span>
  </p>
);

export default function BlogsPage() {
  const { data: posts, isLoading, isError, refetch } = useBlogPosts();

  const publishedPosts = (
    posts?.filter((post) => post.status === "published") ?? []
  ).sort(
    (a, b) =>
      new Date(b.publishedAt ?? 0).getTime() -
      new Date(a.publishedAt ?? 0).getTime()
  );

  const [featured, ...rest] = publishedPosts;

  return (
    <main className="min-h-screen bg-[#F7F0E8] text-[#2C2825]">
      {/* Hero */}
      <section className="border-b border-[#DDD4C5] pb-14 pt-32 md:pb-20 md:pt-44">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
                The Journal
              </p>
              <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-light italic leading-[1.02] text-[#2C2825]">
                Our Blog
              </h1>
            </div>

            <p className="max-w-md font-sans text-sm leading-7 text-[#6B6257] md:text-right md:text-[0.95rem]">
              Stories, inspiration and insights from the world of photography,
              beauty and everything in between.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container>
          {isLoading ? (
            <div>
              {/* Featured skeleton */}
              <div className="mb-16 grid animate-pulse gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="aspect-[4/3] bg-[#E4D9C9] lg:col-span-7" />
                <div className="space-y-4 self-center lg:col-span-5">
                  <div className="h-3 w-1/3 bg-[#E4D9C9]" />
                  <div className="h-9 w-4/5 bg-[#E4D9C9]" />
                  <div className="h-4 w-full bg-[#E4D9C9]" />
                  <div className="h-4 w-2/3 bg-[#E4D9C9]" />
                </div>
              </div>

              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[4/3] bg-[#E4D9C9]" />
                    <div className="space-y-3 pt-6">
                      <div className="h-3 w-1/3 bg-[#E4D9C9]" />
                      <div className="h-6 w-4/5 bg-[#E4D9C9]" />
                      <div className="h-4 w-full bg-[#E4D9C9]" />
                      <div className="h-4 w-2/3 bg-[#E4D9C9]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : isError ? (
            <div className="mx-auto max-w-md py-24 text-center">
              <h3 className="mb-3 font-serif text-3xl font-light italic">
                Something went wrong
              </h3>
              <p className="mb-8 font-sans text-sm leading-7 text-[#6B6257]">
                We couldn&apos;t load the articles right now. Please try again.
              </p>
              <button
                onClick={() => refetch()}
                className="border border-[#2C2825] px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-all duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
              >
                Try again
              </button>
            </div>
          ) : !featured ? (
            <div className="mx-auto max-w-md py-24 text-center">
              <h3 className="mb-3 font-serif text-3xl font-light italic">
                No articles yet
              </h3>
              <p className="font-sans text-sm leading-7 text-[#6B6257]">
                Check back soon for new stories from Aleva Studio.
              </p>
            </div>
          ) : (
            <>
              {/* Featured post */}
              <article className="group">
                <Link
                  href={`/blogs/${featured.slug}`}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#DDD4C5] lg:col-span-7 lg:aspect-[16/11]">
                    <Cover
                      src={featured.coverImageUrl}
                      alt={featured.title}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>

                  <div className="lg:col-span-5">
                    <p className="mb-5 flex items-center gap-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#B89562]">
                      <span className="h-px w-8 bg-[#B89562]" />
                      Latest story
                    </p>

                    <div className="mb-4">
                      <Meta
                        date={featured.publishedAt}
                        content={featured.content}
                      />
                    </div>

                    <h2 className="mb-5 font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.15] text-[#2C2825]">
                      {featured.title}
                    </h2>

                    <p className="mb-8 line-clamp-4 font-sans text-sm leading-7 text-[#6B6257] md:text-[0.95rem]">
                      {getExcerpt(featured.content, 240)}
                    </p>

                    <ReadMore />
                  </div>
                </Link>
              </article>

              {/* More stories */}
              {rest.length > 0 && (
                <>
                  <div className="mb-10 mt-20 flex items-center gap-6 md:mt-28">
                    <h3 className="whitespace-nowrap font-serif text-2xl font-light italic md:text-3xl">
                      More stories
                    </h3>
                    <span className="h-px flex-1 bg-[#DDD4C5]" />
                  </div>

                  <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <article key={post.id} className="group">
                        <Link href={`/blogs/${post.slug}`} className="block">
                          <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-[#DDD4C5]">
                            <Cover
                              src={post.coverImageUrl}
                              alt={post.title}
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>

                          <div className="mb-3">
                            <Meta date={post.publishedAt} content={post.content} />
                          </div>

                          <h3 className="mb-3 line-clamp-2 font-serif text-[1.5rem] font-light leading-snug text-[#2C2825]">
                            {post.title}
                          </h3>

                          <p className="mb-6 line-clamp-3 font-sans text-sm leading-7 text-[#6B6257]">
                            {getExcerpt(post.content)}
                          </p>

                          <ReadMore />
                        </Link>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </Container>
      </section>
    </main>
  );
}