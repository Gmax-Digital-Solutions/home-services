import { cooling } from "@/lib/heat";
import { Header } from "./header";
import { Rail } from "./rail";

/** An inner page: opens at `from` degrees and cools to 74 by the time you reach the footer. */
export function Page({ from, children }: { from: number; children: React.ReactNode }) {
  return (
    <div className="relative overflow-clip" style={{ backgroundImage: cooling(from) }}>
      <Header />
      <main id="main" className="relative">
        <Rail from={from} />
        {children}
      </main>
    </div>
  );
}
