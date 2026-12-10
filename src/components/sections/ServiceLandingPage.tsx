import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ServiceFeature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

interface ServiceLandingPageProps {
  badge: string;
  h1: React.ReactNode;
  description: string;
  features: ServiceFeature[];
  solutionTitle: string;
  solutionDescription: string;
  capabilities: ServiceFeature[];
  process: Array<{ title: string; description: string }>;
  faqs: ServiceFaq[];
  visual: 'hotel' | 'car';
  onOpenScopingModal: (source?: string) => void;
  onOpenCallModal: (context?: string) => void;
}

const HotelDashboard = () => (
  <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-blue-500/10">
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">AsthaPMS</p>
          <p className="text-sm font-bold text-slate-900">Property Operations</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
          Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[
          ['Occupancy', '82%'],
          ['Arrivals', '24'],
          ['Revenue', '₹4.8L'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-[9px] font-semibold text-slate-400">{label}</p>
            <p className="mt-1 text-sm font-black text-slate-900">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[0.7fr_1.3fr] gap-3 px-3 pb-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[10px] font-bold text-slate-700">Room status</p>
          <div className="mt-3 space-y-2">
            {['Available', 'Occupied', 'Cleaning'].map((status, index) => (
              <div key={status} className="flex items-center justify-between text-[9px] text-slate-500">
                <span>{status}</span>
                <span className={`h-2 w-2 rounded-full ${['bg-emerald-500', 'bg-blue-500', 'bg-amber-500'][index]}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[10px] font-bold text-slate-700">Today&apos;s bookings</p>
          <div className="mt-3 space-y-2">
            {['Deluxe Suite', 'Garden Room', 'Family Villa'].map((room, index) => (
              <div key={room} className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-2">
                <span className="text-[9px] font-semibold text-slate-600">{room}</span>
                <span className="text-[9px] text-slate-400">{['12:30', '14:00', '16:15'][index]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CarRentalDashboard = () => (
  <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-blue-500/10">
    <img
      src="/works/car-rental-dashboard.png"
      alt="Custom car rental fleet operations dashboard"
      className="h-[340px] w-full rounded-2xl border border-slate-200 object-cover object-left-top"
    />
  </div>
);

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  badge,
  h1,
  description,
  features,
  solutionTitle,
  solutionDescription,
  capabilities,
  process,
  faqs,
  visual,
  onOpenScopingModal,
  onOpenCallModal,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-body selection:bg-[#0066ff] selection:text-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#eef5ff] via-[#f8fbff] to-white pb-16 pt-8 md:pb-24 md:pt-14">
        <div className="pointer-events-none absolute right-1/4 top-0 h-[500px] w-[500px] rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0066ff] sm:text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{badge}</span>
              </div>
              <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-[54px]">
                {h1}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0066ff]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{feature.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onOpenScopingModal(`${badge} Hero`)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#0066ff] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-[#0052cc]"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCallModal(`${badge} Discovery`)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 shadow-sm transition-all hover:bg-slate-50"
                >
                  <PhoneCall className="h-4 w-4 text-[#0066ff]" />
                  Schedule a Rapid Call
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              {visual === 'hotel' ? <HotelDashboard /> : <CarRentalDashboard />}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-7">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-5 px-4 text-xs font-bold text-slate-600 sm:gap-10 sm:text-sm">
          {['CMMI Level 5', 'ISO 27001 Security', '100% IP Ownership', 'Agile Delivery'].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066ff]">Purpose-built platform</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{solutionTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{solutionDescription}</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <div key={capability.title} className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 transition-shadow hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0066ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{capability.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{capability.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0c1222] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-400">Delivery roadmap</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">From discovery to a production-ready platform</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                We align requirements, workflows, integrations, and operating controls before engineering begins.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {process.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="text-xs font-black text-blue-400">0{index + 1}</span>
                  <h3 className="mt-3 font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-3 text-sm text-slate-500">Key questions about scope, implementation, and ownership.</p>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0066ff] py-14 text-white">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-100 lg:justify-start">
              <ShieldCheck className="h-4 w-4" />
              NDA-ready engagement
            </div>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Build your next operational platform with Asthasoft.</h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenScopingModal(`${badge} Bottom CTA`)}
            className="flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0066ff] shadow-lg"
          >
            <Check className="h-4 w-4" />
            Request a Free Estimate
          </button>
        </div>
      </section>
    </div>
  );
};

