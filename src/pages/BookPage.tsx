import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  CreditCard,
  Plus,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import {
  BookingRecord,
  services as allServices,
  teamMembers,
  timeSlots,
} from '../data/salonData';

export const BookPage: React.FC = () => {
  const {
    selectedServices,
    selectedServiceIds,
    toggleService,
    removeService,
    clearSelectedServices,
    addBooking,
  } = useSalon();

  const [date, setDate] = useState('2026-11-29');
  const [timeSlot, setTimeSlot] = useState(timeSlots[1]);
  const [stylist, setStylist] = useState('Any Available Specialist');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Pay at Salon' | 'Demo Online Payment'>(
    'Pay at Salon',
  );
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const isMonday = date ? new Date(`${date}T00:00:00`).getDay() === 1 : false;

  const numericTotal = selectedServices.reduce((sum, s) => sum + (s.priceNumeric ?? 0), 0);
  const hasUnpriced = selectedServices.some((s) => s.priceNumeric === null);
  const totalEstimateLabel =
    selectedServices.length === 0
      ? 'No services selected'
      : numericTotal > 0 && !hasUnpriced
        ? `₹${numericTotal.toLocaleString('en-IN')}+`
        : numericTotal > 0
          ? `₹${numericTotal.toLocaleString('en-IN')}+ (plus salon quote items)`
          : 'Quote at Salon';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0 || !customerName.trim() || !phone.trim()) return;

    const record = addBooking({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'Not provided',
      services: selectedServices.map((s) => s.name),
      date,
      timeSlot,
      stylist,
      totalEstimate: totalEstimateLabel,
      paymentMethod,
      paymentStatus: paymentMethod === 'Demo Online Payment' ? 'Demo Paid' : 'Due at Salon',
      notes: notes.trim() || undefined,
    });

    setConfirmedBooking(record);
    clearSelectedServices();
  };

  if (confirmedBooking) {
    return (
      <div className="py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#0E4D3A]/20 bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#0E4D3A]" />
            <span className="mt-4 inline-block rounded-full bg-[#F9E8EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C94A74]">
              Appointment Request Saved (Demo)
            </span>
            <h1 className="font-display mt-3 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
              Thank You, {confirmedBooking.customerName}!
            </h1>
            <p className="mt-2 text-sm text-[#172033]/75">
              Booking Reference: <strong>{confirmedBooking.id}</strong>
            </p>

            <div className="mt-6 space-y-2 rounded-2xl bg-[#FCF9F4] p-5 text-left text-xs sm:text-sm">
              <p>
                <strong>Services:</strong> {confirmedBooking.services.join(', ')}
              </p>
              <p>
                <strong>Date &amp; Time:</strong> {confirmedBooking.date} at{' '}
                {confirmedBooking.timeSlot}
              </p>
              <p>
                <strong>Stylist Preference:</strong> {confirmedBooking.stylist}
              </p>
              <p>
                <strong>Payment Mode:</strong> {confirmedBooking.paymentMethod} (
                {confirmedBooking.paymentStatus})
              </p>
              <p>
                <strong>Estimated Total:</strong> {confirmedBooking.totalEstimate}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/services"
                className="rounded-full bg-[#0E4D3A] px-6 py-2.5 text-xs font-semibold text-white"
              >
                Browse More Services
              </Link>
              <Link
                to="/owner/login"
                className="rounded-full border border-[#172033]/15 px-6 py-2.5 text-xs font-semibold text-[#131B2E]"
              >
                View in Owner Demo Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
            Appointment &amp; Demo Checkout
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#131B2E] sm:text-5xl">
            Book Your Visit
          </h1>
          <p className="mt-3 text-sm text-[#172033]/75">
            Choose your treatments, preferred date, time slot, and specialist. Online payment is a{' '}
            <strong>DEMO ONLY</strong> preview with no real charges.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Services */}
            <section className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                  1. Selected Services ({selectedServices.length})
                </h2>
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#0E4D3A] hover:underline"
                >
                  Open full menu →
                </Link>
              </div>

              {selectedServices.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-[#0E4D3A]/25 bg-[#FCF9F4] p-5 text-center">
                  <p className="text-xs text-[#172033]/75">
                    No services selected yet. Quick-add below or browse the Services page:
                  </p>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-[#172033]/8">
                  {selectedServices.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3 py-3">
                      <div>
                        <p className="text-sm font-semibold text-[#131B2E]">{s.name}</p>
                        <p className="text-xs text-[#172033]/65">
                          {s.duration} • {s.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeService(s.id)}
                        className="rounded-full p-1.5 text-[#C94A74] hover:bg-[#F9E8EE]"
                        aria-label={`Remove ${s.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* Quick-add pills */}
              <div className="mt-4 border-t border-[#172033]/8 pt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#172033]/55">
                  Quick Add / Toggle Services
                </p>
                <div className="flex flex-wrap gap-2">
                  {allServices.map((s) => {
                    const active = selectedServiceIds.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleService(s.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'bg-[#0E4D3A] text-white'
                            : 'border border-[#172033]/15 bg-[#FCF9F4] text-[#172033]/80 hover:border-[#0E4D3A]'
                        }`}
                      >
                        {!active && <Plus className="h-3 w-3" />}
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Step 2: Date, Time & Stylist */}
            <section className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                2. Date, Time Slot &amp; Specialist
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#131B2E]">
                    <Calendar className="h-3.5 w-3.5 text-[#0E4D3A]" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  />
                  {isMonday && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#C94A74]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Note: Yamala Beauty Salon is closed on Mondays.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#131B2E]">
                    <UserCheck className="h-3.5 w-3.5 text-[#0E4D3A]" />
                    Preferred Specialist
                  </label>
                  <select
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  >
                    <option value="Any Available Specialist">Any Available Specialist</option>
                    {teamMembers.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} — {m.role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold text-[#131B2E]">Select Time Slot</p>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        timeSlot === slot
                          ? 'bg-[#131B2E] text-white'
                          : 'border border-[#172033]/15 bg-[#FCF9F4] text-[#172033]/80 hover:border-[#0E4D3A]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Step 3: Customer Details */}
            <section className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                3. Your Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98697 36661"
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                    Notes (Skin concern, bridal date, etc.)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any specific request for Samiksha or Penny?"
                    className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Summary & Demo Checkout */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#0E4D3A]/15 bg-[#131B2E] p-6 text-white shadow-lg">
              <h2 className="font-display text-2xl font-semibold">Booking Summary</h2>
              <div className="mt-4 space-y-2.5 border-b border-white/10 pb-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/65">Selected Services</span>
                  <span className="font-semibold">{selectedServices.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Date</span>
                  <span className="font-semibold">{date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Time Slot</span>
                  <span className="font-semibold">{timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Specialist</span>
                  <span className="font-semibold">{stylist}</span>
                </div>
                <div className="flex justify-between pt-2 text-sm">
                  <span className="text-white/80">Estimated Total</span>
                  <span className="font-semibold text-[#C7963B]">{totalEstimateLabel}</span>
                </div>
              </div>

              {/* Payment Mode */}
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C7963B]">
                  <CreditCard className="h-3.5 w-3.5" />
                  Payment Preference (Demo Only)
                </p>
                <div className="mt-3 space-y-2">
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-3 text-xs">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'Pay at Salon'}
                      onChange={() => setPaymentMethod('Pay at Salon')}
                      className="mt-0.5 accent-[#0E4D3A]"
                    />
                    <span>
                      <strong className="block text-white">Pay at Salon</strong>
                      <span className="text-white/65">
                        Pay via GPay, NFC, Card or Cash at Yamala Beauty Salon.
                      </span>
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-3 text-xs">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'Demo Online Payment'}
                      onChange={() => setPaymentMethod('Demo Online Payment')}
                      className="mt-0.5 accent-[#C94A74]"
                    />
                    <span>
                      <strong className="block text-white">
                        Online Payment (DEMO ONLY)
                      </strong>
                      <span className="text-white/65">
                        Simulated checkout preview only — no real money is charged.
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={selectedServices.length === 0}
                className="mt-6 w-full rounded-full bg-[#0E4D3A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#093628] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {selectedServices.length === 0
                  ? 'Select at least 1 service to book'
                  : 'Confirm Demo Booking'}
              </button>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
