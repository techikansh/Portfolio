import Image from "next/image";
import portrait from "@/public/me 2.jpg";
import type { Content } from "../content";
import type { Dict } from "../i18n";
import Emphasis from "./Emphasis";

export default function Hero({ c, t }: { c: Content; t: Dict }) {
  const { profile, experience, education, toolbox } = c;
  const current = experience[0];
  const degree = education[0];
  const ongoing = (current.assignments ?? []).filter((a) => a.end === "Today");
  const languages = (toolbox.find((g) => g.id === "languages")?.items ?? [])
    .map((l) => l.replace(/\s*\((.+)\)$/, " $1"))
    .join(" · ");

  return (
    <section id="top" aria-label={t.hero.label} className="pt-6 sm:pt-8">
      {/* Meta strip */}
      <div className="label fade-up grid grid-cols-2 gap-x-4 gap-y-1 border-b border-ink pb-3 text-muted lg:grid-cols-3">
        <span>{profile.role}</span>
        <span className="hidden text-center lg:block">{profile.focus.join(" · ")}</span>
        <span className="text-right">{profile.location}</span>
      </div>

      {/* Masthead */}
      <h1 className="@container mt-4 sm:mt-6">
        <span className="sr-only">
          {profile.firstName} {profile.lastName}, {profile.role}
        </span>
        <span
          aria-hidden
          className="block font-serif leading-[0.8] tracking-[-0.035em] text-[34cqi] lg:flex lg:items-baseline lg:gap-[0.18em] lg:text-[18.1cqi]"
        >
          <span className="mask-line">
            <span>{profile.firstName}</span>
          </span>
          <span className="mask-line">
            <span className="italic" style={{ animationDelay: "90ms" }}>
              {profile.lastName}
              <span className="not-italic text-accent">.</span>
            </span>
          </span>
        </span>
      </h1>

      {/* Lower band: portrait, intro, facts */}
      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-rule pt-8 sm:mt-9 md:grid-cols-12 lg:gap-x-10">
        <figure className="max-md:order-2 md:col-span-5 xl:col-span-4">
          <div className="crop-marks fade-up mx-3" style={{ animationDelay: "200ms" }}>
            <span className="mark tl" aria-hidden />
            <span className="mark tr" aria-hidden />
            <span className="mark bl" aria-hidden />
            <span className="mark br" aria-hidden />
            <div className="unclip relative aspect-[4/5] overflow-hidden bg-paper-3" style={{ animationDelay: "250ms" }}>
              <Image
                src={portrait}
                alt={t.hero.portraitAlt}
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 92vw"
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
          <figcaption className="label mx-3 mt-5 flex justify-between gap-4 text-muted">
            <span>{t.hero.figure} — {profile.firstName} {profile.lastName}</span>
            <span className="text-right">{profile.location}</span>
          </figcaption>
        </figure>

        <div className="flex flex-col gap-10 max-md:order-1 md:col-span-7 xl:col-span-5">
          <div className="space-y-7">
            <p
              className="fade-up text-balance font-serif text-[2rem] leading-[1.08] tracking-[-0.01em] sm:text-[2.6rem] xl:text-[3.1rem]"
              style={{ animationDelay: "350ms" }}
            >
              <Emphasis text={profile.headline} className="text-accent-ink" />
            </p>
            <p className="fade-up max-w-[34rem] text-ink-2" style={{ animationDelay: "450ms" }}>
              {profile.intro}
            </p>
          </div>

          <div className="fade-up flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "550ms" }}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-paper transition-colors duration-300 hover:bg-accent hover:text-on-accent"
            >
              {t.hero.getInTouch}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a href="#projects" className="link-rule">
              {t.hero.seeProjects}
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-rule">
              GitHub ↗
            </a>
          </div>
        </div>

        <aside
          aria-label={t.hero.glance}
          className="fade-up max-md:order-3 md:col-span-12 xl:col-span-3"
          style={{ animationDelay: "650ms" }}
        >
          <dl className="grid grid-cols-1 border-t border-ink text-[0.95rem] sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-1">
            <Fact term={t.hero.now}>
              <span className="inline-flex items-baseline gap-2">
                <span aria-hidden className="live-dot inline-block h-2 w-2 shrink-0 -translate-y-px rounded-full bg-accent" />
                <span>
                  {current.title}, {current.company}
                </span>
              </span>
              <span className="block text-muted">
                {current.companyLong} · {t.hero.since} {current.start}
              </span>
            </Fact>
            {ongoing.length > 0 && (
              <Fact term={t.hero.currentlyOn}>
                {ongoing.map((a) => (
                  <span key={a.title} className="block">
                    {a.title}
                  </span>
                ))}
              </Fact>
            )}
            <Fact term={t.hero.degree}>
              {degree.title}
              {degree.note && <span className="whitespace-nowrap text-muted"> · {degree.note}</span>}
              <span className="block text-muted">{degree.school}</span>
            </Fact>
            <Fact term={t.hero.languages}>{languages}</Fact>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-rule py-3.5 xl:grid-cols-1 xl:gap-1.5">
      <dt className="label pt-[0.2rem] text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
