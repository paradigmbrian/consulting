"use client";

import { useState } from "react";

interface CopyButtonProps {
  /** The text to copy. Without it the button copies the page's own address. */
  text?: string;
  /** Copy the text of the nearest `<pre>` in the same box (code blocks). */
  fromCode?: boolean;
  label: string;
  className?: string;
}

/** One small button for "Copy" on code blocks and "Copy link" under a post. */
const CopyButton = ({ text, fromCode, label, className }: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);

  const copy = async (button: HTMLButtonElement) => {
    const value = fromCode
      ? (button.parentElement?.querySelector("pre")?.textContent ?? "")
      : (text ?? window.location.href);
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // The clipboard is blocked (an old browser, or no permission): do nothing.
    }
  };

  return (
    <button type="button" className={className} onClick={(e) => copy(e.currentTarget)}>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
};

export default CopyButton;
