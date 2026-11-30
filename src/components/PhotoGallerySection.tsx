import React, { useState } from 'react';
import { invitationData, GalleryItem } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

/**
 * PhotoGallerySection Component:
 * Clean, modern, aesthetic gallery carousel showcasing the authentic Balinese photoshoot of Baskara.
 * Features natural aspect ratio, elegant rounded borders, minimalist controls, and lightbox zoom.
 */
export const PhotoGallerySection: React.FC = () => {
  const gallery = invitationData.gallery;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const activePhoto = gallery[currentIndex] || gallery[0];

  return (
    <section className="relative px-5 pt-8 pb-14 sm:pb-16 bg-[#FAF8F5] text-center border-t border-[#85664B]/10">
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Title "Photo Gallery" */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-0.5 leading-tight">
          Photo Gallery
        </h3>

        {/* Botanical divider */}
        <OrnamentDivider className="mb-4 scale-90" />

        {/* Clean Main Photo Card */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-md border border-[#85664B]/15 bg-[#F4EFEA] group">
          {/* Main Photo with Natural 3:2 Aspect Ratio (Matches exact photo dimensions) */}
          <div
            className="relative w-full aspect-[3/2] cursor-pointer overflow-hidden flex items-center justify-center bg-[#ECE4D8]"
            onClick={() => setLightboxOpen(true)}
            title="Klik untuk memperbesar foto"
          >
            <img
              src={activePhoto.src || activePhoto.url}
              alt={activePhoto.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />

            {/* Clean Counter & Zoom Badge */}
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
              <span className="bg-black/45 backdrop-blur-md text-white font-serif-elegant text-[11px] px-2.5 py-0.5 rounded-full">
                {currentIndex + 1} / {gallery.length}
              </span>
              <div className="bg-black/45 backdrop-blur-md text-white p-1 rounded-full hover:bg-black/65 transition-colors">
                <Maximize2 size={13} />
              </div>
            </div>
          </div>

          {/* Minimalist Carousel Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            type="button"
            aria-label="Foto Sebelumnya"
            className="absolute top-1/2 left-2.5 -translate-y-1/2 bg-white/85 hover:bg-white text-[#85664B] p-2 rounded-full shadow-md transition-all active:scale-95"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            type="button"
            aria-label="Foto Selanjutnya"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 bg-white/85 hover:bg-white text-[#85664B] p-2 rounded-full shadow-md transition-all active:scale-95"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Clean Thumbnails Row with Generous Spacing */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full mt-5 sm:mt-6">
          {gallery.map((photo: GalleryItem, idx: number) => (
            <button
              key={photo.id}
              onClick={() => setCurrentIndex(idx)}
              type="button"
              aria-label={`Lihat foto ${idx + 1}`}
              className={`relative aspect-[3/2] rounded-xl overflow-hidden border-2 transition-all p-0 ${
                currentIndex === idx
                  ? 'border-[#85664B] ring-2 ring-[#85664B]/20 scale-[1.03] opacity-100 shadow-sm'
                  : 'border-transparent opacity-65 hover:opacity-90'
              }`}
            >
              <img
                src={photo.src || photo.url}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-md animate-fade-in"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            type="button"
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X size={22} />
          </button>

          <img
            src={activePhoto.src || activePhoto.url}
            alt={activePhoto.title}
            className="max-w-[94vw] max-h-[82vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <p
            className="text-white/90 font-serif-elegant italic text-xs sm:text-sm mt-3.5 text-center max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.title} &bull; {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
};
