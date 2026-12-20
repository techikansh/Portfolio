import type { Content } from "../content";
import type { Dict } from "../i18n";
import SectionHeading from "./SectionHeading";

export default function Toolbox({ c, t }: { c: Content; t: Dict }) {
  const { toolbox } = c;
  const total = toolbox.filter((g) => g.id !== "languages").reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="toolbox" aria-labelledby="toolbox-title" className="pt-24 sm:pt-32">
      <SectionHeading id="toolbox" index={3} title={t.sections.toolbox} note={t.toolbox.note(total)} />

      <dl className="mt-10 sm:mt-14">
        {toolbox.map((g, i) => (
          <div
            key={g.group}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 40}ms` }}
            className="grid grid-cols-1 gap-x-10 gap-y-3 border-t border-rule py-6 first:border-t-0 md:grid-cols-12 md:py-7"
          >
            <dt className="label pt-2 text-ink md:col-span-3">{g.group}</dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap items-baseline gap-x-[0.3em] gap-y-1 font-serif text-[1.7rem] leading-[1.25] tracking-[-0.01em] sm:text-[2.15rem]">
                {g.items.map((item, j) => {
                  // "C# (.NET)" → "C#" with ".NET" set small in mono
                  const m = item.match(/^(.*?)\s*\((.+)\)$/);
                  const name = m ? m[1] : item;
                  const note = m ? m[2] : null;
                  const last = j === g.items.length - 1;
                  return (
                    <li key={item} className="whitespace-nowrap">
                      <span className="transition-colors duration-200 hover:text-accent-ink">
                        {name}
                        {note && (
                          <span className="ml-1.5 align-[0.35em] font-mono text-[0.75rem] tracking-normal text-muted">
                            {note}
                          </span>
                        )}
                      </span>
                      <span aria-hidden className={last ? "text-accent" : "text-muted"}>
                        {last ? "." : ","}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
