"use client";

import { useEffect, useState } from "react";

export default function CopyEmail({ email, copy, copied: copiedLabel }: { email: string; copy: string; copied: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="label border border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-paper"
    >
      <span aria-live="polite">{copied ? copiedLabel : copy}</span>
    </button>
  );
}
