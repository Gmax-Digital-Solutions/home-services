import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { BookForm, BookFromLink } from "@/components/forms/book-form";

export const metadata: Metadata = {
  title: "Book a visit",
  description: "Tell us what it’s doing, pick a time, and see what it costs. It takes a minute.",
};

export default function BookPage() {
  if (site.booking.url) redirect(site.booking.url);
  return (
    <Suspense fallback={<BookForm isDemo={isDemo} />}>
      <BookFromLink isDemo={isDemo} />
    </Suspense>
  );
}
