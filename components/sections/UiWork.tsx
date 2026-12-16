import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { uiWork } from '@/content/projects';

export function UiWork() {
  const p = uiWork;

  return (
    <section id={p.id} className="room">
      <div className="grid-12 items-end gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <span className="tag mb-5 block text-accent/80">{p.kicker}</span>
          <Reveal as="h2" className="text-huge">
            {p.title}
          </Reveal>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-accent">★ {p.award}</p>
        </div>
        <div className="col-span-4 md:col-span-5">
          <p className="max-w-reading text-base leading-relaxed opacity-70 md:text-lg">{p.standfirst}</p>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-6 inline-block text-xs uppercase tracking-[0.14em] text-accent"
          >
            Visit site ↗
          </a>
        </div>
      </div>

      <Reveal className="mt-14">
        <div className="grid grid-cols-12 items-end gap-4 md:gap-8">
          <div className="col-span-12 overflow-hidden border border-chalk/10 md:col-span-9">
            <Image
              src={p.shots.desktop.src}
              alt={p.shots.desktop.alt}
              width={2880}
              height={1800}
              sizes="(max-width: 768px) 100vw, 70vw"
              className="h-auto w-full"
            />
          </div>
          <div className="col-span-6 col-start-4 overflow-hidden rounded-[1.6rem] border border-chalk/15 md:col-span-3 md:col-start-auto">
            <Image
              src={p.shots.mobile.src}
              alt={p.shots.mobile.alt}
              width={1170}
              height={2532}
              sizes="(max-width: 768px) 50vw, 22vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
