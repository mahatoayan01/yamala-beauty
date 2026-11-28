import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, IndianRupee, LogOut, Sparkles, Users } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { BookingStatus } from '../data/salonData';

const statusStyles: Record<BookingStatus, string> = {
  Pending: 'bg-[#FEF3C7] text-[#92400E]',
  Confirmed: 'bg-[#D1FAE5] text-[#065F46]',
  Completed: 'bg-[#E0E7FF] text-[#1E40AF]',
  Cancelled: 'bg-[#FCE7F3] text-[#9D174D]',
};

export const OwnerDashboardPage: React.FC = () => {
  const { isOwnerLoggedIn, logoutOwner, bookings, updateBookingStatus } = useSalon();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');

  useEffect(() => {
    if (!isOwnerLoggedIn) {
      navigate('/owner/login', { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  if (!isOwnerLoggedIn) return null;

  const todayStr = '2026-11-28';
  const todaysBookings = bookings.filter((b) => b.date === todayStr);
  const filteredBookings =
    statusFilter === 'All' ? bookings : bookings.filter((b) => b.status === statusFilter);

  const demoPaidCount = bookings.filter((b) => b.paymentStatus === 'Demo Paid').length;

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#0E4D3A]/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9E8EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C94A74]">
              <Sparkles className="h-3 w-3" /> Sample Demo Data • Front-End Only
            </span>
            <h1 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
              Yamala Owner Dashboard
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              logoutOwner();
              navigate('/owner/login');
            }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#172033]/15 bg-white px-4 py-2 text-xs font-semibold text-[#131B2E] hover:border-[#C94A74] hover:text-[#C94A74]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#172033]/65">Today&apos;s Appointments</p>
              <CalendarCheck className="h-4 w-4 text-[#0E4D3A]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#131B2E]">
              {todaysBookings.length}
            </p>
            <p className="mt-1 text-[11px] text-[#172033]/55">Sample schedule for {todayStr}</p>
          </div>

          <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#172033]/65">Total Demo Bookings</p>
              <Users className="h-4 w-4 text-[#C94A74]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#131B2E]">
              {bookings.length}
            </p>
            <p className="mt-1 text-[11px] text-[#172033]/55">Includes new bookings from /book</p>
          </div>

          <div className="rounded-3xl border border-[#0E4D3A]/12 bg-[#131B2E] p-5 text-white shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-white/75">Today&apos;s Revenue (Sample)</p>
              <IndianRupee className="h-4 w-4 text-[#C7963B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-white">₹2,500+</p>
            <p className="mt-1 text-[11px] text-white/60">Sample demo metric only</p>
          </div>

          <div className="rounded-3xl border border-[#0E4D3A]/12 bg-[#0E4D3A] p-5 text-white shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-white/80">Demo Online Payments</p>
              <IndianRupee className="h-4 w-4 text-[#C7963B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-white">{demoPaidCount}</p>
            <p className="mt-1 text-[11px] text-white/70">Simulated payment records</p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
            Bookings &amp; Payment History
          </h2>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-[#0E4D3A] text-white'
                    : 'border border-[#172033]/15 bg-white text-[#172033]/75'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings Table */}
        <div className="mt-5 overflow-x-auto rounded-3xl border border-[#0E4D3A]/12 bg-white shadow-xs">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-[#172033]/10 bg-[#FCF9F4] text-[11px] uppercase tracking-wider text-[#172033]/65">
              <tr>
                <th className="px-5 py-3.5">Ref</th>
                <th className="px-5 py-3.5">Client</th>
                <th className="px-5 py-3.5">Services</th>
                <th className="px-5 py-3.5">Date &amp; Slot</th>
                <th className="px-5 py-3.5">Stylist</th>
                <th className="px-5 py-3.5">Payment</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#172033]/8">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-[#FCF9F4]/60">
                  <td className="px-5 py-4 font-semibold text-[#131B2E]">
                    {booking.id}
                    {booking.isSampleData && (
                      <span className="mt-0.5 block text-[10px] font-normal text-[#172033]/50">
                        Sample
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#131B2E]">{booking.customerName}</p>
                    <p className="text-[11px] text-[#172033]/60">{booking.phone}</p>
                  </td>
                  <td className="max-w-xs px-5 py-4 text-[#172033]/80">
                    {booking.services.join(', ')}
                  </td>
                  <td className="px-5 py-4 text-[#172033]/80">
                    <span className="block font-medium">{booking.date}</span>
                    <span className="text-[11px] text-[#172033]/60">{booking.timeSlot}</span>
                  </td>
                  <td className="px-5 py-4 text-[#172033]/80">{booking.stylist}</td>
                  <td className="px-5 py-4">
                    <span className="block font-medium text-[#131B2E]">
                      {booking.totalEstimate}
                    </span>
                    <span className="text-[11px] text-[#172033]/60">
                      {booking.paymentMethod} ({booking.paymentStatus})
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        updateBookingStatus(booking.id, e.target.value as BookingStatus)
                      }
                      aria-label={`Change status for ${booking.id}`}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold outline-none ${
                        statusStyles[booking.status]
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
