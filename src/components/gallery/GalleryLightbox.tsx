import { useMemo } from 'react';
import type { GalleryItem } from '@/types';
import { IMAGE_MANIFEST } from '@/data/images';
import { ImageLightbox, type LightboxSlide } from '@/components/ui/ImageLightbox';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const slides: LightboxSlide[] = useMemo(
    () =>
      items.map((item) => {
        const meta = IMAGE_MANIFEST[item.imageId];
        return {
          id: item.id,
          title: item.title,
          category: item.category,
          metaLabel: item.yearLabel,
          caption: item.caption,
          src: meta?.src,
          alt: meta?.alt ?? item.title,
          orientation: meta?.orientation ?? 'landscape',
          recommendedDimensions: meta?.recommendedDimensions,
        };
      }),
    [items],
  );

  return (
    <ImageLightbox
      slides={slides}
      activeIndex={activeIndex}
      onClose={onClose}
      onChangeIndex={onChangeIndex}
    />
  );
}
