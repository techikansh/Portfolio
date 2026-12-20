import type { Content } from "../content";
import type { Dict } from "../i18n";
import SectionHeading from "./SectionHeading";

export default function Education({ c, t }: { c: Content; t: Dict }) {
  const { education } = c;
  return (
    <section id="education" aria-labelledby="education-title" className="pt-24 sm:pt-32">
      <SectionHeading
        id="education"
        index={4}
        title={t.sections.education}
        note={`${education[education.length - 1].start.split("/")[1]}–${education[0].end.split("/")[1]}`}
      />

      <ol className="mt-10 sm:mt-14">
        {education.map((e) => (
          <li
            key={e.title}
            data-reveal
            className="grid grid-cols-1 gap-x-10 gap-y-2 border-t border-rule py-7 first:border-t-0 md:grid-cols-12 md:items-baseline md:py-8"
          >
            <p className="font-mono text-sm tabular-nums text-muted md:col-span-3">
              {e.start} — {e.end}
            </p>
            <div className="md:col-span-6">
              <h3 className="font-serif text-[2rem] leading-[1.05] tracking-[-0.01em] sm:text-[2.5rem]">{e.title}</h3>
              <p className="mt-1 text-ink-2">{e.school}</p>
              <p className="mt-2 max-w-[36rem] text-[0.95rem] text-muted">{e.detail}</p>
            </div>
            <p className="md:col-span-3 md:text-right">
              {e.note && (
                <span className="inline-block border border-ink px-2.5 py-1 font-mono text-xs uppercase tracking-wider">
                  {e.note}
                </span>
              )}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
