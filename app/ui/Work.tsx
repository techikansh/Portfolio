import type { Assignment, Content, Role } from "../content";
import type { Dict } from "../i18n";
import SectionHeading from "./SectionHeading";

const VISIBLE_POINTS = 4;
type W = Dict["work"];

function months(start: string, end: string) {
  const [sm, sy] = start.split("/").map(Number);
  const [em, ey] = end.split("/").map(Number);
  return (ey - sy) * 12 + (em - sm) + 1;
}

function duration(start: string, end: string, w: W) {
  if (end === "Today") return w.current;
  const m = months(start, end);
  if (m < 12) return w.months(m);
  const y = Math.floor(m / 12);
  const rest = m % 12;
  return rest ? w.yearsMonths(y, rest) : w.years(y);
}

/** "Today" is a data value; show it in the page language. */
const showEnd = (end: string, w: W) => (end === "Today" ? w.today : end);

function Point({ text }: { text: string }) {
  return (
    <li className="flex gap-3 border-t border-rule py-3.5 text-ink-2">
      <span aria-hidden className="text-accent-ink">
        —
      </span>
      <span>{text}</span>
    </li>
  );
}

function Points({ points, w }: { points: string[]; w: W }) {
  const shown = points.slice(0, VISIBLE_POINTS);
  const rest = points.slice(VISIBLE_POINTS);
  const grid = "grid grid-cols-1 gap-x-10 lg:grid-cols-2";

  return (
    <div className="mt-7">
      <ol className={grid}>
        {shown.map((p) => (
          <Point key={p} text={p} />
        ))}
      </ol>
      {rest.length > 0 && (
        <details className="group">
          <summary className="label mt-3 inline-flex cursor-pointer list-none items-center gap-2 border border-ink px-3 py-1.5 transition-colors hover:bg-ink hover:text-paper [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{w.more(rest.length)}</span>
            <span className="hidden group-open:inline">{w.fewer}</span>
          </summary>
          <ol className={`${grid} mt-3`}>
            {rest.map((p) => (
              <Point key={p} text={p} />
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

function Tools({ tools, w }: { tools: string[]; w: W }) {
  return (
    <p className="mt-6 font-mono text-[0.8rem] leading-relaxed text-muted">
      <span className="label mr-3 text-ink">{w.tools}</span>
      {tools.join("  /  ")}
    </p>
  );
}

function AssignmentBlock({ a, index, w }: { a: Assignment; index: number; w: W }) {
  return (
    <li className="border-t border-ink pt-6 pb-10 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs text-accent-ink tabular-nums">A/{String(index + 1).padStart(2, "0")}</span>
          <span className="text-[1.3rem] font-semibold leading-tight tracking-[-0.01em]">{a.title}</span>
          <span className="label text-muted">{a.area}</span>
        </h4>
        <p className="font-mono text-sm tabular-nums text-muted">
          {a.start} — {showEnd(a.end, w)}
        </p>
      </div>
      <p className="mt-4 max-w-[46rem] text-balance font-serif text-[1.45rem] leading-[1.2] text-ink-2 sm:text-[1.65rem]">
        {a.summary}
      </p>
      <Points points={a.points} w={w} />
      <Tools tools={a.tools} w={w} />
    </li>
  );
}

function RoleBlock({ role, w }: { role: Role; w: W }) {
  return (
    <li
      data-reveal
      className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-rule py-10 first:border-t-0 md:grid-cols-12 md:py-14"
    >
      <div className="md:col-span-4 lg:col-span-3">
        <div className="md:sticky md:top-24">
          <p className="font-mono text-sm tabular-nums">
            {role.start} — {showEnd(role.end, w)}
          </p>
          <p className="label mt-1 flex items-center gap-2 text-muted">
            {role.end === "Today" && <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />}
            {duration(role.start, role.end, w)}
          </p>
        </div>
      </div>

      <div className="md:col-span-8 lg:col-span-9">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className="font-serif text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em]">
            {role.company}{" "}
            {role.companyLong && (
              <span className="ml-1 align-middle font-sans text-base tracking-normal text-muted">{role.companyLong}</span>
            )}
          </h3>
          <p className="basis-full sm:basis-auto sm:text-right">
            <span className="font-medium">{role.title}</span>
            {role.kind && <span className="block text-sm text-muted">{role.kind}</span>}
          </p>
        </div>

        {role.summary && (
          <p className="mt-6 max-w-[42rem] text-balance font-serif text-[1.55rem] leading-[1.2] text-ink-2 sm:text-[1.8rem]">
            {role.summary}
          </p>
        )}
        {role.points && <Points points={role.points} w={w} />}
        {role.tools && <Tools tools={role.tools} w={w} />}

        {role.assignments && (
          <>
            <p className="label mt-8 text-muted">{w.assignments(role.assignments.length)}</p>
            <ol className="mt-3">
              {role.assignments.map((a, i) => (
                <AssignmentBlock key={a.title + a.start} a={a} index={i} w={w} />
              ))}
            </ol>
          </>
        )}
      </div>
    </li>
  );
}

export default function Work({ c, t }: { c: Content; t: Dict }) {
  const { experience } = c;
  const w = t.work;
  const first = experience[experience.length - 1];
  const last = experience[0];
  const endYear = last.end === "Today" ? w.todayShort : last.end.split("/")[1];

  return (
    <section id="work" aria-labelledby="work-title" className="pt-24 sm:pt-32">
      <SectionHeading
        id="work"
        index={1}
        title={t.sections.work}
        note={w.note(experience.length, first.start.split("/")[1], endYear)}
      />

      <ol className="mt-10 sm:mt-14">
        {experience.map((role) => (
          <RoleBlock key={role.company} role={role} w={w} />
        ))}
      </ol>
    </section>
  );
}
