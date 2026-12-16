import { Figure } from '@/components/ui/Figure';
import { Reveal } from '@/components/ui/Reveal';
import { hungryHamsters } from '@/content/hungryHamsters';

/**
 * A real, dated, credited collaboration — same treatment as the other
 * two case studies (St Christopher's, GeoBitmine): process, the lead
 * work, then proof it actually happened (the exhibition itself).
 */
export function HungryHamstersCaseStudy() {
  const p = hungryHamsters;

  return (
    <section id={p.id} className="room room--light">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-y-6 text-center">
        <div className="w-full">
          <span className="tag mb-5 block opacity-50">
            {p.client} · {p.place} · {p.year}
          </span>
          <Reveal as="h2" className="text-huge">
            {p.title}
          </Reveal>
        </div>
        <p className="max-w-reading text-lead opacity-70">{p.standfirst}</p>
      </div>

      {/* Process, finished design and the show itself — one row, same size. */}
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        <Reveal>
          <Figure src={p.process.src} alt={p.process.alt} video={p.process.video} ratio="3 / 4" sizes="(max-width: 768px) 45vw, 25vw" caption="Process" />
        </Reveal>
        <Reveal delay={60}>
          <Figure src={p.featured.src} alt={p.featured.alt} video={p.featured.video} ratio="3 / 4" sizes="(max-width: 768px) 45vw, 25vw" caption="The finished design" />
        </Reveal>
        {p.exhibition.map((img, i) => (
          <Reveal key={img.src} delay={120 + i * 60}>
            <Figure src={img.src} alt={img.alt} ratio="3 / 4" caption={img.caption} sizes="(max-width: 768px) 45vw, 25vw" />
          </Reveal>
        ))}
      </div>

      {/* One finished figure, shown from every side — then a second,
          differently painted figure directly underneath, same
          treatment. Plain fr-based grid columns, so doubling max-w
          just gives each tile more room rather than risking overflow. */}
      <div className="mt-14">
        <span className="tag mb-4 block text-center opacity-50">One figure, four angles</span>
        <div className="grid max-w-[1700px] grid-cols-2 gap-5 md:grid-cols-4">
          {p.gallery.map((img) => (
            <Reveal key={img.src}>
              <Figure src={img.src} alt={img.alt} ratio="3 / 4" sizes="(max-width: 768px) 45vw, 400px" />
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid max-w-[1700px] grid-cols-2 gap-5 md:grid-cols-4">
          {p.secondGallery.map((img) => (
            <Reveal key={img.src}>
              <Figure src={img.src} alt={img.alt} ratio="3 / 4" sizes="(max-width: 768px) 45vw, 400px" />
            </Reveal>
          ))}
        </div>
      </div>

    </section>
  );
}
