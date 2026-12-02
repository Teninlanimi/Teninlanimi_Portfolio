"use client";

import { useState } from "react";

// Shows the email address as text with a Copy button, so visitors without a
// desktop email app (where mailto: links do nothing) can still reach out.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers or blocked clipboard: select the text so it can be copied by hand.
      const el = document.getElementById("contact-email");
      const range = document.createRange();
      if (el) {
        range.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background/60 py-1.5 pr-1.5 pl-4 text-xs sm:text-sm">
      <span id="contact-email" className="min-w-0 truncate font-mono select-all">
        {email}
      </span>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-full bg-surface-2 px-3 py-1 font-medium transition hover:text-teal"
        aria-live="polite"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
