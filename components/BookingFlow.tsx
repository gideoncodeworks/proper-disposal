"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Truck,
  Calendar,
  MapPin,
  User,
  CreditCard,
  Lock,
  Sparkles,
} from "lucide-react";
import { DUMPSTER_SIZES, getSizeBySlug, type DumpsterSize } from "@/lib/dumpster-sizes";

type Step = "size" | "date" | "address" | "contact" | "review" | "success";

const STEPS: { id: Step; label: string; icon: typeof Truck }[] = [
  { id: "size", label: "Size", icon: Truck },
  { id: "date", label: "Date", icon: Calendar },
  { id: "address", label: "Delivery", icon: MapPin },
  { id: "contact", label: "Contact", icon: User },
  { id: "review", label: "Payment", icon: CreditCard },
];

function todayPlus(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function formatFriendlyDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function BookingFlow() {
  const searchParams = useSearchParams();
  const preselectedSize = searchParams.get("size");

  const [step, setStep] = useState<Step>("size");
  const [selectedSize, setSelectedSize] = useState<DumpsterSize | null>(
    preselectedSize ? getSizeBySlug(preselectedSize) ?? null : null,
  );
  const [deliveryDate, setDeliveryDate] = useState<string>(todayPlus(1));
  const [duration, setDuration] = useState<number>(7);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    zip: "",
    placementNotes: "",
  });
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [payment, setPayment] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  useEffect(() => {
    if (preselectedSize && !selectedSize) {
      const found = getSizeBySlug(preselectedSize);
      if (found) setSelectedSize(found);
    }
  }, [preselectedSize, selectedSize]);

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const extraDays = Math.max(0, duration - (selectedSize?.rentalDays ?? 7));
  const extraDayCost = selectedSize ? extraDays * selectedSize.extraDayFee : 0;
  const subtotal = (selectedSize?.price ?? 0) + extraDayCost;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const canAdvance = (): boolean => {
    switch (step) {
      case "size":
        return selectedSize !== null;
      case "date":
        return deliveryDate !== "" && duration >= 1;
      case "address":
        return address.street.trim() !== "" && address.city.trim() !== "" && /^\d{5}$/.test(address.zip);
      case "contact":
        return (
          contact.firstName.trim() !== "" &&
          contact.lastName.trim() !== "" &&
          /^\S+@\S+\.\S+$/.test(contact.email) &&
          contact.phone.replace(/\D/g, "").length >= 10
        );
      case "review":
        return (
          payment.cardName.trim() !== "" &&
          payment.cardNumber.replace(/\s/g, "").length >= 15 &&
          /^\d{2}\/\d{2}$/.test(payment.expiry) &&
          /^\d{3,4}$/.test(payment.cvc)
        );
      default:
        return false;
    }
  };

  const goNext = () => {
    if (step === "size") setStep("date");
    else if (step === "date") setStep("address");
    else if (step === "address") setStep("contact");
    else if (step === "contact") setStep("review");
    else if (step === "review") setStep("success");
  };

  const goBack = () => {
    if (step === "date") setStep("size");
    else if (step === "address") setStep("date");
    else if (step === "contact") setStep("address");
    else if (step === "review") setStep("contact");
  };

  if (step === "success") {
    return <SuccessScreen contact={contact} selectedSize={selectedSize!} deliveryDate={deliveryDate} address={address} total={total} />;
  }

  return (
    <>
      {/* Progress steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {STEPS.map((s, i) => {
            const isActive = i === stepIndex;
            const isDone = i < stepIndex;
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                      isActive ? "step-active" : isDone ? "step-complete" : "step-pending"
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                  </div>
                  <span className={`text-xs font-semibold hidden sm:block ${isActive ? "text-[#0a0a0a]" : "text-slate-500"}`}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded-full transition-all ${isDone ? "bg-[#22c55e]" : "bg-slate-200"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8">
            {step === "size" && <SizeStep selected={selectedSize} onSelect={setSelectedSize} />}
            {step === "date" && (
              <DateStep
                deliveryDate={deliveryDate}
                duration={duration}
                selectedSize={selectedSize!}
                onDate={setDeliveryDate}
                onDuration={setDuration}
              />
            )}
            {step === "address" && <AddressStep address={address} onChange={setAddress} />}
            {step === "contact" && <ContactStep contact={contact} onChange={setContact} />}
            {step === "review" && <ReviewStep payment={payment} onPayment={setPayment} />}

            <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
              {step !== "size" ? (
                <button
                  onClick={goBack}
                  className="inline-flex items-center gap-2 text-slate-600 font-semibold hover:text-slate-900 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <div />
              )}
              <button
                onClick={goNext}
                disabled={!canAdvance()}
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1f1f1f] transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                {step === "review" ? (
                  <>
                    <Lock className="h-4 w-4" />
                    Pay ${total.toFixed(2)}
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Order summary sidebar */}
        <div>
          <OrderSummary
            selectedSize={selectedSize}
            duration={duration}
            deliveryDate={deliveryDate}
            address={address}
            extraDays={extraDays}
            extraDayCost={extraDayCost}
            subtotal={subtotal}
            tax={tax}
            total={total}
          />
        </div>
      </div>
    </>
  );
}

/* ============================================================ */
/* STEP: SIZE                                                   */
/* ============================================================ */
function SizeStep({
  selected,
  onSelect,
}: {
  selected: DumpsterSize | null;
  onSelect: (s: DumpsterSize) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Pick your size</h2>
      <p className="text-slate-600 mb-6">Each size includes 7-day rental and delivery within our service area.</p>

      <div className="grid gap-3">
        {DUMPSTER_SIZES.map((s) => {
          const isSelected = selected?.slug === s.slug;
          return (
            <button
              key={s.slug}
              onClick={() => onSelect(s)}
              className={`text-left p-5 rounded-xl border-2 transition-all ${
                isSelected
                  ? "border-[#0a0a0a] bg-[#0a0a0a]/5"
                  : "border-slate-200 hover:border-[#0a0a0a]/50 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div
                    className={`h-14 w-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isSelected ? "bg-[#0a0a0a] text-white" : "bg-slate-100 text-[#0a0a0a]"
                    }`}
                  >
                    <span className="text-xl font-extrabold">{s.yards}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900">{s.name}</h3>
                      {isSelected && <CheckCircle2 className="h-4 w-4 text-[#0a0a0a]" />}
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{s.tagline}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                      <span>{s.dimensions.length} &times; {s.dimensions.width} &times; {s.dimensions.height}</span>
                      <span>&middot;</span>
                      <span>{s.capacity}</span>
                      <span>&middot;</span>
                      <span>{s.includedTons} tons included</span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-2xl font-extrabold text-[#0a0a0a]">${s.price}</p>
                  <p className="text-xs text-slate-400">7 days</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================ */
/* STEP: DATE                                                   */
/* ============================================================ */
function DateStep({
  deliveryDate,
  duration,
  selectedSize,
  onDate,
  onDuration,
}: {
  deliveryDate: string;
  duration: number;
  selectedSize: DumpsterSize;
  onDate: (d: string) => void;
  onDuration: (n: number) => void;
}) {
  const minDate = todayPlus(0);

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">When do you need it?</h2>
      <p className="text-slate-600 mb-6">
        Order by 10am for same-day delivery. Otherwise, pick any weekday within the next 30 days.
      </p>

      <div className="space-y-6">
        <div>
          <label htmlFor="deliveryDate" className="block text-sm font-bold text-slate-700 mb-2">
            Delivery date
          </label>
          <input
            type="date"
            id="deliveryDate"
            value={deliveryDate}
            min={minDate}
            onChange={(e) => onDate(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 font-semibold"
          />
          {deliveryDate && (
            <p className="text-xs text-slate-500 mt-2">
              We&apos;ll drop off on <span className="font-semibold text-[#0a0a0a]">{formatFriendlyDate(deliveryDate)}</span>.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-3">How long do you need it?</label>
          <div className="grid grid-cols-4 gap-2">
            {[3, 7, 14, 30].map((d) => (
              <button
                key={d}
                onClick={() => onDuration(d)}
                className={`p-3 rounded-xl border-2 font-semibold text-sm transition-all ${
                  duration === d
                    ? "border-[#0a0a0a] bg-[#0a0a0a]/5 text-[#0a0a0a]"
                    : "border-slate-200 text-slate-600 hover:border-[#0a0a0a]/50"
                }`}
              >
                {d} days
              </button>
            ))}
          </div>
          {duration > selectedSize.rentalDays && (
            <div className="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
              <strong>Heads up:</strong> 7 days come with the base rate. Each extra day is
              ${selectedSize.extraDayFee} &mdash; that adds
              ${(duration - selectedSize.rentalDays) * selectedSize.extraDayFee} to your total.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/* STEP: ADDRESS                                                */
/* ============================================================ */
function AddressStep({
  address,
  onChange,
}: {
  address: { street: string; city: string; zip: string; placementNotes: string };
  onChange: (a: typeof address) => void;
}) {
  const update = (k: keyof typeof address, v: string) => onChange({ ...address, [k]: v });

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Where should we drop it?</h2>
      <p className="text-slate-600 mb-6">
        Give us the delivery address. If there&apos;s a specific spot you want the dumpster placed, let us know in the notes.
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="street" className="block text-sm font-bold text-slate-700 mb-2">Street address</label>
          <input
            type="text"
            id="street"
            value={address.street}
            onChange={(e) => update("street", e.target.value)}
            placeholder="123 Main St"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-bold text-slate-700 mb-2">City</label>
            <input
              type="text"
              id="city"
              value={address.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="Cleveland"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label htmlFor="zip" className="block text-sm font-bold text-slate-700 mb-2">ZIP code</label>
            <input
              type="text"
              id="zip"
              value={address.zip}
              onChange={(e) => update("zip", e.target.value.replace(/\D/g, "").slice(0, 5))}
              placeholder="44113"
              inputMode="numeric"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl"
            />
          </div>
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-bold text-slate-700 mb-2">
            Placement notes <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id="notes"
            value={address.placementNotes}
            onChange={(e) => update("placementNotes", e.target.value)}
            placeholder="e.g. Place on left side of driveway, dog in yard call before, gravel driveway&hellip;"
            rows={3}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl resize-none"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/* STEP: CONTACT                                                */
/* ============================================================ */
function ContactStep({
  contact,
  onChange,
}: {
  contact: { firstName: string; lastName: string; email: string; phone: string };
  onChange: (c: typeof contact) => void;
}) {
  const update = (k: keyof typeof contact, v: string) => onChange({ ...contact, [k]: v });

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Who&apos;s the order for?</h2>
      <p className="text-slate-600 mb-6">
        We&apos;ll email you a confirmation and text you a delivery window the day before drop-off.
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-bold text-slate-700 mb-2">First name</label>
            <input
              type="text"
              id="firstName"
              value={contact.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-bold text-slate-700 mb-2">Last name</label>
            <input
              type="text"
              id="lastName"
              value={contact.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl"
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email</label>
          <input
            type="email"
            id="email"
            value={contact.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">Phone</label>
          <input
            type="tel"
            id="phone"
            value={contact.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="(216) 555-1234"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/* STEP: REVIEW (Payment)                                       */
/* ============================================================ */
function ReviewStep({
  payment,
  onPayment,
}: {
  payment: { cardName: string; cardNumber: string; expiry: string; cvc: string };
  onPayment: (p: typeof payment) => void;
}) {
  const update = (k: keyof typeof payment, v: string) => onPayment({ ...payment, [k]: v });

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <h2 className="text-2xl font-extrabold text-slate-900">Payment</h2>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
          <Lock className="h-3 w-3" /> Secure checkout
        </span>
      </div>
      <p className="text-slate-600 mb-6">
        Your card is charged today. Delivery is guaranteed for the date you picked or we refund in full.
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="cardName" className="block text-sm font-bold text-slate-700 mb-2">Name on card</label>
          <input
            type="text"
            id="cardName"
            value={payment.cardName}
            onChange={(e) => update("cardName", e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label htmlFor="cardNumber" className="block text-sm font-bold text-slate-700 mb-2">Card number</label>
          <input
            type="text"
            id="cardNumber"
            value={payment.cardNumber}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
              const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
              update("cardNumber", formatted);
            }}
            placeholder="1234 5678 9012 3456"
            inputMode="numeric"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl font-mono"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiry" className="block text-sm font-bold text-slate-700 mb-2">Expiry (MM/YY)</label>
            <input
              type="text"
              id="expiry"
              value={payment.expiry}
              onChange={(e) => {
                let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                update("expiry", v);
              }}
              placeholder="12/28"
              inputMode="numeric"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl font-mono"
            />
          </div>
          <div>
            <label htmlFor="cvc" className="block text-sm font-bold text-slate-700 mb-2">CVC</label>
            <input
              type="text"
              id="cvc"
              value={payment.cvc}
              onChange={(e) => update("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="123"
              inputMode="numeric"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl font-mono"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <Lock className="h-4 w-4 text-slate-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-600 leading-relaxed">
            Payments are processed by Stripe with 256-bit encryption. Proper Disposal never sees or stores your full card number.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/* SUCCESS                                                      */
/* ============================================================ */
function SuccessScreen({
  contact,
  selectedSize,
  deliveryDate,
  address,
  total,
}: {
  contact: { firstName: string; lastName: string; email: string; phone: string };
  selectedSize: DumpsterSize;
  deliveryDate: string;
  address: { street: string; city: string; zip: string; placementNotes: string };
  total: number;
}) {
  const orderId = `PD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return (
    <div className="max-w-2xl mx-auto text-center py-10">
      <div className="inline-flex h-20 w-20 rounded-full bg-[#22c55e]/10 items-center justify-center mb-6">
        <Sparkles className="h-10 w-10 text-[#22c55e]" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-3">You&apos;re booked, {contact.firstName}!</h1>
      <p className="text-slate-600 text-lg mb-8">
        We just charged your card <strong>${total.toFixed(2)}</strong> and locked in your delivery.
      </p>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-left mb-6">
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Order</p>
            <p className="text-lg font-extrabold text-slate-900 font-mono">{orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Confirmation sent to</p>
            <p className="text-sm font-semibold text-slate-700">{contact.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Truck className="h-5 w-5 text-[#0a0a0a] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Dumpster</p>
              <p className="text-sm font-semibold text-slate-900">{selectedSize.name}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-[#0a0a0a] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Delivery date</p>
              <p className="text-sm font-semibold text-slate-900">{formatFriendlyDate(deliveryDate)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[#0a0a0a] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</p>
              <p className="text-sm font-semibold text-slate-900">
                {address.street}<br />
                {address.city}, OH {address.zip}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0a0a0a]/5 rounded-xl p-6 text-left">
        <p className="font-bold text-[#0a0a0a] mb-2">What happens next</p>
        <ol className="text-sm text-slate-700 space-y-2">
          <li><strong>1.</strong> You&apos;ll get a confirmation email in the next 5 minutes.</li>
          <li><strong>2.</strong> The day before delivery, we&apos;ll text you a 2-hour arrival window.</li>
          <li><strong>3.</strong> On delivery day, we drop boards, place the dumpster, and roll out. Fill it up.</li>
          <li><strong>4.</strong> Text us when it&apos;s ready for pickup — we&apos;ll swing back within 24 hours.</li>
        </ol>
      </div>

      <p className="text-xs text-slate-400 mt-8">
        Questions? Reply to your confirmation email or call (855) 374-0400.
      </p>
    </div>
  );
}

/* ============================================================ */
/* ORDER SUMMARY                                                */
/* ============================================================ */
function OrderSummary({
  selectedSize,
  duration,
  deliveryDate,
  address,
  extraDays,
  extraDayCost,
  subtotal,
  tax,
  total,
}: {
  selectedSize: DumpsterSize | null;
  duration: number;
  deliveryDate: string;
  address: { street: string; city: string; zip: string; placementNotes: string };
  extraDays: number;
  extraDayCost: number;
  subtotal: number;
  tax: number;
  total: number;
}) {
  return (
    <div className="lg:sticky lg:top-24 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-[#0a0a0a] mb-4">Your Order</p>

      {selectedSize ? (
        <>
          <div className="pb-4 mb-4 border-b border-slate-100">
            <p className="font-bold text-slate-900">{selectedSize.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">{selectedSize.tagline}</p>
          </div>

          <div className="space-y-3 pb-4 mb-4 border-b border-slate-100 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Base rental ({selectedSize.rentalDays} days)</span>
              <span className="text-slate-900 font-semibold">${selectedSize.price.toFixed(2)}</span>
            </div>
            {extraDays > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>+{extraDays} extra day{extraDays !== 1 ? "s" : ""} &times; ${selectedSize.extraDayFee}</span>
                <span className="text-slate-900 font-semibold">${extraDayCost.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Delivery &amp; pickup</span>
              <span className="text-slate-900 font-semibold">Included</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>{selectedSize.includedTons} tons of disposal</span>
              <span className="text-slate-900 font-semibold">Included</span>
            </div>
          </div>

          <div className="space-y-2 pb-4 mb-4 border-b border-slate-100 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="text-slate-900 font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Cuyahoga County tax (8%)</span>
              <span className="text-slate-900 font-semibold">${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline mb-4">
            <span className="text-slate-900 font-bold">Total</span>
            <span className="text-3xl font-extrabold text-[#0a0a0a]">${total.toFixed(2)}</span>
          </div>

          {deliveryDate && (
            <div className="pt-4 border-t border-slate-100 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Delivery</p>
              <p className="text-slate-700 font-semibold">{formatFriendlyDate(deliveryDate)}</p>
              <p className="text-slate-500 text-xs mt-0.5">{duration} day rental</p>
              {address.city && (
                <p className="text-slate-500 text-xs mt-2">
                  {address.street ? `${address.street}, ` : ""}{address.city} {address.zip}
                </p>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-slate-500 py-8 text-center">Pick a size to see your total.</p>
      )}
    </div>
  );
}
