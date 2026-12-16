import { credentials } from '@/content/site';

/** Compact credentials strip: one line per group. */
export function Credentials() {
  return (
    <section id="credentials" className="room !py-8 md:!py-10">
      <h2 className="sr-only">Credentials</h2>
      <dl className="border-y border-chalk/10">
        {credentials.groups.map((g, i) => (
          <div
            key={g.label}
            className={`flex flex-col gap-1 py-4 md:flex-row md:items-baseline md:gap-8 ${i > 0 ? 'border-t border-chalk/10' : ''}`}
          >
            <dt className="tag shrink-0 text-accent/80 md:w-52">{g.label}</dt>
            <dd className="flex flex-wrap text-sm leading-relaxed opacity-75">
              {g.items.map((item, j) => (
                <span key={item} className="lg:whitespace-nowrap">
                  {item}
                  {j < g.items.length - 1 ? <span className="mx-2.5 opacity-40">·</span> : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
