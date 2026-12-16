'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { clsx } from '@/lib/clsx';

type Props = {
  src: string | null;
  alt: string;
  placeholder?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  caption?: string;
  /** 'cover' (default) crops to fill the box; 'contain' shows the
   * whole image letterboxed inside it — same box size either way. */
  fit?: 'cover' | 'contain';
  /** When set, plays this video (looped, muted, autoplaying) in place
   * of the still image — `src` is still used as the video's poster
   * frame while it loads. */
  video?: string | null;
  /** Fill the parent's height instead of sizing by `ratio` — use this
   * alongside a CSS Grid row with `items-stretch` to match another
   * element's height exactly (e.g. a taller image grid next to it)
   * without hardcoding a number. */
  fillHeight?: boolean;
};

function videoMimeType(path: string): string {
  const ext = path.split('.').pop()?.toLowerCase();
  if (ext === 'mov') return 'video/quicktime';
  if (ext === 'webm') return 'video/webm';
  return 'video/mp4';
}

/**
 * Every image (and video) on the site goes through here. When `src` is null and no `video` is given, the
 * figure is left out entirely (see ASSETS-NEEDED.md for what's missing),
 * so the public page never shows an empty box.
 */
export function Figure({
  src,
  alt,
  placeholder,
  ratio = '4 / 3',
  sizes = '(max-width: 768px) 100vw, 60vw',
  priority = false,
  className,
  imgClassName,
  caption,
  fit = 'cover',
  video,
  fillHeight = false,
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Belt-and-suspenders: the autoPlay attribute alone is occasionally
  // ignored (Safari in particular), especially for a video that isn't
  // fully buffered yet. Nudge it explicitly once it's ready, and again
  // any time playback stalls or the tab regains visibility.
  useEffect(() => {
    if (!video) return;
    const el = videoRef.current;
    if (!el) return;
    const tryPlay = () => {
      el.play().catch(() => {
        // Autoplay can be refused before the user has interacted with
        // the page at all — harmless, playback starts on the next nudge.
      });
    };
    tryPlay();
    el.addEventListener('canplay', tryPlay);
    el.addEventListener('stalled', tryPlay);
    document.addEventListener('visibilitychange', tryPlay);
    return () => {
      el.removeEventListener('canplay', tryPlay);
      el.removeEventListener('stalled', tryPlay);
      document.removeEventListener('visibilitychange', tryPlay);
    };
  }, [video]);

  if (!src && !video) return null;
  return (
    <figure className={clsx('relative', fillHeight && 'flex h-full flex-col', className)}>
      <div
        className={clsx('relative w-full flex-1 overflow-hidden', fillHeight && 'h-full')}
        style={fillHeight ? undefined : { aspectRatio: ratio }}
      >
        {video ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={src ?? undefined}
            aria-label={alt}
            className={clsx('absolute inset-0 h-full w-full', fit === 'contain' ? 'object-contain' : 'object-cover', imgClassName)}
          >
            <source src={video} type={videoMimeType(video)} />
          </video>
        ) : src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            className={clsx(fit === 'contain' ? 'object-contain' : 'object-cover', imgClassName)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between border border-dashed border-current/40 p-4 md:p-6">
            <span className="tag opacity-70">Asset needed</span>
            <span className="max-w-reading font-sans text-sm leading-snug opacity-80">
              {placeholder ?? alt}
            </span>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="tag mt-3 opacity-60">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
