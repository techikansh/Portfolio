export default function SectionHeading({
  index,
  title,
  note,
  id,
}: {
  index: number;
  title: React.ReactNode;
  note?: React.ReactNode;
  id: string;
}) {
  return (
    <div data-reveal className="border-t border-ink pt-4">
      <div className="label flex items-center justify-between text-muted">
        <span>
          <span className="text-accent-ink">({String(index).padStart(2, "0")})</span>
        </span>
        {note && <span className="text-right">{note}</span>}
      </div>
      <h2
        id={`${id}-title`}
        className="mt-3 font-serif text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.03em]"
      >
        {title}
      </h2>
    </div>
  );
}
