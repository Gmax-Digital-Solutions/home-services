import { typeAt } from "@/lib/heat";

type Props = {
  t: number;
  on: boolean;
  onPick: () => void;
  className: string;
  children: React.ReactNode;
};

/** One line in a list you choose from. The mark beside it grows when it's chosen. */
export function Pick({ t, on, onPick, className, children }: Props) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      style={typeAt(t)}
      className={`group flex w-full items-center gap-4 border-t-2 border-ink font-wide leading-[1.1] tracking-[-0.025em] transition-[padding] duration-350 ease-calm hover:pl-3 motion-reduce:transition-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-6.5 w-1.5 flex-none rounded-md bg-ink transition-[width] duration-350 ease-calm group-aria-pressed:w-6.5 motion-reduce:transition-none"
      />
      {children}
    </button>
  );
}
