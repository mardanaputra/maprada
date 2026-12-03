import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { invitationData } from '../data/invitationData';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export const Section5Gallery: React.FC = () => {
  const gallery = invitationData.gallery;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  // Lock page scrolling and listen for Escape key when full photo popup is open
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, gallery.length]);

  const activePhoto = gallery[currentIndex] || gallery[0];

  return (
    <section
      id="section-5"
      className="relative w-full box-border px-6 py-12 sm:py-16 bg-[#FAF8F5] text-center border-t border-[#85664B]/10"
    >
      <div className="w-full mx-auto flex flex-col items-center">
        {/* Title "Photo Gallery" */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-6 leading-tight">
          Photo Gallery
        </h3>

        {/* Clean Main Photo Card */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-md border border-[#85664B]/15 bg-[#F4EFEA] group">
          {/* Main Photo with Natural 3:2 Aspect Ratio */}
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
      </div>

      {/* True Viewport Popup Modal via Portal (non-scrollable) */}
      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Tampilan Foto Penuh"
            className="fixed inset-0 z-[9999] w-screen h-dvh overflow-hidden overscroll-none bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 touch-none"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup"
              className="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 shadow-lg transition-colors"
            >
              <X size={20} />
            </button>

            {/* Centered Pop-in Image Container */}
            <div
              className="pop-in relative max-w-lg w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.src || activePhoto.url}
                alt={activePhoto.title}
                className="max-w-full max-h-[82dvh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
              />

              {/* Popup Navigation Arrows */}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Foto Sebelumnya"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center border border-white/15 transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Foto Selanjutnya"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center border border-white/15 transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
