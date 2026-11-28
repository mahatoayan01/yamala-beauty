import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarHeart, Lock, Menu, Sparkles, X } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { salonInfo } from '../data/salonData';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerLoggedIn } = useSalon();

  return (
    <header className="sticky top-0 z-40 border-b border-[#0E4D3A]/10 bg-[#FCF9F4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Mark inspired by Yamala's green Y & lotus emblem */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4D3A] text-white shadow-sm transition-transform group-hover:scale-105">
            <span className="font-display text-xl font-bold italic tracking-tight">Y</span>
            <span
              className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#FCF9F4] bg-[#C94A74]"
              aria-hidden="true"
            />
          </div>
          <div>
            <span className="font-display block text-xl font-semibold leading-none tracking-tight text-[#131B2E]">
              {salonInfo.name}
            </span>
            <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.18em] text-[#0E4D3A]">
              Parel • Mumbai
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0E4D3A] underline decoration-[#C7963B] decoration-2 underline-offset-8'
                    : 'text-[#172033]/75 hover:text-[#0E4D3A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#172033]/15 px-3.5 py-2 text-xs font-medium text-[#172033]/80 transition hover:border-[#0E4D3A]/40 hover:text-[#0E4D3A]"
          >
            <Lock className="h-3.5 w-3.5" />
            {isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Login'}
          </Link>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E4D3A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#093628]"
          >
            <CalendarHeart className="h-4 w-4 text-[#C7963B]" />
            Book Now
            {selectedServices.length > 0 && (
              <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C94A74] px-1.5 text-[11px] font-bold text-white">
                {selectedServices.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#172033]/15 p-2 text-[#172033] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0E4D3A]/10 bg-[#FCF9F4] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#0E4D3A]/10 text-[#0E4D3A]'
                      : 'text-[#172033]/80 hover:bg-[#F5EFE6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-between rounded-xl bg-[#0E4D3A] px-4 py-3 text-sm font-semibold text-white"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#C7963B]" />
                Book Appointment
              </span>
              {selectedServices.length > 0 && (
                <span className="rounded-full bg-[#C94A74] px-2 py-0.5 text-xs">
                  {selectedServices.length} selected
                </span>
              )}
            </Link>
            <Link
              to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl border border-[#172033]/15 px-4 py-2.5 text-sm font-medium text-[#172033]/80"
            >
              <Lock className="h-4 w-4" />
              {isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Login'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
