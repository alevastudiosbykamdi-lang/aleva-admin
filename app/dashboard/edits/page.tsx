
"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Camera,
  Images,
  ImagePlus,
} from "lucide-react";

import { useStudioGalleries } from "@/src/api/features/studio-galleries";
import { formatDate } from "@/utils/dashboard";

export default function EditedGalleriesPage() {
  const router = useRouter();

  const {
    data: galleries = [],
    isLoading,
    isError,
  } = useStudioGalleries();

  const editedGalleries = useMemo(
    () => galleries.filter((gallery) => gallery.editedPhotoCount > 0),
    [galleries],
  );

  return (
    <div className="mx-auto max-w-7xl space-y-10 pb-12">
      <section className="rounded-3xl border border-[#e9e3dc] bg-white px-6 py-9 sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
              <Camera size={15} />
              Your studio archive
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-tight text-[#29251f] sm:text-5xl">
              Your photographs,
              <br />
              <span className="italic text-[#9b654b]">beautifully finished.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#887a6d]">
              All your edited studio photographs, gathered in one place.
              Open a collection to view and download your images.
            </p>
          </div>

          <div className="flex items-center gap-4 border-t border-[#eee8e0] pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4eee8] text-[#9b654b]">
              <Images size={22} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#29251f]">
                {editedGalleries.length}
              </p>
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#887a6d]">
                Available collections
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
              Your photographs
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#29251f]">
              Edited collections
            </h2>
          </div>

          {!isLoading && !isError && (
            <p className="text-xs text-[#887a6d]">
              {editedGalleries.length}{" "}
              {editedGalleries.length === 1 ? "collection" : "collections"}
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="rounded-2xl border border-[#e9e3dc] bg-white py-24 text-center">
            <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#e9e3dc] border-t-[#9b654b]" />
            <p className="mt-4 text-sm text-[#887a6d]">
              Preparing your collections...
            </p>
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-[#ead8d3] bg-white px-6 py-20 text-center">
            <p className="text-sm text-[#ae5d50]">
              We couldn't load your galleries. Please try again.
            </p>
          </div>
        ) : editedGalleries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9cec3] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f4eee8] text-[#9b654b]">
              <ImagePlus size={26} />
            </div>

            <h3 className="mt-6 font-serif text-2xl text-[#29251f]">
              Your gallery is taking shape.
            </h3>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#887a6d]">
              Your edited photographs will appear here once the studio has
              finished preparing them.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {editedGalleries.map((gallery, index) => (
              <button
                key={gallery.id}
                type="button"
                onClick={() => router.push(`/dashboard/edits/${gallery.id}`)}
                className="group flex w-full flex-col rounded-2xl border border-[#e9e3dc] bg-white p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-[#cdb7a5] hover:shadow-[0_12px_30px_rgba(41,37,31,0.07)]"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b654b]">
                    COLLECTION {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f2ee] text-[#9b654b] transition group-hover:bg-[#9b654b] group-hover:text-white">
                    <ArrowRight size={16} />
                  </span>
                </div>

                <div className="mt-8 flex min-h-32 w-full items-center justify-between rounded-xl bg-[#f5f1ec] px-5 py-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#a28e7e]">
                      Finished photographs
                    </p>
                    <p className="mt-2 font-serif text-4xl text-[#29251f]">
                      {String(gallery.editedPhotoCount).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e6ddd4] bg-white text-[#9b654b]">
                    <Images size={24} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="mt-5 w-full">
                  <h3 className="font-serif text-2xl text-[#29251f] transition group-hover:text-[#9b654b]">
                    {gallery.title || "Your studio moments"}
                  </h3>

                  <p className="mt-2 text-xs text-[#887a6d]">
                    {gallery.service?.name || "Studio session"}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eee8e0] pt-4">
                    <span className="text-[11px] text-[#887a6d]">
                      {formatDate(gallery.bookingDate)}
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9b654b]">
                      View gallery
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
