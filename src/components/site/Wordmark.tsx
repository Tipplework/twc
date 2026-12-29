import { WORDMARK } from "./wordmark-path";

/** The TWC lockup. Lettering follows the text colour, circles keep their colours and gain a thin ring on coloured backgrounds. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1959 227" role="img" aria-label="Tipple Works Co.">
      <circle className="mark-disc" cx="40.5" cy="104.5" r="40.5" fill="#FEDC00" />
      <circle className="mark-disc" cx="97.5" cy="104.5" r="40.5" fill="#F47A20" />
      <circle className="mark-disc" cx="154" cy="104.5" r="40.5" fill="#774B9E" />
      <path transform="translate(230 0) scale(.33333)" fill="currentColor" fillRule="evenodd" d={WORDMARK} />
    </svg>
  );
}
