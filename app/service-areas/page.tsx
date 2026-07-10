import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/service-areas";

export const metadata: Metadata = {
  title: "Service Areas | Greater Cleveland Dumpster Delivery",
  description:
    "Proper Disposal delivers roll-off dumpsters across Greater Cleveland — Lakewood, Parma, Strongsville, Mentor, Westlake, Medina, Brunswick, and more.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasHubPage() {
  return (
    <>
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            Greater Cleveland Service Areas
          </h1>
          <p className="text-xl text-slate-200 max-w-3xl">
            Roll-off dumpster delivery to homes and jobsites across Cuyahoga, Lake, Lorain, and Medina counties.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREAS.map((a) => (
              <Link
                key={a.slug}
                href={`/service-areas/${a.slug}`}
                className="group block rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#0a0a0a] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 text-[#7cc142] mb-3">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    {a.county} County
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight mb-2 group-hover:text-[#1f1f1f] transition-colors">
                  {a.city}
                </h2>
                <p className="text-sm text-slate-600 mb-2">{a.driveTimeFromCleveland}</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {a.populationHint}.
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0a0a0a]">
                  Dumpsters in {a.city} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight mb-4">
              Not seeing your town?
            </h2>
            <p className="text-slate-600 mb-6">
              We serve Greater Cleveland and beyond &mdash; if you&apos;re within about an hour, give us a call and we&apos;ll tell you whether we can be out this week.
            </p>
            <a
              href="tel:8553740400"
              className="inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#5da22a] hover:text-white transition-colors text-base"
            >
              <Phone className="h-4 w-4" />
              Call (855) 374-0400
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
