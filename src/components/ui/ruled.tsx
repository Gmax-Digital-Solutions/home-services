import { Heat } from "./heading";

/** Short points with a line above each one. */
export function Ruled({ items, t }: { items: { title: string; text: string }[]; t: number }) {
  return (
    <div className="border-b-2 border-ink">
      {items.map((item) => (
        <div key={item.title} className="border-t-2 border-ink pt-4.5 pb-5">
          <Heat as="h3" t={t} className="text-title">
            {item.title}
          </Heat>
          <p className="mt-1.5 max-w-[34em]">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
