
"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ImageIcon, Camera } from "lucide-react";

import { useStudioGalleries } from "@/src/api/features/studio-galleries";
import { formatDate } from "@/utils/dashboard";

export default function PhotoSelectionsPage() {
  const router = useRouter();

  const {
    data: galleries = [],
    isLoading,
    isError,
  } = useStudioGalleries();

  const availableGalleries = useMemo(
    () =>
      galleries.filter(
        (gallery) => gallery.status === "available",
      ),
    [galleries],
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b654b]">
          Your studio moments
        </p>

        <h1 className="mt-2 font-serif text-3xl text-[#29251f] sm:text-4xl">
          My Photo Selections
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-[#887a6d]">
          Your edited photos are ready. Choose the images you love most
          and send your selections to our studio.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e8dfd5] bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl text-[#29251f]">
              Available galleries
            </h2>
            <p className="mt-1 text-xs text-[#887a6d]">
              {availableGalleries.length} gallery
              {availableGalleries.length === 1 ? "" : "ies"} ready for selection
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7f1eb]">
            <Camera size={18} className="text-[#9b654b]" />
          </div>
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-xs text-[#887a6d]">
            Loading your galleries...
          </p>
        ) : isError ? (
          <p className="py-16 text-center text-xs text-[#ae5d50]">
            We couldn't load your galleries. Please try again.
          </p>
        ) : availableGalleries.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7f1eb]">
              <ImageIcon size={23} className="text-[#9b654b]" />
            </div>

            <h3 className="mt-4 font-serif text-lg text-[#29251f]">
              No photos ready just yet
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-[#887a6d]">
              Once our studio uploads your edited photos, your galleries
              will appear here for you to make your selections.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {availableGalleries.map((gallery) => (
              <article
                key={gallery.id}
                className="group overflow-hidden rounded-2xl border border-[#e8dfd5] bg-white transition duration-300 hover:border-[#cdb7a5] hover:shadow-[0_8px_28px_rgba(41,37,31,0.06)]"
              >
                {/* Gallery cover image placeholder */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f3eee8]">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-[#b39a85]">
                    <ImageIcon size={30} strokeWidth={1.3} />
                    <span className="mt-2 text-[9px] uppercase tracking-[0.2em]">
                      Gallery preview
                    </span>
                  </div>

                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-semibold text-[#9b654b]">
                    Ready to select
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
                    {gallery.service?.name || "Studio session"}
                  </p>

                  <h3 className="mt-2 truncate font-serif text-xl text-[#29251f]">
                    {gallery.title || "Your photo gallery"}
                  </h3>

                  <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-[#887a6d]">
                    <span>{formatDate(gallery.bookingDate)}</span>
                    <span>
                      {gallery.editedPhotoCount} edited photos
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/dashboard/selections/${gallery.id}`)
                    }
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#29251f] px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-[#493b30]"
                  >
                    Select photos
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
