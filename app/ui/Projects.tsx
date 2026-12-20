import Image from "next/image";
import type { Content, Project } from "../content";
import type { Dict } from "../i18n";
import Illustration from "./Illustrations";
import SectionHeading from "./SectionHeading";

function Media({ project, t }: { project: Project; t: Dict }) {
  const { media } = project;
  switch (media.kind) {
    case "video":
      return (
        <video
          className="h-full w-full object-cover"
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={t.projects.walkthrough(project.title)}
        />
      );
    case "image":
      return (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
      );
    case "illustration":
      return <Illustration name={media.name} label={t.illustrations[media.name]} />;
  }
}

export default function Projects({ c, t }: { c: Content; t: Dict }) {
  const { profile, projects, earlierProjects } = c;
  const tp = t.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-24 sm:pt-32">
      <SectionHeading
        id="projects"
        index={2}
        title={t.sections.projects}
        note={tp.note(projects.length + earlierProjects.length)}
      />

      <ol className="mt-10 sm:mt-14">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-t border-rule py-12 first:border-t-0 first:pt-4 md:py-16">
            <article aria-labelledby={`${p.slug}-title`} className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
              <div data-reveal className="lg:col-span-12">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm text-accent-ink tabular-nums">
                      P/{String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      id={`${p.slug}-title`}
                      className="font-serif text-[clamp(2.6rem,6.5vw,5.75rem)] leading-[0.9] tracking-[-0.025em]"
                    >
                      {p.title}
                    </h3>
                  </div>
                  <p className="label flex items-center gap-3 text-muted">
                    {p.status && (
                      <span className="inline-flex items-center gap-1.5 border border-ink px-2 py-0.5 text-ink">
                        <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                        {p.status}
                      </span>
                    )}
                    {p.kicker}
                  </p>
                </div>
              </div>

              <figure data-reveal className="group lg:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden border border-ink bg-paper-2">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.025]">
                    <Media project={p} t={t} />
                  </div>
                </div>
                <figcaption className="label mt-3 flex justify-between gap-4 text-muted">
                  <span>
                    {tp.figure} {i + 2} — {p.caption}
                  </span>
                  <span className="hidden sm:inline">{p.media.kind === "illustration" ? tp.schematic : tp.recording}</span>
                </figcaption>
              </figure>

              <div data-reveal className="flex flex-col gap-7 lg:col-span-5" style={{ ["--reveal-delay" as string]: "120ms" }}>
                <p className="text-balance font-serif text-[1.65rem] leading-[1.15] tracking-[-0.005em] sm:text-[1.9rem]">{p.lede}</p>
                <p className="text-ink-2">{p.description}</p>

                <ul className="border-t border-ink">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 border-b border-rule py-2.5 text-[0.95rem] text-ink-2">
                      <span aria-hidden className="text-accent-ink">
                        —
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                  <p className="font-mono text-[0.8rem] text-muted">{p.stack.join(" / ")}</p>
                  <div className="flex gap-5">
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="link-rule font-medium">
                        {tp.code} ↗<span className="sr-only">{tp.codeSr(p.title)}</span>
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-rule font-medium">
                        {tp.live} ↗<span className="sr-only">{tp.liveSr(p.title)}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      {earlierProjects.length > 0 && (
        <div data-reveal className="mt-4 border-t border-ink pt-4">
          <h3 className="label flex justify-between text-muted">
            <span>{tp.earlier}</span>
            <span>{earlierProjects.length}</span>
          </h3>
          <ul className="mt-4">
            {earlierProjects.map((p) => (
              <li
                key={p.title}
                className="grid grid-cols-1 gap-x-10 gap-y-2 border-t border-rule py-5 first:border-t-0 md:grid-cols-12 md:items-baseline"
              >
                <p className="font-serif text-[1.9rem] leading-none tracking-[-0.015em] md:col-span-4">{p.title}</p>
                <p className="text-ink-2 md:col-span-4">{p.summary}</p>
                <p className="font-mono text-[0.78rem] text-muted md:col-span-2">{p.stack.join(" / ")}</p>
                <p className="flex gap-4 md:col-span-2 md:justify-end">
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="link-rule text-[0.95rem]">
                      {tp.code} ↗<span className="sr-only">{tp.codeSr(p.title)}</span>
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-rule text-[0.95rem]">
                      {tp.liveShort} ↗<span className="sr-only">{tp.liveSr(p.title)}</span>
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <a
        data-reveal
        href={`${profile.github}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 flex items-center justify-between gap-6 border-y border-ink py-7 transition-colors duration-500 hover:bg-ink hover:text-paper sm:px-2"
      >
        <span className="font-serif text-[clamp(1.9rem,4.5vw,3.75rem)] leading-none tracking-[-0.02em]">
          {tp.everythingElse}
        </span>
        <span className="flex items-center gap-4">
          <span className="label hidden text-current/70 sm:inline">github.com/{profile.githubHandle}</span>
          <span
            aria-hidden
            className="font-serif text-[clamp(1.9rem,4.5vw,3.75rem)] leading-none transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
          >
            ↗
          </span>
        </span>
      </a>
    </section>
  );
}
