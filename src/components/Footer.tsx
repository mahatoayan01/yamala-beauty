import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Star } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#131B2E] pb-24 pt-16 text-white/85 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4D3A] text-white">
                <span className="font-display text-xl font-bold italic">Y</span>
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#C94A74]" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {salonInfo.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-[#C7963B]">
                  Skin • Laser • Bridal
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {salonInfo.brandSubtitle}. A women-owned beauty parlour and clinical skin & laser
              studio in Abhyudaya Nagar, Parel, Mumbai.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white">
              <Star className="h-3.5 w-3.5 fill-[#C7963B] text-[#C7963B]" />
              <span>
                {salonInfo.rating} ({salonInfo.reviewCount} Google Reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C7963B]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  Services & Treatments
                </Link>
              </li>
              <li>
                <Link to="/book" className="transition hover:text-white">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="transition hover:text-white">
                  Location & Hours
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/owner/login" className="text-white/60 transition hover:text-white">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C7963B]">
              Salon Hours
            </h4>
            <ul className="space-y-1.5 text-xs text-white/75">
              {salonInfo.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span className="font-medium text-white/90">{h.day}</span>
                  <span className={h.closed ? 'text-[#C94A74]' : 'text-right'}>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-3 text-sm">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C7963B]">
              Visit Us in Parel
            </h4>
            <p className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C94A74]" />
              <span>{salonInfo.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-white">
              <Phone className="h-4 w-4 shrink-0 text-[#0E4D3A]" />
              <a href={`tel:${salonInfo.phonePrimaryTel}`} className="hover:underline">
                {salonInfo.phonePrimary}
              </a>
            </p>
            <p className="text-xs text-white/60">
              Alt: {salonInfo.phoneSecondary} • Plus Code: {salonInfo.plusCode}
            </p>
            <div className="pt-2">
              <a
                href={salonInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C7963B] hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Yamala Beauty Salon, Parel, Mumbai.</p>
          <p>Demo website — editable via src/data/salonData.ts</p>
        </div>
      </div>
    </footer>
  );
};
