import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle, Ruler, Weight, Calendar, ArrowLeft } from "lucide-react";
import { DUMPSTER_SIZES, PROHIBITED_ITEMS, getSizeBySlug } from "@/lib/dumpster-sizes";

export async function generateStaticParams() {
  return DUMPSTER_SIZES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const size = getSizeBySlug(slug);
  if (!size) return { title: "Not Found" };
  return {
    title: `${size.name} Rental in Cleveland | $${size.price} Flat`,
    description: `Rent a ${size.name} for $${size.price} — includes ${size.rentalDays}-day rental, delivery, pickup, and ${size.includedTons} tons of disposal. Book online in Cleveland, OH.`,
    alternates: { canonical: `/sizes/${size.slug}` },
  };
}

export default async function SizeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const size = getSizeBySlug(slug);
  if (!size) notFound();

  const others = DUMPSTER_SIZES.filter((s) => s.slug !== size.slug);

  return (
    <>
      <section className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/sizes" className="inline-flex items-center gap-2 text-slate-300 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            All sizes
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-3">Roll-Off Dumpster</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
                {size.name}
              </h1>
              <p className="text-xl text-slate-200 mb-6">{size.tagline}</p>
              <div className="flex items-baseline gap-3 mb-8">
                <p className="text-5xl font-extrabold text-[#7cc142]">${size.price}</p>
                <p className="text-slate-300">flat &middot; {size.rentalDays} days included</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/book?size=${size.slug}`}
                  className="btn-cta inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-8 py-4 rounded-full hover:bg-[#7cc142] transition-colors text-base shadow-lg"
                >
                  Book This Size
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="tel:8553740400"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-colors text-base"
                >
                  Call (855) 374-0400
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <Ruler className="h-6 w-6 text-[#0a0a0a] mx-auto mb-2" />
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Dimensions</p>
                  <p className="text-sm font-bold text-slate-900 mt-1">{size.dimensions.length}</p>
                  <p className="text-xs text-slate-500">{size.dimensions.width} &times; {size.dimensions.height}</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <Weight className="h-6 w-6 text-[#0a0a0a] mx-auto mb-2" />
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Weight</p>
                  <p className="text-sm font-bold text-slate-900 mt-1">{size.includedTons} tons</p>
                  <p className="text-xs text-slate-500">included</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <Calendar className="h-6 w-6 text-[#0a0a0a] mx-auto mb-2" />
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Rental</p>
                  <p className="text-sm font-bold text-slate-900 mt-1">{size.rentalDays} days</p>
                  <p className="text-xs text-slate-500">included</p>
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100">
                <p className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">Fits about</p>
                <div className="flex items-center gap-1">
                  {[...Array(size.pickupTruckLoads)].map((_, i) => (
                    <div key={i} className="h-3 flex-1 rounded-full bg-[#0a0a0a]" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 mt-2 font-semibold">{size.capacity}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Common projects for the {size.yards} yard</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {size.useCases.map((u) => (
              <li key={u} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <CheckCircle2 className="h-5 w-5 text-[#22c55e] mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-6">What you can&apos;t put in</h2>
          <p className="text-slate-600 mb-6">
            Some materials are illegal to landfill or require special handling. Keep these out and we&apos;ll haul away everything else:
          </p>
          <ul className="grid sm:grid-cols-2 gap-2">
            {PROHIBITED_ITEMS.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-500 mt-6">
            Not sure? Call us before you toss it &mdash; we&apos;d rather answer the question than deal with a landfill rejection.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Other sizes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/sizes/${o.slug}`}
                className="size-card block bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="flex items-baseline justify-between mb-2">
                  <p className="text-3xl font-extrabold text-[#0a0a0a]">{o.yards}</p>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">yard</p>
                </div>
                <p className="text-sm font-bold text-slate-900 mb-1">{o.name}</p>
                <p className="text-lg font-extrabold text-slate-900 mt-3">${o.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
