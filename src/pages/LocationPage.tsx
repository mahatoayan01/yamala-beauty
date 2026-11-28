import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
            Visit Our Parel Studio
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#131B2E] sm:text-5xl">
            Location &amp; Opening Hours
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#172033]/75 sm:text-base">
            Conveniently located on the ground floor of Kingston Towers in Abhyudaya Nagar, Parel,
            Mumbai.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Address & Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-[#131B2E]">Salon Address</h2>
              <p className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-[#172033]/80">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C94A74]" />
                <span>{salonInfo.address}</span>
              </p>
              <p className="mt-2 pl-8 text-xs text-[#172033]/60">
                Google Plus Code: <span className="font-semibold">{salonInfo.plusCode}</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3 pl-8">
                <a
                  href={salonInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E4D3A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#093628]"
                >
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`tel:${salonInfo.phonePrimaryTel}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#172033]/15 px-4 py-2 text-xs font-semibold text-[#131B2E] hover:border-[#0E4D3A]"
                >
                  <Phone className="h-3.5 w-3.5" /> {salonInfo.phonePrimary}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#0E4D3A]" />
                <h2 className="font-display text-2xl font-semibold text-[#131B2E]">Opening Hours</h2>
              </div>
              <ul className="mt-4 divide-y divide-[#172033]/8 text-xs sm:text-sm">
                {salonInfo.hours.map((row) => (
                  <li key={row.day} className="flex items-center justify-between py-2.5">
                    <span className="font-medium text-[#131B2E]">{row.day}</span>
                    <span
                      className={
                        row.closed
                          ? 'rounded-full bg-[#F9E8EE] px-2.5 py-0.5 text-xs font-semibold text-[#C94A74]'
                          : 'text-[#172033]/75'
                      }
                    >
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/book"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#131B2E] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#0E4D3A]"
              >
                Book an Appointment
              </Link>
            </div>

            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-[#F5EFE6]/70 p-6">
              <h3 className="font-display text-xl font-semibold text-[#131B2E]">
                Accessibility &amp; Amenities
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#172033]/80">
                {salonInfo.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E4D3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map & Storefront Photo */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#0E4D3A]/12 bg-white shadow-sm">
              <iframe
                title="Yamala Beauty Salon Parel Mumbai Location Map"
                src={salonInfo.googleMapsEmbedUrl}
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#0E4D3A]/10 bg-white p-2 shadow-xs">
                <img
                  src="/images/yamala-storefront-01.jpg"
                  alt="Yamala Beauty Salon exterior at Kingston Towers, Parel"
                  loading="lazy"
                  className="h-48 w-full rounded-xl object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#0E4D3A]/10 bg-white p-2 shadow-xs">
                <img
                  src="/images/yamala-logo-panel-01.jpg"
                  alt="Yamala Beauty Salon & Makeup Artist entrance door"
                  loading="lazy"
                  className="h-48 w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
