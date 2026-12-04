
"use client";

import Link from "next/link";
import Image from "next/image";
import { use } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/src/components/shared/Container";
import { useBlogPost } from "@/src/api/features/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

const formatDate = (date: string | null) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export default function BlogDetailsPage({ params }: Props) {
  const { slug } = use(params);
  const { data: post, isLoading, isError } = useBlogPost(slug);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] pt-32 pb-20">
        <Container>
          <div className="max-w-4xl mx-auto animate-pulse">
            <div className="h-4 bg-[#EAE5DE] w-24 mb-8" />
            <div className="h-12 bg-[#EAE5DE] w-3/4 mb-5" />
            <div className="h-4 bg-[#EAE5DE] w-1/3 mb-12" />
            <div className="aspect-[16/9] bg-[#EAE5DE] mb-12" />
            <div className="space-y-4">
              <div className="h-4 bg-[#EAE5DE] w-full" />
              <div className="h-4 bg-[#EAE5DE] w-full" />
              <div className="h-4 bg-[#EAE5DE] w-2/3" />
            </div>
          </div>
        </Container>
      </main>
    );
  }

  if (isError || !post || post.status !== "published") {
    return (
      <main className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <div className="text-center">
     

          <h1 className="font-serif text-3xl md:text-4xl mb-4">
            Article unavailable
          </h1>

          <p className="text-sm text-[#837B72] mb-8">
            We couldn't find the article you're looking for.
          </p>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] border-b border-[#A17C4D] pb-2"
          >
            <ArrowLeft size={14} />
            Back to blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#29241F]">
      <section className="pt-32 md:pt-40 pb-16">
        <Container>
          {/* Back link */}
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs text-[#837B72] hover:text-[#A17C4D] transition-colors mb-10"
          >
            <ArrowLeft size={15} />
            Back to blog
          </Link>

          {/* Article heading */}
          <header className="max-w-4xl mx-auto text-left mb-10 md:mb-14">
         
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.2] mb-5">
              {post.title}
            </h1>

            <p className="text-xs text-[#837B72]">
              {formatDate(post.publishedAt)}
            </p>
          </header>

          {/* Cover image */}
          {post.coverImageUrl && (
            <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#EAE5DE] mb-12 md:mb-16">
              <Image
                src={post.coverImageUrl}
                alt={post.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Article content */}
          <article className="max-w-3xl mx-auto">
            <p className="text-base md:text-lg leading-8 text-[#6F675F] mb-10">
              {post.excerpt}
            </p>

            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>

          {/* Bottom navigation */}
          <div className="max-w-3xl mx-auto border-t border-[#DEDAD3] mt-16 pt-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.15em] hover:text-[#A17C4D] transition-colors"
            >
              <ArrowLeft size={15} />
              Back to all articles
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
