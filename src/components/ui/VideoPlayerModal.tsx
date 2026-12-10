import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';

export interface PlayableVideoItem {
  id: string;
  title: string;
  speakerName: string;
  speakerMeta: string;
  orientation: 'portrait' | 'landscape';
  duration?: string;
  videoSrc?: string;
  externalVideoUrl?: string;
  thumbnailSrc?: string;
  captionsSrc?: string;
  transcript?: string;
}

interface VideoPlayerModalProps {
  video: PlayableVideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    if (!video) return;

    // Pause any other playing HTML5 video elements on the page
    document.querySelectorAll('video').forEach((el) => {
      if (el !== videoRef.current) el.pause();
    });

    setShowTranscript(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, onClose]);

  const isPortrait = video?.orientation === 'portrait';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#38282B]/94 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-4xl bg-[#FBF6EF] text-[#38282B] border border-[#C7A66A]/45 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5D9C8] px-4 sm:px-6 py-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                  {video.speakerMeta}
                  {video.duration ? ` · ${video.duration}` : ''}
                </p>
                <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B] break-words">
                  {video.title}
                </h3>
                <p className="text-sm font-medium text-[#702C3B]">{video.speakerName}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Branded Media Stage — preserves natural portrait (9:16) or landscape (16:9) proportions */}
            <div className="relative flex items-center justify-center bg-gradient-to-br from-[#38282B] via-[#58202D] to-[#38282B] p-4 sm:p-6">
              {video.videoSrc ? (
                <div
                  className={
                    isPortrait
                      ? 'w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] bg-black shadow-xl overflow-hidden border border-[#C7A66A]/35'
                      : 'w-full aspect-video bg-black shadow-xl overflow-hidden border border-[#C7A66A]/35'
                  }
                >
                  <video
                    ref={videoRef}
                    src={video.videoSrc}
                    poster={video.thumbnailSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain bg-black"
                  >
                    {video.captionsSrc && (
                      <track kind="captions" src={video.captionsSrc} label="English" default />
                    )}
                  </video>
                </div>
              ) : video.externalVideoUrl ? (
                <div
                  className={
                    isPortrait
                      ? 'w-full max-w-[340px] aspect-[9/16] bg-black overflow-hidden border border-[#C7A66A]/35'
                      : 'w-full aspect-video bg-black overflow-hidden border border-[#C7A66A]/35'
                  }
                >
                  <iframe
                    src={video.externalVideoUrl}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="py-12 px-4 text-center text-[#FBF6EF]">
                  <p className="font-editorial text-2xl">Video Recording Pending Upload</p>
                  <p className="mt-2 text-sm text-[#FBF6EF]/80 max-w-md mx-auto">
                    Place the approved video file in the configured path or attach an approved
                    external video URL to enable playback here.
                  </p>
                </div>
              )}
            </div>

            {/* Transcript / Footer */}
            {video.transcript && (
              <div className="border-t border-[#E5D9C8] px-4 sm:px-6 py-4">
                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  aria-expanded={showTranscript}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#C7A66A]" />
                  <span>{showTranscript ? 'Hide Transcript' : 'View Transcript & Summary'}</span>
                </button>
                {showTranscript && (
                  <p className="mt-3 text-sm leading-relaxed text-[#594549] bg-[#F3ECE1]/60 p-4 border border-[#E5D9C8]">
                    {video.transcript}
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
