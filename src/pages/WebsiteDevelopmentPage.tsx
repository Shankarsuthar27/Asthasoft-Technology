import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Globe,
  Layers,
  Layout,
  PhoneCall,
  Search,
  Sparkles,
} from 'lucide-react';
import { navigateTo } from '../utils/navigation';

interface WebsiteDevelopmentPageProps {
  onOpenScopingModal: (source?: string) => void;
  onOpenCallModal: (context?: string) => void;
}

const WEBSITE_PILLARS = [
  {
    icon: Layout,
    title: 'Responsive Website Design Built to Convert',
    description:
      'Custom website design crafted around your brand, clear user journeys, and mobile-first layouts. We focus on responsive web design, accessible navigation, and conversion-ready landing pages for business website design and modern website redesign services.',
    points: [
      'Mobile-ready responsive layouts across desktop, tablet, and phone',
      'Clear service hierarchy, trust proof, and accessible enquiry forms',
      'Custom UI systems instead of bloated generic templates',
    ],
  },
  {
    icon: Code2,
    title: 'Full-Stack Website Development for Speed & Scale',
    description:
      'Full-stack web development using modern frontend frameworks, clean APIs, and reliable databases. Whether you need a fast marketing site or custom web application development, we engineer maintainable code built for speed.',
    points: [
      'Clean React, Next.js, TypeScript, and Node.js / Python backends',
      'CRM, payment gateway, booking, and webhook integrations',
      'Structured codebases with repository access and documentation',
    ],
  },
  {
    icon: Search,
    title: 'SEO-Ready Architecture from Day One',
    description:
      'Every SEO-friendly website we build ships with semantic HTML, fast page loads, route-specific titles and meta descriptions, canonical tags, and prerendered or server-rendered HTML so search crawlers index every page cleanly.',
    points: [
      'Prerendered or SSR HTML with clean URLs and XML sitemap',
      'Structured data (Organization, Service, BreadcrumbList)',
      'Optimized assets and Core Web Vitals-conscious layout stability',
    ],
  },
  {
    icon: Layers,
    title: 'Industries & Custom Web Solutions We Build',
    description:
      'From affordable website design and development for growing SMEs to custom business website development, e-commerce website development, and multi-role client portals, we tailor each build for companies in India and worldwide.',
    points: [
      'Corporate & B2B service websites with lead-routing workflows',
      'E-commerce storefronts, booking engines, and hospitality portals',
      'Website development in India with transparent milestone delivery',
    ],
  },
];

const WEBSITE_FAQS = [
  {
    q: 'What is included in your website development and website design services?',
    a: 'Our web development services cover discovery, wireframing, custom website design, responsive frontend engineering, backend or CMS integration, technical SEO setup, QA testing, and production deployment.',
  },
  {
    q: 'Do you build both custom business websites and full-stack web applications?',
    a: 'Yes. We handle everything from fast corporate and business website design to custom web application development, customer portals, and e-commerce website development.',
  },
  {
    q: 'How do you make sure the website is SEO-friendly from day one?',
    a: 'We use semantic headings, unique route-level title tags and meta descriptions, canonical links, clean URLs, structured data, and static prerendering or SSR so search engines can read the full page without relying on client-side JavaScript.',
  },
  {
    q: 'Can you redesign an existing slow or outdated website?',
    a: 'Yes. Our modern website redesign services preserve your existing indexed URLs and redirects while upgrading visual design, mobile responsiveness, page speed, and lead-capture flows.',
  },
];

export const WebsiteDevelopmentPage: React.FC<WebsiteDevelopmentPageProps> = ({
  onOpenScopingModal,
  onOpenCallModal,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-body selection:bg-[#0066ff] selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden bg-gradient-to-b from-[#eef4ff] via-[#f8fafc] to-[#ffffff] border-b border-slate-200/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0066ff] text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>WEBSITE DEVELOPMENT &amp; WEB DESIGN IN INDIA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black tracking-tight text-slate-900 leading-[1.12]">
              Custom Website Development &amp; Website Design
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Asthasoft is a website development company and website design agency in India helping businesses
              launch fast, SEO-friendly websites and custom web applications. Whether you need responsive web
              design for lead generation, e-commerce website development, or a full-stack web portal, we build
              mobile-ready sites tailored to your workflows.
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Responsive website design built for desktop, tablet, and mobile</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Full-stack web development with CRM, payment, and CMS integrations</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>SEO-ready HTML, fast loading, and full source-code ownership</span>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenScopingModal('Website Development Hero')}
                className="px-8 py-4 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-base shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <span>Request a Free Website Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenCallModal('Website Development Discovery')}
                className="px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-base shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-[#0066ff]" />
                <span>Hire a Web Developer</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE PILLARS (H2 SECTIONS) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WEBSITE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-8 space-y-4 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2 pt-2 text-sm text-slate-700">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl bg-[#0c1222] text-white p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
                CONNECTED SERVICES
              </div>
              <p className="text-base sm:text-lg font-semibold text-white">
                Need custom backend software, ERP modules, or mobile apps alongside your website?
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/custom-software-development"
                onClick={(e) => handleRouteClick(e, '/custom-software-development')}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all"
              >
                Custom Software Development
              </a>
              <a
                href="/our-work"
                onClick={(e) => handleRouteClick(e, '/our-work')}
                className="px-5 py-2.5 rounded-xl border border-slate-600 hover:bg-slate-800 text-white text-sm font-semibold transition-all"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION */}
      <section className="py-16 sm:py-20 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">FAQ</div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Website Development &amp; Design Questions
            </h2>
          </div>

          <div className="space-y-3">
            {WEBSITE_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.q}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60"
                  >
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0066ff]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-16 bg-gradient-to-r from-[#003db3] via-[#0052cc] to-[#0066ff] text-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Globe className="w-10 h-10 mx-auto text-blue-200" />
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready to Launch or Redesign Your Website?
          </h2>
          <p className="text-blue-100 text-base max-w-2xl mx-auto">
            Share your goals, page count, and integration needs to receive a clear scope and estimate.
          </p>
          <button
            type="button"
            onClick={() => onOpenScopingModal('Website Development Bottom CTA')}
            className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-[#0066ff] font-bold text-base shadow-xl transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>Request a Project Scope &amp; Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
