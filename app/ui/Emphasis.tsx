/** Renders "*word*" in italics (optionally with a class), everything else as plain text. */
export default function Emphasis({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((part, i) =>
        i % 2 ? (
          <em key={i} className={className}>
            {part}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
