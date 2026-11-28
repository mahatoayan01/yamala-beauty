import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Plus, Search } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { serviceCategories, ServiceCategory, services } from '../data/salonData';

export const ServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { selectedServiceIds, toggleService, selectedServices } = useSalon();

  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
            Service Menu
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#131B2E] sm:text-5xl">
            Treatments &amp; Beauty Services
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#172033]/75 sm:text-base">
            Select any treatments below to add them to your appointment request. Your chosen
            services carry straight through to booking.
          </p>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#0E4D3A]/10 pb-6 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === 'All'
                  ? 'bg-[#0E4D3A] text-white'
                  : 'border border-[#172033]/15 bg-white text-[#172033]/75 hover:border-[#0E4D3A]'
              }`}
            >
              All ({services.length})
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-[#0E4D3A] text-white'
                    : 'border border-[#172033]/15 bg-white text-[#172033]/75 hover:border-[#0E4D3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#172033]/40" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search facial, laser, bridal..."
              className="w-full rounded-full border border-[#172033]/15 bg-white py-2.5 pr-4 pl-10 text-xs text-[#131B2E] outline-none focus:border-[#0E4D3A]"
            />
          </div>
        </div>

        {/* Selected Services Banner */}
        {selectedServices.length > 0 && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#131B2E] p-5 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C7963B]">
                Booking Selection ({selectedServices.length})
              </p>
              <p className="mt-1 text-sm text-white/85">
                {selectedServices.map((s) => s.name).join(' • ')}
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0E4D3A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#093628]"
            >
              Proceed to Booking <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#172033]/20 bg-white p-10 text-center">
            <p className="text-sm text-[#172033]/70">
              No services matched &ldquo;{searchTerm}&rdquo;. Try clearing your filter.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const isAdded = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#0E4D3A]/10 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-56 overflow-hidden bg-[#F5EFE6]">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#131B2E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {service.category}
                    </span>
                    {service.isSampleImage && (
                      <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#172033]">
                        Sample Image
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                      {service.name}
                    </h2>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#172033]/75 sm:text-sm">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#172033]/10 pt-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#172033]/65">
                        <Clock className="h-3.5 w-3.5 text-[#0E4D3A]" />
                        {service.duration}
                      </span>
                      <span className="font-semibold text-[#0E4D3A]">{service.price}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
                        isAdded
                          ? 'bg-[#C94A74] text-white'
                          : 'bg-[#0E4D3A] text-white hover:bg-[#093628]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" /> Added to Booking (Click to Remove)
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" /> Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
