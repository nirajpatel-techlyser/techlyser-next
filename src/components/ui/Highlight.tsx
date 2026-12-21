import { ReactNode } from "react";

export const highlightTextClass =
  "bg-gradient-to-r from-red-500 via-red-400 to-orange-400 bg-clip-text text-transparent";

export function highlightPhrase(text: string, phrase: string) {
  const index = text.toLowerCase().indexOf(phrase.toLowerCase());
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <Highlight>{text.slice(index, index + phrase.length)}</Highlight>
      {text.slice(index + phrase.length)}
    </>
  );
}

export default function Highlight({
  children,
  underline = true,
}: {
  children: ReactNode;
  underline?: boolean;
}) {
  return (
    <span className="relative inline-block">
      <span className={highlightTextClass}>{children}</span>
      {underline ? (
        <svg
          className="absolute -bottom-1 left-0 h-2 w-full text-red-500 opacity-40 sm:h-3"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 5 Q 50 10 100 5"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      ) : null}
    </span>
  );
}
