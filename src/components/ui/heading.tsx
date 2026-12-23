import { typeAt } from "@/lib/heat";

type Props = {
  /** The temperature where it sits on the page. Sets how wide the letters are. */
  t: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  children: React.ReactNode;
};

/** Anything set in the heading typeface. Section headings arrive swollen, then tighten. */
export function Heat({ t, as: Tag = "span", className = "", children }: Props) {
  const swells = Tag === "h1" || Tag === "h2";
  return (
    <Tag
      data-m={swells ? "swell" : undefined}
      className={`font-wide ${className}`}
      style={typeAt(t)}
    >
      {children}
    </Tag>
  );
}

/** A page's opening line, which rises into place a line at a time. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <span key={line} className="block">
      {line}
      {i < lines.length - 1 && " "}
    </span>
  ));
}
