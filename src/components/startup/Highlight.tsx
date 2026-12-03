interface HighlightProps {
  text: string;
  /** A part of `text` to highlight. The text content stays equal to `text`. */
  mark?: string;
}

/** A heading's text with one part highlighted (`.su-hl`). */
const Highlight = ({ text, mark }: HighlightProps) => {
  const at = mark ? text.indexOf(mark) : -1;
  if (!mark || at < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, at)}
      <span className="su-hl">{mark}</span>
      {text.slice(at + mark.length)}
    </>
  );
};

export default Highlight;
