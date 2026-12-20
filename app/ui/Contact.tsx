import type { Content } from "../content";
import type { Dict } from "../i18n";
import Emphasis from "./Emphasis";
import CopyEmail from "./CopyEmail";

export default function Contact({ c, t }: { c: Content; t: Dict }) {
  const { profile } = c;
  const tc = t.contact;
  const subject = encodeURIComponent(tc.subject);
  const links = [
    { label: "GitHub", href: profile.github, note: `@${profile.githubHandle}` },
    { label: "LinkedIn", href: profile.linkedin, note: "Devansh Kumar" },
    ...(profile.resumeUrl ? [{ label: tc.resume, href: profile.resumeUrl, note: "PDF" }] : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-24 sm:pt-32">
      <div data-reveal className="border-t border-ink pt-4">
        <div className="label flex items-center justify-between text-muted">
          <span className="text-accent-ink">(05)</span>
          <span>{profile.location}</span>
        </div>
        <h2
          id="contact-title"
          className="@container mt-3 pb-[0.06em] font-serif leading-[0.9] tracking-[-0.035em]"
        >
          <span className="block whitespace-nowrap text-[24cqi]">
            <Emphasis text={tc.heading} />
            <span className="text-accent">.</span>
          </span>
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-rule pt-10 md:grid-cols-12">
        <div data-reveal className="md:col-span-7">
          <p className="label text-muted">{tc.email}</p>
          <a
            href={`mailto:${profile.email}?subject=${subject}`}
            className="link-draw mt-3 inline-block break-words font-serif text-[clamp(1.5rem,4.2vw,3.6rem)] leading-[1.05] tracking-[-0.015em]"
          >
            {profile.email.split("@")[0]}@<wbr />
            {profile.email.split("@")[1]}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}?subject=${subject}`}
              className="group inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-paper transition-colors duration-300 hover:bg-accent hover:text-on-accent"
            >
              {tc.write}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <CopyEmail email={profile.email} copy={tc.copy} copied={tc.copied} />
          </div>
        </div>

        <div data-reveal className="md:col-span-5" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <p className="max-w-[30rem] text-balance font-serif text-[1.6rem] leading-[1.2] text-ink-2">
            {profile.contactNote}
          </p>
          <ul className="mt-8 border-t border-ink">
            {links.map((l) => (
              <li key={l.label} className="border-b border-rule">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between py-4 transition-colors hover:text-accent-ink"
                >
                  <span className="text-xl">{l.label}</span>
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-muted">{l.note}</span>
                    <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
