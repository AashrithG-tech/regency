import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Quote, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { UnifiedTestimonial } from '@/data/testimonials';

interface TestimonialImageLightboxProps {
  item: UnifiedTestimonial | null;
  onClose: () => void;
}

/**
 * Accessible enlarged viewing modal for both image-based testimonials (with zoom &
 * object-contain preservation) and expanded written testimonials.
 */
export function TestimonialImageLightbox({ item, onClose }: TestimonialImageLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!item) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setZoomed(false);
    setShowTranscript(false);
    setImgFailed(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [item, onClose]);

  const isWritten = item?.mediaType === 'written';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#180E11]/94 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.name} — ${item.role} Testimonial`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl rounded-2xl border border-[#C7A66A]/35 bg-[#FBF6EF] text-[#38282B] shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5D9C8] px-5 sm:px-7 py-4">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  {item.role}
                  {item.designationOrCourse ? ` · ${item.designationOrCourse}` : ''}
                </span>
                <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#702C3B]">
                  {item.name}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!isWritten && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Reset zoom' : 'Zoom testimonial image'}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            {isWritten ? (
              <div className="p-6 sm:p-10 space-y-5">
                <Quote className="h-9 w-9 text-[#C7A66A]" aria-hidden="true" />
                <p className="font-editorial text-2xl sm:text-3xl leading-relaxed text-[#38282B]">
                  “{item.quote}”
                </p>
                {item.historicalContext && (
                  <p className="pt-4 border-t border-[#E5D9C8] text-xs font-medium uppercase tracking-[0.16em] text-[#7F602A]">
                    {item.historicalContext}
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-[#29171D] p-4 sm:p-6 overflow-auto max-h-[70vh]">
                {!imgFailed && !item.isPlaceholder && item.imageSrc ? (
                  <div
                    className={`mx-auto transition-transform duration-300 ${
                      zoomed ? 'scale-125 origin-center cursor-zoom-out' : ''
                    }`}
                    onClick={() => zoomed && setZoomed(false)}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      onError={() => setImgFailed(true)}
                      className="mx-auto max-h-[62vh] w-auto object-contain rounded-lg bg-[#FBF6EF] p-2"
                    />
                  </div>
                ) : (
                  <div className="mx-auto max-w-md rounded-xl border border-[#C7A66A]/35 bg-[#38282B] p-8 text-center text-[#FBF6EF]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                      Image-Based Testimonial Slot
                    </p>
                    <p className="mt-3 font-editorial text-2xl font-semibold">{item.name}</p>
                    <p className="mt-2 text-sm text-[#FBF6EF]/80">
                      Approved parent feedback image will appear here with{' '}
                      <code className="text-[#C7A66A]">object-fit: contain</code> so all written text
                      remains completely uncropped.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Transcript */}
            {item.transcript && (
              <div className="border-t border-[#E5D9C8] px-5 sm:px-7 py-4">
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  aria-expanded={showTranscript}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#C7A66A]" />
                  <span>{showTranscript ? 'Hide Transcript' : 'Accessible Text Transcript'}</span>
                </button>
                {showTranscript && (
                  <p className="mt-2 rounded-lg border border-[#E5D9C8] bg-[#F3ECE1] p-4 text-sm leading-relaxed text-[#594549]">
                    {item.transcript}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
