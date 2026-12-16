'use client';

import { useEffect, useState } from 'react';
import { ModelViewer } from '@/components/ui/ModelViewer';
import { hero } from '@/content/site';

/**
 * Quiet, editorial opening: name, title, role. The interactive 3D
 * mascot sits in its own column (drag to rotate) and never overlaps
 * the type.
 */
export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const fade = (delay: number) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(12px)',
    transition: `opacity 1200ms ease ${delay}ms, transform 1200ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
  });

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-[var(--gutter)] pb-16 pt-24"
    >
      <div className="flex w-full flex-col items-center gap-8 text-center">
        {/* 3D mascot, centred above the type */}
        <div
          className="relative aspect-square w-[70vw] max-w-[340px]"
          style={fade(300)}
        >
          <ModelViewer src={hero.model.src} alt={hero.model.alt} className="h-full w-full" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <h1>
            <span className="block font-sans text-[0.8rem] uppercase tracking-[0.32em] md:text-[0.9rem]" style={fade(0)}>
              {hero.name}
            </span>
            <span className="mt-5 block whitespace-nowrap font-display text-mega" style={fade(120)}>
              {/* Sparkle characters (₊⊹) drawn smaller and in the accent colour */}
              {hero.title.split(/([₊⊹]+)/).map((part, i) =>
                /[₊⊹]/.test(part) ? (
                  <span key={i} aria-hidden className="mx-[0.15em] inline-block align-middle text-[0.42em] font-normal text-accent">
                    {part}
                  </span>
                ) : (
                  <span key={i}>{part.trim()}</span>
                ),
              )}
            </span>
          </h1>

          <p className="mt-4 text-sm uppercase tracking-[0.14em] opacity-60" style={fade(240)}>
            {hero.role}
          </p>

          <span className="my-8 block h-px w-16 bg-accent/70" style={fade(360)} />

          <div style={fade(480)}>
            <p className="mx-auto max-w-reading text-base leading-relaxed opacity-70 md:text-lg">{hero.standfirst}</p>
            <p className="mx-auto mt-5 max-w-[40rem] text-sm leading-relaxed opacity-55 md:text-[0.95rem]">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="bg-chalk px-6 py-3 text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-accent"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="border border-chalk/30 px-6 py-3 text-xs uppercase tracking-[0.14em] transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
