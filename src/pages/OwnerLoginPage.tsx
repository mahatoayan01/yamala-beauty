import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Lock, ShieldAlert } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { ownerDemoCredentials } from '../data/salonData';

export const OwnerLoginPage: React.FC = () => {
  const { loginOwner, isOwnerLoggedIn } = useSalon();
  const navigate = useNavigate();

  const [email, setEmail] = useState(ownerDemoCredentials.email);
  const [passcode, setPasscode] = useState(ownerDemoCredentials.passcode);
  const [error, setError] = useState('');

  if (isOwnerLoggedIn) {
    navigate('/owner/dashboard', { replace: true });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginOwner(email, passcode);
    if (ok) {
      navigate('/owner/dashboard');
    } else {
      setError('Invalid demo credentials. Use the demo email and passcode shown below.');
    }
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-3xl border border-[#0E4D3A]/15 bg-white p-8 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0E4D3A]/10 text-[#0E4D3A]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display mt-4 text-center text-3xl font-semibold text-[#131B2E]">
            Owner Portal Login
          </h1>
          <p className="mt-1 text-center text-xs text-[#172033]/65">
            Front-end demo portal for Yamala Beauty Salon management.
          </p>

          <div className="mt-5 rounded-2xl border border-[#C7963B]/30 bg-[#FCF9F4] p-4 text-xs text-[#172033]/80">
            <p className="flex items-center gap-1.5 font-semibold text-[#131B2E]">
              <KeyRound className="h-3.5 w-3.5 text-[#C7963B]" />
              Demo Login Credentials
            </p>
            <p className="mt-1.5">
              Email: <code className="font-semibold">{ownerDemoCredentials.email}</code>
            </p>
            <p className="mt-0.5">
              Passcode: <code className="font-semibold">{ownerDemoCredentials.passcode}</code>
            </p>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F9E8EE] p-3 text-xs text-[#C94A74]">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                Owner Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-2.5 text-sm outline-none focus:border-[#0E4D3A]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#0E4D3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#093628]"
            >
              Sign In to Demo Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
