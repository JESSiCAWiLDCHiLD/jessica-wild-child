import { disciplines } from '@/content/site';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function Disciplines() {
  return (
    <section id="disciplines" className="room">
      <SectionHeader
        title="What I create"
        standfirst="Five disciplines that feed each other. Most commissions start in one and end up spanning three."
      />

      <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-chalk/10 pt-8 md:grid-cols-3 lg:grid-cols-5">
        {disciplines.map((d) => (
          <li key={d.index}>
            <span className="tag text-accent/80">{d.index}</span>
            <h3 className="mt-3 whitespace-nowrap font-display text-2xl md:text-3xl">{d.title}</h3>
            <p className="mt-3 text-sm leading-relaxed opacity-60">{d.line}</p>
            <ul className="mt-4 space-y-1.5">
              {d.items.map((item) => (
                <li key={item} className="text-xs uppercase tracking-[0.1em] opacity-50">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
