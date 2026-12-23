import Link from "next/link";
import { cooling } from "@/lib/heat";
import { Header } from "@/components/layout/header";
import { Heat } from "@/components/ui/heading";

export default function NotFound() {
  return (
    <div style={{ backgroundImage: cooling(92) }}>
      <Header />
      <main id="main" className="px-gutter pt-[clamp(24px,3.4vw,52px)] pb-gap">
        <Heat as="h1" t={92} className="text-closing">
          Nothing in this room.
        </Heat>
        <p className="mt-6 mb-8 max-w-[28em] text-lead">
          The link may be old. The rest of the house is where you left it.
        </p>
        <Link href="/" className="go">
          Back to the start
        </Link>
      </main>
    </div>
  );
}
