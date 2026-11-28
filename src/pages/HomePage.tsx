import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Camera,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import {
  faqs,
  galleryItems,
  googleReviews,
  instagramPosts,
  packagesAndOffers,
  salonInfo,
  services,
  teamMembers,
} from '../data/salonData';

export const HomePage: React.FC = () => {
  const { selectedServiceIds, toggleService } = useSalon();
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const popularServices = services.filter((s) => s.popular).slice(0, 4);
  const galleryCategories = ['All', 'Skin Results', 'Bridal Work', 'Laser Studio', 'Salon Space'];
  const filteredGallery =
    galleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === galleryFilter);

  return (
    <div>
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="relative overflow-hidden border-b border-[#0E4D3A]/10 bg-[#FCF9F4] pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Subtle decorative ambient blobs */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C94A74]/8 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#0E4D3A]/8 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Copy */}
          <div className="animate-fade-up space-y-7 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#0E4D3A]/20 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#0E4D3A] shadow-xs">
              <Star className="h-3.5 w-3.5 fill-[#C7963B] text-[#C7963B]" />
              <span>
                {salonInfo.rating}★ ({salonInfo.reviewCount} Google Reviews)
              </span>
              <span className="text-[#172033]/30">•</span>
              <span>Women-Owned • Parel, Mumbai</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-tight text-[#131B2E] sm:text-5xl lg:text-6xl">
              Clinical Skin Care &amp;{' '}
              <span className="italic text-[#0E4D3A]">Bridal Artistry</span> in Parel
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#172033]/75 sm:text-lg">
              Welcome to <strong>{salonInfo.brandSubtitle}</strong>. From medical-grade laser skin
              rejuvenation and Sothys facials to traditional Maharashtrian bridal makeup and
              everyday hair care — personalized attention with proven results.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E4D3A] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#093628]"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4 text-[#C7963B]" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#131B2E]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#131B2E] transition hover:border-[#0E4D3A] hover:text-[#0E4D3A]"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#172033]/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C94A74]" />
                Kingston Towers, Abhyudaya Nagar, Parel
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0E4D3A]" />
                Tue–Sun 11 AM–8 PM (Mon Closed)
              </span>
            </div>
          </div>

          {/* Right Asymmetric Real-Photo Collage */}
          <div className="animate-fade-up-delay relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-t-[140px] rounded-b-3xl border border-[#0E4D3A]/10 bg-white p-2 shadow-xl">
                <img
                  src="/images/yamala-bridal-makeup-01.jpg"
                  alt="Maharashtrian bridal makeup by Yamala Beauty Salon in Parel"
                  className="h-[340px] w-full rounded-t-[132px] rounded-b-2xl object-cover sm:h-[420px]"
                />
              </div>
              <div className="col-span-5 flex flex-col justify-between gap-4 pt-8">
                <div className="overflow-hidden rounded-2xl border border-[#0E4D3A]/10 bg-white p-1.5 shadow-lg">
                  <img
                    src="/images/yamala-laser-machine-01.jpg"
                    alt="Clinical laser skin rejuvenation equipment at Yamala Beauty Salon"
                    className="h-40 w-full rounded-xl object-cover sm:h-48"
                  />
                </div>
                <div className="rounded-2xl bg-[#131B2E] p-4 text-white shadow-lg">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C7963B]">
                    Skin &amp; Laser Studio
                  </p>
                  <p className="mt-1 font-display text-lg leading-snug font-medium">
                    Laser Rejuvenation, PICO Q-Switch &amp; Sothys Facials
                  </p>
                  <Link
                    to="/services"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#F9E8EE] hover:underline"
                  >
                    View all treatments →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & AMENITIES STRIP */}
      <section className="bg-[#131B2E] py-6 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#C7963B]" />
            <div>
              <p className="text-xs font-semibold">Women-Owned Studio</p>
              <p className="text-[11px] text-white/65">Personal care by Samiksha &amp; team</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 shrink-0 text-[#C94A74]" />
            <div>
              <p className="text-xs font-semibold">Clinical Laser Tech</p>
              <p className="text-[11px] text-white/65">Q-Switch Nd:YAG &amp; Diode Laser</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 shrink-0 text-[#C7963B]" />
            <div>
              <p className="text-xs font-semibold">4.8★ Google Rated</p>
              <p className="text-[11px] text-white/65">113 verified local client reviews</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Check className="h-5 w-5 shrink-0 text-[#4ADE80]" />
            <div>
              <p className="text-xs font-semibold">GPay, Cards &amp; Accessible</p>
              <p className="text-[11px] text-white/65">Free Wi-Fi • Wheelchair accessible</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE SALON */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#0E4D3A]/10 bg-white p-2 shadow-md">
              <img
                src="/images/yamala-salon-interior-01.jpg"
                alt="Interior styling stations and mirrors at Yamala Beauty Salon"
                loading="lazy"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#0E4D3A]/10 bg-white p-2 shadow-md">
              <img
                src="/images/yamala-storefront-01.jpg"
                alt="Yamala Beauty Salon storefront at Kingston Towers, Parel"
                loading="lazy"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
              About Yamala Beauty Salon
            </p>
            <h2 className="font-display text-3xl leading-tight font-semibold text-[#131B2E] sm:text-4xl">
              A trusted Parel destination for{' '}
              <span className="italic text-[#0E4D3A]">targeted skin solutions</span> &amp; bridal
              care
            </h2>
            <p className="text-sm leading-relaxed text-[#172033]/75 sm:text-base">
              Located in Kingston Towers at Abhyudaya Nagar, Parel, Yamala Beauty Salon combines
              warm neighborhood hospitality with advanced dermatological aesthetics. Clients visit us
              for everything from everyday eyebrow shaping and haircuts to specialized acne,
              pigmentation, Sothys/Phytomer facials, and laser skin rejuvenation.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-[#0E4D3A]/10 bg-[#F5EFE6] p-4">
                <p className="font-display text-3xl font-bold text-[#0E4D3A]">4.8★</p>
                <p className="mt-1 text-xs text-[#172033]/75">
                  Across 113 Google Maps reviews in Parel, Mumbai
                </p>
              </div>
              <div className="rounded-2xl border border-[#0E4D3A]/10 bg-[#F9E8EE]/70 p-4">
                <p className="font-display text-3xl font-bold text-[#C94A74]">100%</p>
                <p className="mt-1 text-xs text-[#172033]/75">
                  Women-owned, hygienic, inclusive &amp; appointment-ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR SERVICES PREVIEW */}
      <section className="border-y border-[#0E4D3A]/10 bg-[#F5EFE6]/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E4D3A]">
                Signature Menu
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
                Most Requested Treatments
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D3A] hover:underline"
            >
              Browse full service menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularServices.map((service) => {
              const isAdded = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#0E4D3A]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-52 overflow-hidden bg-[#F5EFE6]">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#131B2E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                      {service.category}
                    </span>
                    {service.isSampleImage && (
                      <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#172033]">
                        Sample Image
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-semibold text-[#131B2E]">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#172033]/70">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#172033]/10 pt-3 text-xs">
                      <span className="font-medium text-[#172033]/60">{service.duration}</span>
                      <span className="font-semibold text-[#0E4D3A]">{service.price}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                        isAdded
                          ? 'bg-[#C94A74] text-white'
                          : 'bg-[#0E4D3A]/10 text-[#0E4D3A] hover:bg-[#0E4D3A] hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Added to Booking
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PACKAGES & OFFERS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
              Curated Rituals
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
              Bridal, Occasion &amp; Skin Packages
            </h2>
            <p className="mt-3 text-sm text-[#172033]/70">
              Tailored packages designed around your event date or skin goals. Prices marked
              &ldquo;Add price here&rdquo; can be customized in{' '}
              <code className="rounded bg-[#F5EFE6] px-1.5 py-0.5 text-xs">
                src/data/salonData.ts
              </code>
              .
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packagesAndOffers.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-7 shadow-sm ${
                  idx === 1
                    ? 'border-[#0E4D3A] bg-[#131B2E] text-white'
                    : 'border-[#0E4D3A]/15 bg-white text-[#131B2E]'
                }`}
              >
                <span
                  className={`inline-block w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                    idx === 1
                      ? 'bg-[#C7963B]/20 text-[#C7963B]'
                      : 'bg-[#F9E8EE] text-[#C94A74]'
                  }`}
                >
                  {pkg.category}
                </span>
                <h3 className="font-display mt-4 text-2xl font-semibold">{pkg.title}</h3>
                <p
                  className={`mt-1.5 text-xs ${
                    idx === 1 ? 'text-white/70' : 'text-[#172033]/70'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div className="my-5 border-y border-current/10 py-4">
                  <p className="font-display text-2xl font-bold">{pkg.price}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      idx === 1 ? 'text-white/65' : 'text-[#172033]/60'
                    }`}
                  >
                    {pkg.duration}
                  </p>
                </div>

                <ul className="flex-1 space-y-2.5 text-xs">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          idx === 1 ? 'text-[#C7963B]' : 'text-[#0E4D3A]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/book"
                  className={`mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-semibold transition ${
                    idx === 1
                      ? 'bg-[#0E4D3A] text-white hover:bg-[#093628]'
                      : 'bg-[#131B2E] text-white hover:bg-[#0E4D3A]'
                  }`}
                >
                  Inquire &amp; Book Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER / WORK GALLERY */}
      <section className="border-t border-[#0E4D3A]/10 bg-[#F5EFE6]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E4D3A]">
                Real Salon Gallery
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
                Before &amp; After Results, Bridal &amp; Studio
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    galleryFilter === cat
                      ? 'bg-[#0E4D3A] text-white'
                      : 'border border-[#172033]/15 bg-white text-[#172033]/75 hover:border-[#0E4D3A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-[#0E4D3A]/10 bg-white shadow-sm"
              >
                <div className="relative h-64 overflow-hidden bg-[#131B2E]/5">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#131B2E]">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-[#131B2E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#172033]/70">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET THE TEAM */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
              Our Specialists
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
              Meet the Team Behind Yamala
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className={`rounded-3xl border p-6 ${
                  member.isPlaceholder
                    ? 'border-dashed border-[#0E4D3A]/30 bg-[#FCF9F4]'
                    : 'border-[#0E4D3A]/10 bg-white shadow-sm'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-2xl font-bold ${
                      member.isPlaceholder
                        ? 'bg-[#F5EFE6] text-[#172033]/50'
                        : 'bg-[#0E4D3A] text-white'
                    }`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#131B2E]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#C94A74]">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#0E4D3A]">{member.specialty}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#172033]/75">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REAL GOOGLE REVIEWS */}
      <section className="bg-[#131B2E] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7963B]">
                Verified Client Voices
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
                4.8★ Rated Across 113 Google Reviews
              </h2>
            </div>
            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#C7963B] hover:underline"
            >
              Read all reviews on Google Maps →
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {googleReviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#C7963B] text-[#C7963B]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-white/50">{review.timeAgo}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/85">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <p className="text-xs font-semibold text-white">{review.author}</p>
                  <p className="mt-0.5 text-[11px] text-[#C7963B]">{review.serviceTag}</p>
                  {review.priceHint && (
                    <p className="mt-0.5 text-[11px] text-white/60">
                      Reported price: {review.priceHint}
                    </p>
                  )}
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM SHOWCASE SECTION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
                Social Moments
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#131B2E]">
                Follow Our Studio Updates
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#172033]/15 bg-white px-4 py-2 text-xs font-medium text-[#172033]/80">
              <Camera className="h-4 w-4 text-[#C94A74]" />
              {salonInfo.social.instagram}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="group relative overflow-hidden rounded-2xl border border-[#0E4D3A]/10 bg-white shadow-xs"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60"
                />
                <div className="bg-gradient-to-t from-[#131B2E]/85 via-[#131B2E]/20 to-transparent p-3.5 text-white absolute inset-x-0 bottom-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C7963B]">
                    {post.tag}
                  </span>
                  <p className="text-xs font-medium">{post.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="border-t border-[#0E4D3A]/10 bg-[#F5EFE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E4D3A]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#131B2E] sm:text-4xl">
              Before Your Visit
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#0E4D3A]/12 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#131B2E]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0E4D3A] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#172033]/5 px-5 py-4 text-xs leading-relaxed text-[#172033]/75 sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
