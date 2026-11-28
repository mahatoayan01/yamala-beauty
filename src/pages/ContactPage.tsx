import React, { useState } from 'react';
import { Camera, CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { faqs, salonInfo } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Yamala Beauty Salon, I have a question about your services.',
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C94A74]">
            Get In Touch
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#131B2E] sm:text-5xl">
            Contact Yamala Beauty Salon
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#172033]/75 sm:text-base">
            Have a question about laser skin treatments, bridal makeup dates, or hair services?
            Call, message us on WhatsApp, or send a quick inquiry below.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                Direct Phone &amp; WhatsApp
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={`tel:${salonInfo.phonePrimaryTel}`}
                  className="flex items-center gap-3 rounded-2xl bg-[#F5EFE6] p-4 transition hover:bg-[#0E4D3A] hover:text-white"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-xs opacity-75">Primary Salon Number</p>
                    <p className="text-sm font-semibold">{salonInfo.phonePrimary}</p>
                  </div>
                </a>

                <a
                  href={`tel:${salonInfo.phoneSecondaryTel}`}
                  className="flex items-center gap-3 rounded-2xl bg-[#F5EFE6] p-4 transition hover:bg-[#131B2E] hover:text-white"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-xs opacity-75">Alternate Desk Number</p>
                    <p className="text-sm font-semibold">{salonInfo.phoneSecondary}</p>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-[#0E4D3A] p-4 text-white transition hover:bg-[#093628]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#C7963B]" />
                  <div>
                    <p className="text-xs text-white/75">Instant Chat</p>
                    <p className="text-sm font-semibold">{salonInfo.social.whatsappLabel}</p>
                  </div>
                </a>
              </div>

              <div className="mt-6 border-t border-[#172033]/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172033]/60">
                  Social &amp; Email Placeholders
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-[#172033]/75">
                  <Camera className="h-4 w-4 text-[#C94A74]" />
                  Instagram: {salonInfo.social.instagram}
                </p>
                <p className="mt-1.5 text-xs text-[#172033]/75">Email: {salonInfo.email}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-[#131B2E] p-6 text-white">
              <h3 className="font-display text-2xl font-semibold">Quick Answers</h3>
              <div className="mt-4 space-y-4">
                {faqs.slice(0, 3).map((faq) => (
                  <div key={faq.question}>
                    <p className="text-xs font-semibold text-[#C7963B]">{faq.question}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#0E4D3A]/12 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#131B2E]">
                Send an Inquiry (Demo Form)
              </h2>
              <p className="mt-1 text-xs text-[#172033]/65">
                Front-end demo form. For immediate booking, use WhatsApp or our Book Appointment
                page.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#0E4D3A]/20 bg-[#0E4D3A]/5 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0E4D3A]" />
                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#131B2E]">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="mt-2 text-xs text-[#172033]/75">
                    Your inquiry has been recorded in this demo preview. For fastest confirmation,
                    call {salonInfo.phonePrimary} or message on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full bg-[#0E4D3A] px-5 py-2 text-xs font-semibold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-3 text-sm outline-none focus:border-[#0E4D3A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98697 36661"
                      className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-3 text-sm outline-none focus:border-[#0E4D3A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#131B2E]">
                      Message or Service Question
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the skin, laser, bridal, or hair service you are looking for..."
                      className="w-full rounded-xl border border-[#172033]/15 bg-[#FCF9F4] px-4 py-3 text-sm outline-none focus:border-[#0E4D3A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E4D3A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#093628]"
                  >
                    <Send className="h-4 w-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
