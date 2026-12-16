import { contact, site } from '@/content/site';

export function ContactCTA() {
  return (
    <section id="contact" className="room room--light">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-14 text-center">
        <div className="w-full">
          <h2 className="font-display text-huge">{contact.heading}</h2>
          <p className="mx-auto mt-8 max-w-reading text-lead opacity-70">{contact.standfirst}</p>

          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-12 inline-block font-display text-big"
          >
            {site.email}
          </a>

          <p className="mx-auto mt-8 max-w-measure text-sm opacity-55">{contact.availability}</p>

          <ul className="mt-8 flex justify-center gap-6">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link-underline text-sm opacity-70" target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-md">
          <h3 className="tag mb-6 opacity-50">Things people ask for</h3>
          <ul className="border-t border-ink/15">
            {contact.prompts.map((p) => (
              <li key={p} className="border-b border-ink/15 py-4 text-lead opacity-75">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
