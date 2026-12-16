import Image from 'next/image';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { aiWorkflow } from '@/content/projects';

function Loop({ src, poster, className }: { src: string; poster: string; className?: string }) {
  return (
    <video
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}

export function AiWorkflow() {
  const w = aiWorkflow;

  return (
    <section id={w.id} className="room">
      <SectionHeader index={w.kicker} title={w.title} standfirst={w.standfirst} />

      {/* Drawn first → then 3D */}
      <div className="mt-12 grid max-w-3xl grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8">
        <figure>
          <div className="aspect-[4/5] overflow-hidden bg-ink-soft">
            <Loop src={w.source.video} poster={w.source.poster} className="h-full w-full object-cover" />
          </div>
          <figcaption className="tag mt-3 opacity-60">{w.source.label}</figcaption>
        </figure>

        <span className="pb-7 text-xl text-accent md:text-2xl" aria-hidden>
          →
        </span>

        <figure>
          <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
            <Image src={w.render.src} alt={w.render.alt} fill sizes="(max-width: 768px) 45vw, 360px" className="object-cover" />
          </div>
          <figcaption className="tag mt-3 opacity-60">{w.render.label}</figcaption>
        </figure>
      </div>

      {/* The animations, on one row */}
      <div className="mt-14">
        <p className="tag mb-3 opacity-60">{w.animationsLabel}</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {w.animations.map((a) => (
            <div key={a.video} className="aspect-video overflow-hidden bg-ink-soft">
              <Loop src={a.video} poster={a.poster} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
