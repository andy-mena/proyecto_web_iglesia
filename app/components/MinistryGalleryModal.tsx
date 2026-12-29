"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export interface GalleryModalLabels {
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

export interface GalleryImageItem {
  src: string;
  caption?: string;
}

interface MinistryGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: GalleryImageItem[];
  initialIndex?: number;
  title: string;
  altText: string;
  labels: GalleryModalLabels;
}

interface ModalContentProps {
  onClose: () => void;
  images: GalleryImageItem[];
  initialIndex: number;
  title: string;
  altText: string;
  labels: GalleryModalLabels;
}

function MinistryGalleryModalContent({
  onClose,
  images,
  initialIndex,
  title,
  altText,
  labels,
}: ModalContentProps) {
  const clampedInitial = Math.max(0, Math.min(initialIndex, images.length - 1));
  const [currentIndex, setCurrentIndex] = useState(clampedInitial);

  const goPrevious = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        goPrevious();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, goPrevious, goNext]);

  const safeIndex = Math.min(currentIndex, images.length - 1);
  const currentImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/85 p-3 backdrop-blur-sm sm:p-6"
    >
      {/* Botón de cierre */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label={labels.closeLabel}
        className="absolute top-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-deep/85 text-white shadow-lg transition-colors hover:bg-crimson-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm sm:top-5 sm:right-5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          className="h-5 w-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Contenedor principal centrado */}
      <div className="relative flex w-full max-w-5xl flex-col items-center justify-center">
        <div className="relative flex w-full items-center justify-center">
          {/* Botón anterior */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrevious();
            }}
            disabled={!hasMultiple}
            aria-label={labels.previousLabel}
            className="absolute left-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-deep/85 text-white shadow-lg transition-colors hover:bg-crimson-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm disabled:cursor-not-allowed disabled:opacity-35 sm:left-3 sm:h-12 sm:w-12"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              className="h-5 w-5 sm:h-6 sm:w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Imagen actual */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-12 h-[60vh] w-full max-w-4xl sm:mx-16 sm:h-[75vh]"
          >
            <Image
              src={currentImage.src}
              alt={`${currentImage.caption ? `${currentImage.caption} — ` : ""}${altText} (${safeIndex + 1} / ${images.length})`}
              fill
              sizes="(max-width: 768px) 92vw, 80vw"
              className="object-contain"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Botón siguiente */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            disabled={!hasMultiple}
            aria-label={labels.nextLabel}
            className="absolute right-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-deep/85 text-white shadow-lg transition-colors hover:bg-crimson-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm disabled:cursor-not-allowed disabled:opacity-35 sm:right-3 sm:h-12 sm:w-12"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              className="h-5 w-5 sm:h-6 sm:w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Pie discreto con subtítulo opcional, título y contador */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 flex max-w-2xl flex-col items-center gap-1.5 rounded-lg border border-white/15 bg-navy-deep/85 px-4 py-2.5 text-center text-white shadow-md sm:px-6"
        >
          {currentImage.caption && (
            <p className="font-sans text-sm font-medium leading-snug text-white sm:text-base">
              {currentImage.caption}
            </p>
          )}
          <div className="flex max-w-full items-center justify-center gap-3">
            <p className="truncate font-heading text-xs font-semibold text-gold-warm sm:text-sm">
              {title}
            </p>
            <span className="shrink-0 font-sans text-xs font-medium tracking-wider text-gray-200">
              {safeIndex + 1} / {images.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable fullscreen lightbox modal for ministry photo galleries.
 * Supports keyboard navigation (Escape, ArrowLeft, ArrowRight),
 * backdrop click to close, and mobile-friendly touch controls.
 */
export default function MinistryGalleryModal({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  title,
  altText,
  labels,
}: MinistryGalleryModalProps) {
  if (!isOpen || images.length === 0) return null;

  return (
    <MinistryGalleryModalContent
      key={`${title}-${initialIndex}-${images.length}`}
      onClose={onClose}
      images={images}
      initialIndex={initialIndex}
      title={title}
      altText={altText}
      labels={labels}
    />
  );
}
