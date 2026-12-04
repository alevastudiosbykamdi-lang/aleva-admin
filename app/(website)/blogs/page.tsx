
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
export default function BlogsPage() {
  const { data: posts, isLoading, isError } = useBlogPosts();

  const publishedPosts =
    posts?.filter((post) => post.status === "published") ?? [];

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#29241F]">
      {/* Hero */}
      <section className="relative pt-30 flex items-center  text-center overflow-hidden">
    

        <div className="relative z-10 w-full px-6  items-end flex justify-between text-left text-black">
       
          <h1 className="font-serif text-5xl md:text-7xl leading-tight ">
            Our Blog
          </h1>

          <p className="text-sm md:text-base leading-7 text-black/85 max-w-xl">
            Discover stories, inspiration and insights from the world of
            photography, beauty and everything in between.
          </p>
        </div>
      </section>

      {/* Blog posts */}
      <section className="py-16 md:py-8">
        <Container>
        

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[4/3] bg-[#EAE5DE]" />
                  <div className="pt-5 space-y-3">
                    <div className="h-3 bg-[#EAE5DE] w-1/3" />
                    <div className="h-6 bg-[#EAE5DE] w-4/5" />
                    <div className="h-4 bg-[#EAE5DE] w-full" />
                    <div className="h-4 bg-[#EAE5DE] w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="py-20 text-center">
              <p className="text-sm text-[#837B72]">
                We couldn't load the articles. Please try again.
              </p>
            </div>
          ) : publishedPosts.length === 0 ? (
            <div className="py-20 text-center">
              <h3 className="font-serif text-2xl mb-3">
                No articles yet
              </h3>
              <p className="text-sm text-[#837B72]">
                Check back soon for new stories from Aleva Studio.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 mt-16 lg:grid-cols-3 gap-x-7 gap-y-2">
              {publishedPosts.map((post) => (
                <article key={post.id} className="group">
                  <Link href={`/blogs/${post.slug}`}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DE]">
                      {post.coverImageUrl && (
                        <Image
                          src={post.coverImageUrl}
                          alt={post.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>

                    <div className="pt-5">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#2C2825] mb-1">
                        {formatDate(post.publishedAt)}
                      </p>

                      <h3 className="font-serif text-xl md:text-2xl leading-snug  group-hover:text-[#2C2825] transition-colors">
                        {post.title}
                      </h3>

                      <div
  className="text-sm leading-7 text-[#837B72] line-clamp-3"
  dangerouslySetInnerHTML={{
    __html: post.content.slice(0, 120) + "...",
  }}
/>


                      <span className="inline-flex items-center gap-2  text-[10px] uppercase tracking-[0.16em] font-medium">
                        Read more
                        <ArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
