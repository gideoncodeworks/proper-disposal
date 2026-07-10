import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { DUMPSTER_SIZES } from "@/lib/dumpster-sizes";

export const metadata: Metadata = {
  title: "Dumpster Sizes & Pricing | 10, 15, 20, 30, 40 Yard Roll-Offs",
  description:
    "Compare all 5 roll-off dumpster sizes with dimensions, weight limits, use cases, and flat pricing. Book online in under two minutes.",
  alternates: { canonical: "/sizes" },
};

export default function SizesHubPage() {
  return (
    <>
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            Dumpster Sizes &amp; Pricing
          </h1>
          <p className="text-xl text-slate-200 max-w-3xl">
            Five sizes from 10 yards to 40 yards. Flat pricing, delivery and pickup included, up to 7 days.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {DUMPSTER_SIZES.map((s) => (
              <div key={s.slug} className="bg-slate-50 rounded-2xl p-6 lg:p-8 border border-slate-100">
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-4">
                    <div className="h-20 w-20 rounded-2xl bg-[#0a0a0a] flex items-center justify-center flex-shrink-0">
                      <div className="text-white text-center">
                        <p className="text-3xl font-extrabold leading-none">{s.yards}</p>
                        <p className="text-xs uppercase tracking-wider mt-1">yard</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{s.name}</h2>
                    <p className="text-slate-600 mb-4">{s.tagline}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                      <div>
                        <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Dimensions</p>
                        <p className="text-slate-800 font-semibold">
                          {s.dimensions.length} &times; {s.dimensions.width} &times; {s.dimensions.height}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Capacity</p>
                        <p className="text-slate-800 font-semibold">{s.capacity}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Weight included</p>
                        <p className="text-slate-800 font-semibold">{s.includedTons} tons</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Overage rate</p>
                        <p className="text-slate-800 font-semibold">${s.overagePerTon}/ton</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase text-slate-400 font-bold tracking-wider mb-2">Best for</p>
                      <div className="flex flex-wrap gap-2">
                        {s.bestFor.map((t) => (
                          <span key={t} className="text-xs bg-white px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 font-semibold">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100">
                    <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Starting at</p>
                    <p className="text-4xl font-extrabold text-[#0a0a0a] mt-1">${s.price}</p>
                    <p className="text-sm text-slate-500 mt-1">{s.rentalDays}-day rental included</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#22c55e] mt-0.5 flex-shrink-0" />
                        Delivery &amp; pickup included
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#22c55e] mt-0.5 flex-shrink-0" />
                        {s.includedTons} tons of disposal
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#22c55e] mt-0.5 flex-shrink-0" />
                        Driveway-safe drop
                      </li>
                    </ul>
                    <div className="grid grid-cols-2 gap-2 mt-5">
                      <Link
                        href={`/sizes/${s.slug}`}
                        className="text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                      >
                        Details
                      </Link>
                      <Link
                        href={`/book?size=${s.slug}`}
                        className="text-center py-2.5 rounded-xl bg-[#0a0a0a] text-white font-bold text-sm hover:bg-[#1f1f1f] transition-colors inline-flex items-center justify-center gap-1"
                      >
                        Book <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Truck className="h-12 w-12 text-[#0a0a0a] mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Still not sure which size?</h2>
          <p className="text-slate-600 mb-6">
            Call us. We&apos;ve done thousands of drops in Greater Cleveland &mdash; 30 seconds on the phone and we can tell you exactly which one fits your project.
          </p>
          <a
            href="tel:8553740400"
            className="inline-flex items-center justify-center gap-2 bg-[#0a0a0a] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#1f1f1f] transition-colors"
          >
            Call (855) 374-0400
          </a>
        </div>
      </section>
    </>
  );
}
