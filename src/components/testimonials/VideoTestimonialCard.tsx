import { Clock, FileText, Play } from 'lucide-react';
import { ResponsiveMediaPlaceholder } from '@/components/ui/ResponsiveMediaPlaceholder';

export interface VideoCardData {
  id: string;
  eyebrow: string;
  title: string;
  speakerName: string;
  speakerMeta: string;
  orientation: 'portrait' | 'landscape';
  duration?: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoSrc?: string;
  externalVideoUrl?: string;
  transcript?: string;
  slotLabel?: string;
}

interface VideoTestimonialCardProps {
  item: VideoCardData;
  onPlay: () => void;
  variant?: 'light' | 'burgundy';
}

export function VideoTestimonialCard({
  item,
  onPlay,
  variant = 'light',
}: VideoTestimonialCardProps) {
  const hasPlayableVideo = Boolean(item.videoSrc || item.externalVideoUrl);
  const aspectRatio = item.orientation === 'portrait' ? '9:16' : '16:9';

  const cardBg =
    variant === 'burgundy'
      ? 'border-[#C7A66A]/30 bg-[#58202D] text-[#FBF6EF]'
      : 'border-[#E5D9C8] bg-[#FBF6EF] text-[#38282B]';

  return (
    <article className={`group flex h-full flex-col border overflow-hidden ${cardBg}`}>
      {/* Media area — portrait (9:16) videos sit inside a branded stage at bounded width so cards align cleanly on desktop */}
      <div
        className={
          item.orientation === 'portrait'
            ? 'flex items-center justify-center bg-gradient-to-br from-[#38282B] via-[#58202D] to-[#38282B] p-4 sm:p-5'
            : ''
        }
      >
        <div className={item.orientation === 'portrait' ? 'w-full max-w-[215px]' : 'w-full'}>
          <ResponsiveMediaPlaceholder
            src={item.thumbnailSrc}
            alt={item.thumbnailAlt}
            title={item.slotLabel ?? item.title}
            subtitle={
              hasPlayableVideo
                ? 'Click play to watch interview'
                : 'Video recording pending upload'
            }
            recommendedDimensions={
              item.orientation === 'portrait' ? '1080 × 1920 px (9:16)' : '1920 × 1080 px (16:9)'
            }
            aspectRatio={aspectRatio}
            fit="cover"
            mediaKind="video"
            hasPlayableVideo={hasPlayableVideo}
            variant={variant === 'burgundy' || item.orientation === 'portrait' ? 'dark' : 'light'}
            overlay={
              hasPlayableVideo ? (
                <button
                  type="button"
                  onClick={onPlay}
                  aria-label={`Play video: ${item.title}`}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-[#38282B]/25 hover:bg-[#38282B]/40 transition-colors cursor-pointer"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#702C3B] text-[#FBF6EF] ring-2 ring-[#C7A66A] shadow-xl transition-transform duration-300 group-hover:scale-105">
                    <Play className="h-5 w-5 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                </button>
              ) : undefined
            }
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                variant === 'burgundy' ? 'text-[#C7A66A]' : 'text-[#7F602A]'
              }`}
            >
              {item.eyebrow}
            </span>
            {item.duration && (
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  variant === 'burgundy' ? 'text-[#FBF6EF]/75' : 'text-[#594549]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.duration}</span>
              </span>
            )}
          </div>

          <h3
            className={`mt-2.5 font-editorial text-xl sm:text-2xl font-semibold leading-snug ${
              variant === 'burgundy' ? 'text-[#FBF6EF]' : 'text-[#38282B]'
            }`}
          >
            {item.title}
          </h3>
        </div>

        <div
          className={`mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
            variant === 'burgundy' ? 'border-[#C7A66A]/20' : 'border-[#E5D9C8]'
          }`}
        >
          <div>
            <p
              className={`text-sm font-semibold ${
                variant === 'burgundy' ? 'text-[#FBF6EF]' : 'text-[#702C3B]'
              }`}
            >
              {item.speakerName}
            </p>
            <p
              className={`text-xs ${
                variant === 'burgundy' ? 'text-[#FBF6EF]/75' : 'text-[#594549]'
              }`}
            >
              {item.speakerMeta}
            </p>
          </div>

          {hasPlayableVideo ? (
            <button
              type="button"
              onClick={onPlay}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#702C3B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FBF6EF] hover:bg-[#963F50] transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Watch</span>
            </button>
          ) : item.transcript ? (
            <span
              className={`inline-flex items-center gap-1.5 text-xs ${
                variant === 'burgundy' ? 'text-[#C7A66A]' : 'text-[#7F602A]'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Transcript Slot</span>
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
