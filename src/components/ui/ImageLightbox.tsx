import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, FileText, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ResponsiveMediaPlaceholder } from '@/components/ui/ResponsiveMediaPlaceholder';

export interface LightboxSlide {
  id: string;
  title: string;
  category: string;
  metaLabel?: string;
  caption?: string;
  transcript?: string;
  src?: string;
  alt: string;
  orientation: 'portrait' | 'landscape' | 'square';
  recommendedDimensions?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < slides.length;
  const current = isOpen && activeIndex !== null ? slides[activeIndex] : null;
  const [zoomed, setZoomed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setShowTranscript(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  const aspectRatio =
    current?.orientation === 'portrait'
      ? '4:5'
      : current?.orientation === 'square'
        ? '1:1'
        : '4:3';

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#38282B]/94 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FBF6EF] text-[#38282B] border border-[#C7A66A]/45 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E5D9C8] px-4 sm:px-6 py-3.5">
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  {current.category}
                  {current.metaLabel ? ` · ${current.metaLabel}` : ''}
                </span>
                <h3 className="mt-0.5 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B] break-words">
                  {current.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Reset image zoom' : 'Zoom image'}
                  className="flex h-11 w-11 items-center justify-center border border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="flex h-11 w-11 items-center justify-center border border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Stage */}
            <div className="relative bg-[#38282B] p-3 sm:p-5 overflow-auto max-h-[72vh]">
              <div
                className={`mx-auto transition-transform duration-300 ${
                  current.orientation === 'portrait' ? 'max-w-md' : 'max-w-3xl'
                } ${zoomed ? 'scale-125 origin-center cursor-zoom-out' : ''}`}
                onClick={() => zoomed && setZoomed(false)}
              >
                <ResponsiveMediaPlaceholder
                  src={current.src}
                  alt={current.alt}
                  title={current.title}
                  subtitle={current.caption}
                  recommendedDimensions={current.recommendedDimensions}
                  aspectRatio={aspectRatio}
                  fit="contain"
                  variant="dark"
                />
              </div>

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous item"
                    onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
                    className="fixed sm:absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-[#38282B]/85 border border-[#C7A66A]/50 text-[#FBF6EF] hover:bg-[#702C3B] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next item"
                    onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                    className="fixed sm:absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-[#38282B]/85 border border-[#C7A66A]/50 text-[#FBF6EF] hover:bg-[#702C3B] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Optional Transcript */}
            <div className="px-4 sm:px-6 py-4 space-y-3 text-sm text-[#594549]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm">{current.caption}</p>
                <span className="font-mono text-xs text-[#702C3B]">
                  {activeIndex + 1} / {slides.length}
                </span>
              </div>

              {current.transcript && (
                <div className="pt-2 border-t border-[#E5D9C8]">
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    aria-expanded={showTranscript}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#C7A66A]" />
                    <span>{showTranscript ? 'Hide Transcript' : 'Accessible Text Transcript'}</span>
                  </button>
                  {showTranscript && (
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed bg-[#F3ECE1]/60 p-3 border border-[#E5D9C8]">
                      {current.transcript}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
