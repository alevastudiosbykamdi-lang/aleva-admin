
"use client";

import { useGallery } from "@/src/api/features/gallery";
import Container from "@/src/components/shared/Container";
import { useState } from "react";

const PortfolioPage = () => {
  const {
    data: gallery = [],
    isLoading: galleryLoading,
    isError: galleryError,
  } = useGallery();

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const publishedPhotos = gallery.filter((photo) => photo.isPublished);

  const categories = [
    "All",
    ...Array.from(
      new Set(publishedPhotos.map((photo) => photo.category)),
    ),
  ];

  const filtered =
    activeCategory === "All"
      ? publishedPhotos
      : publishedPhotos.filter(
          (photo) =>
            photo.category.toLowerCase() === activeCategory.toLowerCase(),
        );

  return (
    <Container className="bg-[#F7F0E8] py-30">
      {/* Page Header */}
      <div className="">
        <p className="mb-4 font-['Outfit'] text-[11px] font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
          Portfolio
        </p>

        <h1 className="text-4xl! lg:text-7xl! font-serif  italic font-normal leading-none text-[#2C2825] md:text-7xl lg:text-8xl">
          A glimpse into
          <br />
          the work
        </h1>
      </div>

      {/* Category Filters */}
      <div className="mx-auto my-12">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`border px-5 py-2 font-['Outfit'] text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-200 ${
                activeCategory === cat
                  ? "border-[#2C2825] bg-[#2C2825] text-[#F7F0E8]"
                  : "border-[#DDD4C5] bg-transparent text-[#9E9180] hover:border-[#2C2825] hover:text-[#2C2825]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="mx-auto">
        {galleryLoading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[3/4] animate-pulse bg-[#DDD4C5]"
              />
            ))}
          </div>
        ) : galleryError ? (
          <div className="py-24 text-center">
            <p className="text-xl italic text-[#9E9180]">
              Unable to load portfolio images
            </p>
          </div>
        ) : (
          <>
        <div className="grid grid-cols-2 auto-rows-[110px] gap-3 md:grid-cols-3 md:auto-rows-[150px] lg:grid-cols-4 lg:auto-rows-[170px]">
  {filtered.map((photo, index) => {
    const patterns = [
      "row-span-2",
      "row-span-3",
      "row-span-2",
      "row-span-3",
      "row-span-3",
      "row-span-2",
      "row-span-2",
      "row-span-3",
      "row-span-2",
      "row-span-3",
      "row-span-2",
      "row-span-2",
    ];

    return (
      <div
        key={photo.id}
        onClick={() =>
          setLightbox({
            src: photo.imageUrl,
            alt: photo.title,
          })
        }
        className={`group relative cursor-pointer overflow-hidden bg-[#DDD4C5] ${
          patterns[index % patterns.length]
        }`}
      >
        <img
          src={photo.imageUrl}
          alt={photo.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#2C2825]/50 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="font-['Outfit'] text-[10px] font-medium uppercase tracking-[0.15em] text-white/80">
            {photo.category}
          </p>
        </div>
      </div>
    );
  })}
</div>

            {filtered.length === 0 && (
              <div className="py-24 text-center">
                <p className="text-xl italic text-[#9E9180]">
                  More work coming soon
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/95 p-4 md:p-12"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 font-['Outfit'] text-[11px] uppercase tracking-[0.15em] text-white/60 transition-colors hover:text-white"
          >
            Close
          </button>

          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="anim-scale-in max-h-[88vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </Container>
  );
};

export default PortfolioPage;
