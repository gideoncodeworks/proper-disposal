import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, MapPin, Phone, Clock, Home, Truck } from "lucide-react";
import { SERVICE_AREAS, getServiceAreaBySlug } from "@/lib/service-areas";
import { DUMPSTER_SIZES } from "@/lib/dumpster-sizes";

export async function generateStaticParams() {
  return SERVICE_AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceAreaBySlug(slug);
  if (!area) return { title: "Not Found" };
  return {
    title: `${area.city} Dumpster Rental | Roll-Off Delivery Near You`,
    description: `Roll-off dumpster rental in ${area.city}, OH. Same-day and next-day delivery, flat pricing, sizes from 10 to 40 yards. Book online.`,
    alternates: { canonical: `/service-areas/${area.slug}` },
  };
}

export default async function ServiceAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getServiceAreaBySlug(slug);
  if (!area) notFound();

  return (
    <>
      <section className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/service-areas" className="inline-flex items-center gap-2 text-slate-300 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            All service areas
          </Link>
          <div className="flex items-center gap-2 text-[#7cc142] mb-3">
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-bold uppercase tracking-widest">{area.county} County</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            Dumpster Rental in {area.city}
          </h1>
          <p className="text-xl text-slate-200 max-w-3xl mb-8">
            {area.populationHint}. Same-day and next-day roll-off delivery, flat pricing, and driveway-safe drops.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/book"
              className="btn-cta inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-8 py-4 rounded-full hover:bg-[#7cc142] transition-colors text-base shadow-lg"
            >
              Book a Dumpster
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="tel:8553740400"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-colors text-base"
            >
              <Phone className="h-5 w-5" />
              (855) 374-0400
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <Clock className="h-8 w-8 text-[#0a0a0a] mb-3" />
              <h3 className="font-bold text-slate-900 mb-2">Fast delivery</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {area.driveTimeFromCleveland}. Order by 10am and we can drop today — otherwise, next weekday.
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <Home className="h-8 w-8 text-[#0a0a0a] mb-3" />
              <h3 className="font-bold text-slate-900 mb-2">Local drivers</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our drivers know {area.city} streets, driveways, and HOA rules. We&apos;ve done drops on tight urban lots and long rural driveways.
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <Truck className="h-8 w-8 text-[#0a0a0a] mb-3" />
              <h3 className="font-bold text-slate-900 mb-2">All sizes available</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                From a 10-yard for a small garage cleanout to a 40-yard for a full commercial job.
              </p>
            </div>
          </div>
        </div>
      </section>

      {area.neighborhoods && area.neighborhoods.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Neighborhoods we serve in {area.city}</h2>
            <div className="flex flex-wrap gap-2">
              {area.neighborhoods.map((n) => (
                <span key={n} className="text-sm bg-white px-4 py-2 rounded-full border border-slate-200 text-slate-700 font-semibold">
                  {n}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Sizes available in {area.city}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DUMPSTER_SIZES.map((s) => (
              <Link
                key={s.slug}
                href={`/book?size=${s.slug}`}
                className="size-card block bg-white p-5 rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="flex items-baseline justify-between mb-1">
                  <p className="text-2xl font-extrabold text-[#0a0a0a]">{s.yards}</p>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">yard</p>
                </div>
                <p className="text-xs text-slate-500 mb-3">{s.tagline}</p>
                <p className="text-xl font-extrabold text-slate-900">${s.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
