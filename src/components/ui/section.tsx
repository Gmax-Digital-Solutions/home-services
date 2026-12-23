/** Leaves room on the right for the scale. */
export function Section({
  id,
  className = "pt-gap",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`pr-(--edge) pl-gutter ${className}`}>
      {children}
    </section>
  );
}

/** Two columns that stack when there isn't room for both. */
export const columns = "flex flex-wrap gap-x-column gap-y-9";
