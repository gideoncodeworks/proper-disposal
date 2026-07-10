import type { Metadata } from "next";
import BookingFlow from "@/components/BookingFlow";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Book a Roll-Off Dumpster Online",
  description:
    "Reserve your roll-off dumpster in under two minutes. Pick your size, delivery date, and address — pay online, we deliver.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <section className="bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading booking form&hellip;</div>}>
          <BookingFlow />
        </Suspense>
      </div>
    </section>
  );
}
