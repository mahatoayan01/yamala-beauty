import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, MessageCircle, Phone } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { salonInfo } from '../data/salonData';

export const FloatingActions: React.FC = () => {
  const { selectedServices } = useSalon();
  const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Yamala Beauty Salon, I would like to inquire about booking an appointment.',
  )}`;

  return (
    <>
      {/* Floating WhatsApp & Call buttons */}
      <div className="fixed right-4 bottom-20 z-40 flex flex-col gap-2.5 md:bottom-6 md:right-6">
        <a
          href={`tel:${salonInfo.phonePrimaryTel}`}
          aria-label={`Call ${salonInfo.name}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#131B2E] text-white shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#0E4D3A]"
          title={`Call ${salonInfo.phonePrimary}`}
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0E4D3A] text-white shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#093628]"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Sticky Mobile "Book Now" Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0E4D3A]/15 bg-[#FCF9F4]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#131B2E]">
              {selectedServices.length > 0
                ? `${selectedServices.length} service${selectedServices.length > 1 ? 's' : ''} selected`
                : 'Appointments Recommended'}
            </p>
            <p className="truncate text-[11px] text-[#172033]/65">
              Parel, Mumbai • Tue–Sun 11 AM–8 PM
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0E4D3A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            <CalendarHeart className="h-4 w-4 text-[#C7963B]" />
            Book Now
          </Link>
        </div>
      </div>
    </>
  );
};
