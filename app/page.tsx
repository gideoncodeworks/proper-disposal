import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  Calendar,
  Truck,
  Package,
  Sparkles,
  MapPin,
  Star,
  DollarSign,
  BarChart3,
  MessageSquare,
  FileText,
  Handshake,
} from "lucide-react";
import { DUMPSTER_SIZES } from "@/lib/dumpster-sizes";
import DumpsterVisual from "@/components/DumpsterVisual";

const CLEVELAND_NEIGHBORHOODS = [
  "Ohio City", "Tremont", "Detroit-Shoreway", "Old Brooklyn", "Collinwood",
  "Buckeye-Shaker", "Slavic Village", "Edgewater", "Clark-Fulton", "Downtown",
  "West Park", "Kamm's Corners", "St. Clair-Superior", "Fairfax", "Hough",
  "University Circle", "Glenville", "Broadway-Slavic", "Kinsman", "Lee-Harvard",
];

const NEARBY_SUBURBS = [
  "Lakewood", "Parma", "Cleveland Heights", "Shaker Heights", "Strongsville",
  "Westlake", "Mentor", "Medina", "Brunswick", "Avon",
  "North Royalton", "Solon", "Beachwood", "Mayfield", "Warrensville",
  "Broadview Heights", "Olmsted Falls", "Rocky River", "Bay Village", "Fairview Park",
];

export default function HomePage() {
  const heroSize = DUMPSTER_SIZES[3]; // 30 yard for the hero visual

  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-6">
                <span className="h-2 w-2 rounded-full bg-[#7cc142] animate-soft-pulse" />
                <span className="text-white text-xs sm:text-sm font-semibold">Order by noon &middot; next-business-day drop</span>
              </div>

              <h1 id="direct-answer" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-6">
                Book your Cleveland
                <span className="block">roll-off in <span className="text-[#7cc142]">60 seconds.</span></span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed max-w-xl">
                Flat pricing on 10, 15, 20, 30, and 40 yard dumpsters. Family-owned, hauling Cleveland driveways and jobsites for 30 years.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  href="/book"
                  className="btn-cta inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#5da22a] transition-colors text-base shadow-lg"
                >
                  Order Online
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="tel:8553740400"
                  className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors text-base"
                >
                  <Phone className="h-5 w-5 text-[#7cc142]" />
                  <span>Or call <span className="text-[#7cc142]">(855) 374-0400</span></span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7cc142]" />
                  Family-owned since 1994
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7cc142]" />
                  5,000+ Cleveland drops / yr
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7cc142]" />
                  Driveway-safe boards
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute inset-0 bg-[#7cc142]/20 blur-3xl rounded-full" />
                <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                  <p className="text-xs uppercase tracking-widest text-[#7cc142] font-bold mb-2">Most popular size</p>
                  <div className="flex items-baseline justify-between mb-2">
                    <h2 className="text-3xl font-extrabold text-white">30 Yard</h2>
                    <p className="text-3xl font-extrabold text-[#7cc142]">${heroSize.price}</p>
                  </div>
                  <p className="text-slate-400 text-sm mb-6">{heroSize.tagline} &middot; 7 days included</p>

                  <DumpsterVisual size={heroSize} className="w-full h-40 mb-6" />

                  <Link
                    href={`/book?size=${heroSize.slug}`}
                    className="w-full flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-6 py-3.5 rounded-lg hover:bg-[#5da22a] transition-colors"
                  >
                    Book a 30 yard <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= TRUST STRIP ============================= */}
      <section className="bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { stat: "30 yr", label: "In business" },
              { stat: "5,000+", label: "Cleveland drops / year" },
              { stat: "70%+", label: "Diverted from landfill" },
              { stat: "4.8★", label: "Customer rating" },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">{s.stat}</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= SIZE GRID (BUDGET-DUMPSTER STEAL) ============================= */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">Sizes &amp; Pricing</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
              Five sizes. One flat price each.
            </h2>
            <p className="text-slate-600 text-lg">
              Real proportions to scale. See what you&apos;re getting before you book.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DUMPSTER_SIZES.map((s) => (
              <Link
                key={s.slug}
                href={`/book?size=${s.slug}`}
                className="size-card group block bg-[#f7f7f5] hover:bg-white rounded-2xl p-6 border border-slate-100"
              >
                <div className="flex items-baseline justify-between mb-3">
                  <p className="text-4xl font-extrabold text-black leading-none">{s.yards}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">yard</p>
                </div>

                <div className="bg-white rounded-lg py-4 flex items-end justify-center h-32 mb-4 border border-slate-100">
                  <DumpsterVisual size={s} className="w-full h-full" />
                </div>

                <p className="text-xs text-slate-500 mb-1">{s.dimensions.length} &times; {s.dimensions.width} &times; {s.dimensions.height}</p>
                <p className="text-sm font-semibold text-slate-700 mb-3">{s.tagline}</p>

                <div className="pt-3 border-t border-slate-200">
                  <p className="text-2xl font-extrabold text-black">${s.price}</p>
                  <p className="text-xs text-slate-500">7 days &middot; {s.includedTons} tons included</p>
                </div>

                <p className="mt-4 text-sm font-bold text-[#7cc142] group-hover:text-[#5da22a] inline-flex items-center gap-1">
                  Book this size <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/sizes"
              className="inline-flex items-center gap-2 text-slate-700 font-semibold hover:text-black transition-all"
            >
              Compare all 5 sizes in detail <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= HOW IT WORKS (4 STEPS) ============================= */}
      <section className="py-16 lg:py-20 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
              Book to bin in four steps.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: 1, icon: Package, title: "Pick your size", body: "Choose from 10, 15, 20, 30, or 40 yards based on your project." },
              { num: 2, icon: Calendar, title: "Pick your date", body: "Order by noon for next-business-day delivery across Greater Cleveland." },
              { num: 3, icon: Truck, title: "We drop &amp; place", body: "Boards down to protect your driveway. We place it exactly where you want." },
              { num: 4, icon: Sparkles, title: "Fill &amp; text pickup", body: "Text us when you&apos;re done. We haul it away within 24 hours." },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="relative inline-flex mb-4">
                  <div className="h-20 w-20 rounded-full bg-black flex items-center justify-center">
                    <step.icon className="h-9 w-9 text-[#7cc142]" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-[#7cc142] text-black text-sm font-extrabold flex items-center justify-center border-2 border-white">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-black mb-2" dangerouslySetInnerHTML={{ __html: step.title }} />
                <p className="text-sm text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: step.body }} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/book"
              className="btn-cta inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#5da22a] transition-colors"
            >
              Start your order <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= CLEVELAND NEIGHBORHOODS (LOCAL MOAT) ============================= */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">Serving All of Greater Cleveland</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4">
                Every Cleveland zip. Every east-side and west-side suburb.
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We&apos;re a Cleveland shop. Our drivers know your neighborhood &mdash; the tight urban lots in Ohio City, the long ranch driveways in Mentor, the HOA rules in Beachwood. National haulers subcontract; we don&apos;t.
              </p>
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 text-[#7cc142] font-bold hover:text-[#5da22a] transition-all"
              >
                Full service area list <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Cleveland neighborhoods</p>
                <div className="flex flex-wrap gap-2">
                  {CLEVELAND_NEIGHBORHOODS.map((n) => (
                    <span key={n} className="inline-flex items-center gap-1.5 bg-black text-white px-3 py-1.5 rounded-md text-sm font-semibold">
                      <MapPin className="h-3 w-3 text-[#7cc142]" />
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Nearby suburbs</p>
                <div className="flex flex-wrap gap-2">
                  {NEARBY_SUBURBS.map((n) => (
                    <span key={n} className="inline-flex items-center gap-1.5 bg-[#f7f7f5] border border-slate-200 text-black px-3 py-1.5 rounded-md text-sm font-semibold">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= FULL SERVICE CATALOG ============================= */}
      <section className="py-16 lg:py-20 bg-[#f7f7f5] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">Full Waste &amp; Recycling Catalog</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
              Roll-offs are just the start.
            </h2>
            <p className="text-slate-600 text-lg">
              Three decades of Midwest waste management &mdash; ecommerce roll-offs are new; everything else is what we&apos;ve been doing since 1994.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/book"
              className="group block bg-white border-2 border-[#7cc142] rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <Image src="/images/icon-onetime.png" alt="" width={56} height={56} className="h-12 w-12 mb-4" />
              <p className="text-[10px] text-[#7cc142] font-bold uppercase tracking-widest mb-1.5">Book online &middot; 10-40 yd</p>
              <h3 className="text-lg font-extrabold text-black mb-2">Temporary Roll-Off Dumpsters</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Inexpensive temporary containers for bulk-item disposal, unit clear-outs, construction, and demolition. Flat pricing, book in two minutes.
              </p>
              <p className="text-sm font-bold text-[#7cc142] flex items-center gap-1 group-hover:gap-2 transition-all">
                Book online <ArrowRight className="h-3.5 w-3.5" />
              </p>
            </Link>

            {[
              {
                icon: "/images/icon-tracking.png",
                tag: "Recurring service",
                title: "Permanent Waste Removal",
                body: "We analyze your current service, optimize where appropriate, and provide an all-inclusive quote for recurring commercial waste pickup.",
              },
              {
                icon: "/images/icon-recycling.png",
                tag: "All streams",
                title: "Recycling Solutions",
                body: "Pallets, cardboard, paper, scrap metal, e-waste, and universal waste (light bulbs, ballasts, batteries). 70%+ diversion rate.",
              },
              {
                icon: "/images/icon-hazwaste.png",
                tag: "Fully documented",
                title: "Hazardous &amp; E-Waste",
                body: "Liquid, solid, and universal hazardous waste plus e-waste, hard-drive destruction, and battery disposal. Manifests and certificates provided.",
              },
              {
                icon: "/images/icon-biohazard.png",
                tag: "Cradle-to-grave",
                title: "Certified Medical Waste",
                body: "Sharps, biohazard, chemotherapy, pharmaceutical, and RCRA waste. E.P.A.-licensed trucks and facilities. Incineration certificates for every pickup.",
              },
              {
                icon: "/images/icon-restaurant.png",
                tag: "Multi-location",
                title: "Restaurants &amp; Property Mgmt",
                body: "Multi-location waste management for restaurants, portfolios, and manufacturers. Our Cost-Saver Analysis Program benchmarks and finds savings.",
              },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100">
                <Image src={s.icon} alt="" width={56} height={56} className="h-12 w-12 mb-4" />
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1.5">{s.tag}</p>
                <h3 className="text-lg font-extrabold text-black mb-2" dangerouslySetInnerHTML={{ __html: s.title }} />
                <p className="text-sm text-slate-600 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: s.body }} />
                <a href="tel:8553740400" className="text-sm font-bold text-black hover:text-[#7cc142] inline-flex items-center gap-1 transition-colors">
                  Get a quote <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= 5-PILLAR PROMISES ============================= */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">Why Proper Disposal</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
              Skip the large, impersonal firms.
            </h2>
            <p className="text-slate-600 text-lg">
              Five promises we&apos;ve kept for 30 years.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: DollarSign, label: "Low-Cost Services", sub: "Independent, so we shop suppliers to keep your costs down." },
              { icon: BarChart3, label: "Proactive Analysis", sub: "Cost, yardage, and recycling reports on request." },
              { icon: MessageSquare, label: "Frequent Communication", sub: "Email, text, and phone. Property managers get quick answers." },
              { icon: Handshake, label: "Flexible Agreements", sub: "Customized to your needs. More control than the big competitors offer." },
              { icon: FileText, label: "Straightforward Billing", sub: "Simple, easy-to-read invoices. Your AP department will thank you." },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="h-14 w-14 rounded-2xl bg-[#7cc142]/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-7 w-7 text-[#7cc142]" />
                </div>
                <p className="font-extrabold text-black text-sm mb-1.5">{item.label}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= TESTIMONIALS ============================= */}
      <section className="py-16 lg:py-20 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#7cc142] font-bold text-sm uppercase tracking-widest mb-2">Real Customers</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
              Three decades. Every industry.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "William S.",
                role: "IT Professional &middot; Technology",
                tag: "e-Recycling",
                body: "E-recycling is a great way to protect your assets and, at the same time, reduce the quantity of materials entering the landfills.",
              },
              {
                name: "Sean D.",
                role: "Manufacturer &middot; Industrial Waste",
                tag: "Manufacturing",
                body: "Using a professional organization to handle manufacturing waste provides a means to dispose of material in an efficient manner.",
              },
              {
                name: "Angela C.",
                role: "Food Service &middot; Restaurant Owner",
                tag: "Restaurant",
                body: "Operating a restaurant six days a week generates a substantial amount of refuse. Using a professional disposal company makes the process run more smoothly.",
              },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 text-[#7cc142] fill-[#7cc142]" />
                    ))}
                  </div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#7cc142] bg-[#7cc142]/10 px-2 py-1 rounded-full">
                    {t.tag}
                  </span>
                </div>
                <p className="text-slate-800 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: `&ldquo;${t.body}&rdquo;` }} />
                <div className="pt-4 border-t border-slate-200">
                  <p className="font-bold text-black text-sm" dangerouslySetInnerHTML={{ __html: t.name }} />
                  <p className="text-xs text-slate-500" dangerouslySetInnerHTML={{ __html: t.role }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= FINAL CTA ============================= */}
      <section className="hero-gradient relative overflow-hidden py-16 lg:py-24">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Ready to book?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
            Order by noon and we&apos;ll have a roll-off in your driveway tomorrow. Two minutes online &mdash; no phone tag.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book"
              className="btn-cta inline-flex items-center justify-center gap-2 bg-[#7cc142] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#5da22a] transition-colors shadow-lg"
            >
              Order Online <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="tel:8553740400"
              className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Phone className="h-5 w-5 text-[#7cc142]" />
              <span>Or call <span className="text-[#7cc142]">(855) 374-0400</span></span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
