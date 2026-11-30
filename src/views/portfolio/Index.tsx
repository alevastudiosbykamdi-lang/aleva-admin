"use client";

import Container from "@/src/components/shared/Container";
import { useState } from "react";

const allPhotos = [
  { id: 1, src: "https://images.unsplash.com/photo-1776266099566-676119a0f06e?w=800&h=1000&fit=crop&auto=format", cat: "couples", alt: "Couple embracing golden hour", span: "tall" },
  { id: 2, src: "https://images.unsplash.com/photo-1784796639738-c8c06b8a89c2?w=1000&h=700&fit=crop&auto=format", cat: "weddings", alt: "Dancing at sunset", span: "wide" },
  { id: 3, src: "https://images.unsplash.com/photo-1536766768598-e09213fdcf22?w=600&h=800&fit=crop&auto=format", cat: "portraits", alt: "Editorial portrait woman", span: "normal" },
  { id: 4, src: "https://images.unsplash.com/photo-1779893529816-e6f028209a3d?w=700&h=1000&fit=crop&auto=format", cat: "weddings", alt: "Wedding silhouette by water", span: "tall" },
  { id: 5, src: "https://images.unsplash.com/photo-1605818438038-63421e6c06ba?w=700&h=900&fit=crop&auto=format", cat: "maternity", alt: "Maternity outdoors", span: "normal" },
  { id: 6, src: "https://images.unsplash.com/photo-1674932668403-33398b81c92f?w=600&h=700&fit=crop&auto=format", cat: "portraits", alt: "Close up portrait", span: "normal" },
  { id: 7, src: "https://images.unsplash.com/photo-1770301312392-d03cc3dede90?w=900&h=600&fit=crop&auto=format", cat: "weddings", alt: "Bride and groom at sunset", span: "wide" },
  { id: 8, src: "https://images.unsplash.com/photo-1762912913371-ccc0a5fca0ae?w=600&h=800&fit=crop&auto=format", cat: "birthdays", alt: "Birthday girl with balloons", span: "normal" },
  { id: 9, src: "https://images.unsplash.com/photo-1782787540837-5a43b126073e?w=700&h=900&fit=crop&auto=format", cat: "couples", alt: "Couple at sunset", span: "tall" },
  { id: 10, src: "https://images.unsplash.com/photo-1563170446-9c3c0622d8a9?w=600&h=700&fit=crop&auto=format", cat: "portraits", alt: "Woman portrait", span: "normal" },
  { id: 11, src: "https://images.unsplash.com/photo-1739249411701-f76c8820b374?w=700&h=900&fit=crop&auto=format", cat: "maternity", alt: "Maternity in field", span: "tall" },
  { id: 12, src: "https://images.unsplash.com/photo-1768767297804-7433e9765001?w=600&h=700&fit=crop&auto=format", cat: "birthdays", alt: "Birthday celebration", span: "normal" },
];

const categories = ["All", "Portraits", "Weddings", "Couples", "Maternity", "Birthdays"];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const filtered =
    activeCategory === "All"
      ? allPhotos
      : allPhotos.filter((photo) => photo.cat === activeCategory.toLowerCase());

  return (
    <Container className="bg-[#F7F0E8] pt-30">
      {/* Page Header */}
      <div className="">
        <p className="mb-4 font-['Outfit'] text-[11px] font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
          Portfolio
        </p>

        <h1 className=" text-5xl font-light italic leading-none text-[#2C2825] md:text-7xl lg:text-8xl">
          A glimpse into
          <br />
          the work
        </h1>
      </div>

      {/* Category Filters */}
      <div className="mx-auto my-12 ">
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
      <div className="mx-auto ">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              onClick={() =>
                setLightbox({
                  src: photo.src.replace(/w=\d+/, "w=1200"),
                  alt: photo.alt,
                })
              }
              className={`group relative cursor-pointer overflow-hidden bg-[#DDD4C5] ${
                photo.span === "tall"
                  ? "row-span-2"
                  : photo.span === "wide"
                    ? "col-span-2"
                    : ""
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  photo.span === "wide" ? "aspect-[2/1]" : "aspect-[3/4]"
                }`}
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#2C2825]/50 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="font-['Outfit'] text-[10px] font-medium uppercase tracking-[0.15em] text-white/80">
                  {photo.cat}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className=" text-xl italic text-[#9E9180]">
              More work coming soon
            </p>
          </div>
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
            className="absolute top-6 right-6 font-['Outfit'] text-[11px] uppercase tracking-[0.15em] text-white/60 transition-colors hover:text-white"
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