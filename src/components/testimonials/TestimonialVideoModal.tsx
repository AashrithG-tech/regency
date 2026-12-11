import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { UnifiedTestimonial } from '@/data/testimonials';
import type { CardOriginRect } from '@/components/testimonials/TestimonialCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TestimonialVideoModalProps {
  item: UnifiedTestimonial | null;
  originRect?: CardOriginRect;
  onClose: () => void;
}

const REEL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TestimonialVideoModal({
  item,
  originRect,
  onClose,
}: TestimonialVideoModalProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const lastOriginRectRef = useRef<CardOriginRect | undefined>(originRect);
  if (originRect) {
    lastOriginRectRef.current = originRect;
  }

  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!item) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setVideoFailed(false);
    setIsPlaying(false);
    setIsMuted(false);
    setProgress(0);
    setShowTranscript(false);

    // Pause any other videos on the page
    document.querySelectorAll('video').forEach((el) => {
      if (el !== videoRef.current) el.pause();
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    const onPreviewExpired = () => handleClose();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('regency:preview-expired', onPreviewExpired);

    window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('regency:preview-expired', onPreviewExpired);
      previousFocusRef.current?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    onClose();
  };

  const hasRealVideo =
    Boolean(item && !item.isPlaceholder && (item.videoSrc || item.externalVideoUrl)) && !videoFailed;

  // Strictly 9:16 Reel Dimensions centered in viewport (~82% viewport height on desktop)
  const { targetWidth, targetHeight } = useMemo(() => {
    const maxH = Math.min(viewport.h * 0.84, 780);
    const maxW = Math.max(240, viewport.w - 28);
    let h = maxH;
    let w = h * (9 / 16);
    if (w > maxW) {
      w = maxW;
      h = w * (16 / 9);
    }
    return { targetWidth: Math.round(w), targetHeight: Math.round(h) };
  }, [viewport]);

  // FLIP transform from the clicked card's screen rect to centered 9:16 Reel player
  const flipDelta = useMemo(() => {
    const rect = originRect ?? lastOriginRectRef.current;
    if (!rect || reducedMotion) {
      return { x: 0, y: 0, scale: 0.9 };
    }
    const originCenterX = rect.left + rect.width / 2;
    const originCenterY = rect.top + rect.height / 2;
    const targetCenterX = viewport.w / 2;
    const targetCenterY = viewport.h / 2;
    return {
      x: originCenterX - targetCenterX,
      y: originCenterY - targetCenterY,
      scale: Math.max(0.25, rect.width / targetWidth),
    };
  }, [originRect, viewport, targetWidth, reducedMotion]);

  const handleOpenComplete = async () => {
    if (!item || !hasRealVideo || !videoRef.current) return;
    try {
      await videoRef.current.play();
      setIsPlaying(true);
    } catch {
      // Browser blocked unmuted autoplay — try muted playback gracefully
      try {
        videoRef.current.muted = true;
        setIsMuted(true);
        await videoRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      await v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * v.duration;
    setProgress(pct);
  };

  const handleFullscreen = () => {
    const el = videoRef.current ?? containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="reel-video-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: REEL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#150A0E]/92 backdrop-blur-sm p-3 sm:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.name} — ${item.role} Video`}
          onClick={handleClose}
        >
          {/* Strictly 9:16 Portrait Reel Container */}
          <motion.div
            ref={containerRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: `${targetWidth}px`,
              height: `${targetHeight}px`,
              aspectRatio: '9 / 16',
            }}
            initial={{
              x: flipDelta.x,
              y: flipDelta.y,
              scale: flipDelta.scale,
              opacity: 0.9,
              borderRadius: 16,
            }}
            animate={{
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              borderRadius: 22,
            }}
            exit={{
              x: flipDelta.x,
              y: flipDelta.y,
              scale: flipDelta.scale,
              opacity: 0,
              borderRadius: 16,
              transition: { duration: reducedMotion ? 0.15 : 0.45, ease: REEL_EASE },
            }}
            transition={{ duration: reducedMotion ? 0.15 : 0.5, ease: REEL_EASE }}
            onAnimationComplete={(definition) => {
              if (
                typeof definition === 'object' &&
                definition !== null &&
                'scale' in definition &&
                definition.scale === 1
              ) {
                handleOpenComplete();
              }
            }}
            className="relative flex flex-col justify-between overflow-hidden border border-[#C7A66A]/40 bg-[#0D0709] shadow-[0_32px_90px_rgba(0,0,0,0.85)] will-change-transform"
          >
            {/* Top Minimal Overlay Controls (Close + Transcript) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 bg-gradient-to-b from-black/70 via-black/30 to-transparent p-3.5 sm:p-4">
              <span className="pointer-events-auto rounded-full border border-[#C7A66A]/45 bg-[#29171D]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
                {item.role}
              </span>

              <div className="pointer-events-auto flex items-center gap-2">
                {item.transcript && (
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    aria-label={showTranscript ? 'Hide transcript' : 'Show transcript'}
                    aria-expanded={showTranscript}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FBF6EF]/30 bg-black/55 text-[#FBF6EF] hover:border-[#C7A66A] hover:text-[#C7A66A] transition-colors cursor-pointer"
                  >
                    <FileText className="h-4 w-4" />
                  </button>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close video player"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FBF6EF]/35 bg-black/60 text-[#FBF6EF] hover:bg-[#702C3B] hover:border-[#C7A66A] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Video / Placeholder Stage (object-contain inside 9:16 portrait frame) */}
            <div className="relative flex-1 flex items-center justify-center bg-[#0D0709] overflow-hidden">
              {hasRealVideo && item.videoSrc ? (
                <video
                  ref={videoRef}
                  src={item.videoSrc}
                  poster={item.imageSrc}
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={() => {
                    const v = videoRef.current;
                    if (v && v.duration) {
                      setProgress((v.currentTime / v.duration) * 100);
                    }
                  }}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setVideoFailed(true)}
                  className="h-full w-full object-contain bg-black cursor-pointer"
                >
                  {item.captionsSrc && (
                    <track kind="captions" src={item.captionsSrc} label="English" default />
                  )}
                </video>
              ) : hasRealVideo && item.externalVideoUrl ? (
                <iframe
                  src={item.externalVideoUrl}
                  title={`${item.name} testimonial video`}
                  className="h-full w-full"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-architectural-grid bg-gradient-to-b from-[#38282B] via-[#29171D] to-[#170C10]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C7A66A]/45 bg-[#702C3B]/70 text-[#C7A66A]">
                    <Film className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-editorial text-2xl font-semibold text-[#FBF6EF]">
                    9:16 Reel Slot Ready
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FBF6EF]/80 max-w-[230px]">
                    Portrait video for <span className="text-[#C7A66A]">{item.name}</span> is
                    pending upload.
                  </p>
                  {import.meta.env.DEV && item.videoSrc && (
                    <p className="mt-3 rounded bg-black/35 px-2.5 py-1 font-mono text-[10px] text-[#C7A66A] break-all">
                      {item.videoSrc}
                    </p>
                  )}
                </div>
              )}

              {/* Discreet Transcript Drawer */}
              {showTranscript && item.transcript && (
                <div className="absolute inset-x-3 bottom-24 z-30 rounded-xl border border-[#C7A66A]/35 bg-[#211619]/95 p-4 text-xs sm:text-sm leading-relaxed text-[#FBF6EF] shadow-xl max-h-48 overflow-y-auto">
                  {item.transcript}
                </div>
              )}
            </div>

            {/* Bottom Minimal Reel Info & Playback Controls */}
            <div className="relative z-30 bg-gradient-to-t from-black/90 via-black/65 to-transparent px-4 pt-6 pb-4">
              <div className="mb-2">
                <p className="font-editorial text-lg sm:text-xl font-semibold text-[#FBF6EF] truncate">
                  {item.name}
                </p>
                {item.designationOrCourse && (
                  <p className="text-[11px] text-[#FBF6EF]/75 truncate">
                    {item.designationOrCourse}
                  </p>
                )}
              </div>

              {hasRealVideo && item.videoSrc && (
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={progress}
                    onChange={handleSeek}
                    aria-label="Seek video playback"
                    className="h-1.5 w-full cursor-pointer accent-[#C7A66A]"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        className="flex h-11 w-11 items-center justify-center rounded-full text-[#FBF6EF] hover:text-[#C7A66A] transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="h-5 w-5" />
                        ) : (
                          <Play className="h-5 w-5 ml-0.5 fill-current" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                        className="flex h-11 w-11 items-center justify-center rounded-full text-[#FBF6EF] hover:text-[#C7A66A] transition-colors cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="h-5 w-5" />
                        ) : (
                          <Volume2 className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Toggle fullscreen"
                      className="flex h-11 w-11 items-center justify-center rounded-full text-[#FBF6EF] hover:text-[#C7A66A] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
