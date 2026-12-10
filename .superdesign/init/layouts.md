# Shared Layout Components

### `src/App.tsx`

```tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopGlobalBar } from './components/navigation/TopGlobalBar';
import { MainHeader } from './components/navigation/MainHeader';
import { MobileDrawer } from './components/navigation/MobileDrawer';

import { Hero } from './components/sections/Hero';
import { SocialProofBar } from './components/sections/SocialProofBar';
import { CapabilitiesGrid } from './components/sections/CapabilitiesGrid';
import { EngineeringProcessSection } from './components/sections/EngineeringProcessSection';
import { IndustriesAppSolutionsSection } from './components/sections/IndustriesAppSolutionsSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { TestimonialsShowcase } from './components/sections/TestimonialsShowcase';
import { SubBrandsShowcase } from './components/sections/SubBrandsShowcase';
import { ServicesDirectorySection } from './components/sections/ServicesDirectorySection';
import { Footer } from './components/sections/Footer';
import { CustomSoftwareDevelopmentPage } from './pages/CustomSoftwareDevelopmentPage';
import { MobileAppDevelopmentPage } from './pages/MobileAppDevelopmentPage';
import { HotelPmsSoftwareDevelopmentPage } from './pages/HotelPmsSoftwareDevelopmentPage';
import { CarRentalSoftwareDevelopmentPage } from './pages/CarRentalSoftwareDevelopmentPage';
import { ContactPage } from './pages/ContactPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { applySeo } from './utils/seo';
// import { PageEntranceAnimation } from './components/ui/PageEntranceAnimation';

// Conversion Funnels
import { GlobalScopingModal } from './components/funnels/GlobalScopingModal';
import { PersistentEnquiryDrawer } from './components/funnels/PersistentEnquiryDrawer';
import { ContextualCallModal } from './components/funnels/ContextualCallModal';
import { StickyMobileContactBar } from './components/funnels/StickyMobileContactBar';

export function App() {
  const [isScopingModalOpen, setIsScopingModalOpen] = useState(false);
  const [scopingSource, setScopingSource] = useState('Portal Exploration');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [callContext, setCallContext] = useState('General Consultation');

  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname.replace(/\/$/, '') || '/';
    }
    return '/';
  });

  React.useEffect(() => {
    // Disable automatic browser scroll restoration so page transitions always start cleanly at top
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handleLocationChange = () => {
      const p = window.location.pathname.replace(/\/$/, '') || '/';
      setCurrentPath(p);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('app-navigate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('app-navigate', handleLocationChange);
    };
  }, []);

  // Guarantee scroll to top whenever currentPath changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(rafId);
  }, [currentPath]);

  const handleOpenScopingModal = (source: string = 'General Portal CTA') => {
    setScopingSource(source);
    setIsScopingModalOpen(true);
  };

  const handleOpenCallModal = (context: string = 'Rapid 30-Min Call') => {
    setCallContext(context);
    setIsCallModalOpen(true);
  };

  const isCustomSoftwarePage = currentPath === '/custom-software-development';
  const isMobileAppPage = currentPath === '/mobile-app-development-company';
  const isHotelPmsPage = currentPath === '/hotel-pms-software-development';
  const isCarRentalPage = currentPath === '/car-rental-software-development';
  const isContactPage = currentPath === '/contact';
  const isOurWorkPage = currentPath === '/our-work';

  const buildServiceSchema = (
    name: string,
    description: string,
    path: string,
    faqs: Array<{ question: string; answer: string }>,
    application?: { name: string; applicationCategory: string }
  ) => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `https://www.asthasoftindia.com${path}#service`,
        name,
        description,
        url: `https://www.asthasoftindia.com${path}`,
        provider: {
          '@id': 'https://www.asthasoftindia.com/#organization',
        },
        areaServed: 'Worldwide',
        serviceType: name,
      },
      {
        '@type': 'FAQPage',
        '@id': `https://www.asthasoftindia.com${path}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      ...(application
        ? [{
            '@type': 'SoftwareApplication',
            '@id': `https://www.asthasoftindia.com${path}#software`,
            name: application.name,
            applicationCategory: application.applicationCategory,
            operatingSystem: 'Web, iOS, Android',
            description,
            provider: {
              '@id': 'https://www.asthasoftindia.com/#organization',
            },
          }]
        : []),
    ],
  });

  React.useEffect(() => {
    let title = 'Custom Software & Mobile App Development | Asthasoft';
    let description = 'Asthasoft is a CMMI Level 5 custom software and mobile app development company in India. Build AI, FinTech, Cloud, Hotel PMS and Car Rental solutions. Free quote!';
    let path = '/';
    let schema: Record<string, unknown> | undefined;

    if (currentPath === '/contact') {
      title = 'Hire Dedicated Custom Software & Mobile App Developers | Asthasoft Technologies';
      description = 'Schedule an enterprise scoping session with Asthasoft Technologies. Hire dedicated custom software developers, fintech specialists, and offshore mobile app engineering pods.';
      path = '/contact';
    } else if (currentPath === '/our-work') {
      title = 'Our Work & Enterprise Case Studies | Car Rental ERP & Custom Software | Asthasoft';
      description = 'Explore real-world software systems engineered by Asthasoft Technologies, featuring JSD Car Rental & Fleet Operations ERP, fintech platforms, and scalable web apps.';
      path = '/our-work';
    } else if (currentPath === '/mobile-app-development-company') {
      title = 'Mobile App Development Company | Asthasoft';
      description = 'Top-rated mobile app development company building iOS, Android, Flutter and React Native apps. 350+ apps delivered with full source code ownership.';
      path = '/mobile-app-development-company';
      schema = buildServiceSchema(
        'Mobile App Development Services',
        description,
        path,
        [
          {
            question: 'How long does it take to develop a custom mobile app?',
            answer: 'A standard MVP typically takes 6 to 10 weeks, while comprehensive enterprise applications generally require 3 to 5 months.',
          },
          {
            question: 'Which platform is better: native or cross-platform?',
            answer: 'Native development is ideal for hardware-intensive apps, while Flutter or React Native can reduce time and cost when a shared codebase is suitable.',
          },
        ]
      );
    } else if (currentPath === '/custom-software-development') {
      title = 'Custom Software Development Company in India | Asthasoft';
      description = 'Partner with an ISO 27001 custom software company in India. Get bespoke enterprise apps, SaaS, cloud and AI engineering with 100% IP ownership.';
      path = '/custom-software-development';
      schema = buildServiceSchema(
        'Custom Software Development Services',
        description,
        path,
        [
          {
            question: 'What is custom software development?',
            answer: 'Custom software development creates bespoke applications around your workflows, business rules, integrations, and security requirements.',
          },
          {
            question: 'Who owns the source code?',
            answer: 'You receive 100% intellectual property and source code ownership when the engagement is completed.',
          },
        ]
      );
    } else if (currentPath === '/hotel-pms-software-development') {
      title = 'Hotel PMS Software Development Company | Asthasoft';
      description = 'Build a scalable cloud Hotel PMS with booking engine, channel manager, housekeeping and billing automation. Custom hospitality software by Asthasoft.';
      path = '/hotel-pms-software-development';
      schema = buildServiceSchema(
        'Hotel PMS Software Development',
        description,
        path,
        [
          {
            question: 'Can you build a custom hotel PMS for multiple properties?',
            answer: 'Yes. We design multi-property architectures with centralized inventory, role-based access, consolidated reporting, and property-level controls.',
          },
          {
            question: 'Can the PMS integrate with OTAs and a direct booking engine?',
            answer: 'Yes. We integrate channel managers, booking engines, payment gateways, and other hospitality APIs using secure interfaces.',
          },
        ],
        {
          name: 'AsthaPMS',
          applicationCategory: 'BusinessApplication',
        }
      );
    } else if (currentPath === '/car-rental-software-development') {
      title = 'Car Rental Software Development | Asthasoft';
      description = 'Custom car rental software and apps with GPS fleet tracking, self-drive booking, automated billing and driver apps. Get a free demo.';
      path = '/car-rental-software-development';
      schema = buildServiceSchema(
        'Car Rental Software Development',
        description,
        path,
        [
          {
            question: 'Can you build a white-label car rental app?',
            answer: 'Yes. We build branded customer, driver, and operations apps with your workflows, pricing rules, payment providers, and deployment requirements.',
          },
          {
            question: 'Can the software support GPS and live fleet tracking?',
            answer: 'Yes. We integrate GPS providers and telematics APIs for live locations, trip history, geofences, alerts, and utilization reports.',
          },
        ],
        {
          name: 'Asthasoft Car Rental Platform',
          applicationCategory: 'BusinessApplication',
        }
      );
    }

    applySeo({ title, description, path, schema });
  }, [currentPath]);

  return (
    <div className="min-h-screen bg-[#0c1222] text-white selection:bg-[#0066ff] selection:text-white relative overflow-x-clip w-full max-w-full">
      {/* Cinematic Enterprise Page Entrance Animation */}
      {/* <PageEntranceAnimation /> */}

      {/* 1. Regional Hubs & Credentials Top Bar */}
      <TopGlobalBar />

      {/* 2. Main Sticky Header with Mega Menus, Glowing AI Button, and CTA */}
      <MainHeader
        onOpenScopingModal={handleOpenScopingModal}
        onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
      />

      {/* 3. Mobile Slide-Over Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenScopingModal={handleOpenScopingModal}
      />

      {/* Animated Route Views */}
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }}
      >
        <motion.div
          key={currentPath}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onAnimationStart={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }}
        >
          {isContactPage ? (
            <ContactPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : isOurWorkPage ? (
            <OurWorkPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : isMobileAppPage ? (
            <MobileAppDevelopmentPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : isCustomSoftwarePage ? (
            <CustomSoftwareDevelopmentPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : isHotelPmsPage ? (
            <HotelPmsSoftwareDevelopmentPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : isCarRentalPage ? (
            <CarRentalSoftwareDevelopmentPage
              onOpenScopingModal={handleOpenScopingModal}
              onOpenCallModal={handleOpenCallModal}
            />
          ) : (
            <main>
              {/* Section 1: Hero matching Image 1 & 4 */}
              <Hero
                onOpenScopingModal={handleOpenScopingModal}
                onRequestCall={handleOpenCallModal}
              />

              {/* Clean 1-Row Trust & Credentials Bar */}
              <SocialProofBar onOpenScopingModal={handleOpenScopingModal} />

              {/* Sub-Brand Products: AsthaSMS | AsthaHost | AsthaPay */}
              <SubBrandsShowcase onOpenScopingModal={handleOpenScopingModal} />

              {/* Section 2: 6-Card Capabilities Grid matching Image 2 */}
              <CapabilitiesGrid onOpenScopingModal={handleOpenScopingModal} />

              {/* Section 3: Proven 5-Step Engineering & Delivery Lifecycle */}
              <EngineeringProcessSection onOpenScopingModal={handleOpenScopingModal} />

              {/* Industries We Serve with App Solutions matching user reference image */}
              <IndustriesAppSolutionsSection onOpenScopingModal={handleOpenScopingModal} />

              {/* Section 4: Enterprise Tech Stack Section with Verified Logos & Domain Switcher */}
              <TechStackSection
                onOpenScopingModal={handleOpenScopingModal}
                onOpenCallModal={handleOpenCallModal}
              />

              {/* Section 5: Verified Client Testimonials & Reviews Showcase */}
              <TestimonialsShowcase onOpenScopingModal={handleOpenScopingModal} />

              {/* SEO & Geo-Targeted Services Directory */}
              <ServicesDirectorySection onOpenScopingModal={handleOpenScopingModal} />
            </main>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Clean & Modern Footer */}
      <Footer onOpenScopingModal={handleOpenScopingModal} />

      {/* --- 5 Multi-Funnel Lead Capture Points --- */}

      {/* Funnel 1: Global Scoping Session Modal (#popup) */}
      <GlobalScopingModal
        isOpen={isScopingModalOpen}
        onClose={() => setIsScopingModalOpen(false)}
        initialSource={scopingSource}
      />

      {/* Funnel 2: Persistent Slide-In Enquiry Drawer (#enquiryPanel) */}
      <PersistentEnquiryDrawer />

      {/* Funnel 3: Contextual "Call in 30 Min" Lightbox */}
      <ContextualCallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        serviceContext={callContext}
      />

      {/* Sticky Mobile Contact Bar: Call Now & WhatsApp matching reference (hidden when mobile drawer or modal is open) */}
      <StickyMobileContactBar isHidden={isMobileDrawerOpen || isScopingModalOpen || isCallModalOpen} />
    </div>
  );
}

export default App;

```

### `src/components/navigation/TopGlobalBar.tsx`

```tsx
import React from 'react';
import { Mail } from 'lucide-react';
import {
  IconBrandLinkedin,
  IconBrandInstagram,
  IconBrandFacebook,
  IconBrandYoutube,
  IconBrandX,
} from '@tabler/icons-react';

export const TopGlobalBar: React.FC = () => {
  return (
    <div className="bg-[#09101d] border-b border-white/10 text-xs text-slate-300 relative z-50 font-body">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-9 gap-4 text-[11px] sm:text-xs">
          {/* Left: Direct Calling Numbers & Official Email */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 overflow-x-auto py-1 no-scrollbar">
            {/* Direct Line 1 */}
            <a
              href="tel:+917023318111"
              className="flex items-center gap-1.5 hover:text-brand-orange transition-colors group whitespace-nowrap"
              title="Direct Phone Line 1"
            >
              {/* India Flag SVG */}
              <svg className="w-4 h-3 rounded-[2px] shadow-sm shrink-0" viewBox="0 0 640 480">
                <path fill="#f93" d="M0 0h640v160H0z"/>
                <path fill="#fff" d="M0 160h640v160H0z"/>
                <path fill="#128807" d="M0 320h640v160H0z"/>
                <circle cx="320" cy="240" r="40" fill="none" stroke="#008" strokeWidth="10"/>
              </svg>
              <span className="text-slate-300 font-medium">+91-7023318111</span>
            </a>

            <span className="text-white/20 hidden md:inline">|</span>

            {/* Direct Line 3 (Landline) */}
            <a
              href="tel:01169269401"
              className="hidden md:flex items-center gap-1.5 hover:text-brand-orange transition-colors group whitespace-nowrap"
              title="Delhi Landline"
            >
              <span className="text-slate-300 font-medium">011-69269401</span>
            </a>

            <span className="text-white/20 hidden sm:inline">|</span>

            {/* Official Sales Email */}
            <a
              href="mailto:sales@asthasoftindia.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-brand-orange transition-colors group whitespace-nowrap"
              title="Sales Enquiries"
            >
              <Mail className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-orange" />
              <span className="text-slate-300 font-medium">sales@asthasoftindia.com</span>
            </a>
          </div>

          {/* Center: Infinite Credentials Marquee */}
          <div className="hidden xl:flex flex-1 max-w-lg mx-4 overflow-hidden relative">
            <div className="marquee-track flex items-center gap-5 whitespace-nowrap text-[11px] font-medium text-slate-300">
              <span className="flex items-center gap-1 text-emerald-400">
                <span>ðŸ“</span> Glitz Cinema, Jalore, Rajasthan 343001
              </span>
              <span className="text-white/30">Â·</span>
              <span className="flex items-center gap-1 text-amber-400">
                <span>ðŸ†</span> CMMI Level 5 Certified
              </span>
              <span className="text-white/30">Â·</span>
              <span className="text-slate-200">ISO 27001 Certified</span>
              <span className="text-white/30">Â·</span>
              <span className="text-sky-400">500+ Enterprises Served Globally</span>
              <span className="text-white/30">Â·</span>
              <span className="text-slate-200">10+ Years of Engineering Excellence</span>
              <span className="text-white/30">Â·</span>
              {/* Duplicate track for seamless infinite marquee loop */}
              <span className="flex items-center gap-1 text-emerald-400">
                <span>ðŸ“</span> Glitz Cinema, Jalore, Rajasthan 343001
              </span>
              <span className="text-white/30">Â·</span>
              <span className="flex items-center gap-1 text-amber-400">
                <span>ðŸ†</span> CMMI Level 5 Certified
              </span>
              <span className="text-white/30">Â·</span>
              <span className="text-slate-200">ISO 27001 Certified</span>
              <span className="text-white/30">Â·</span>
              <span className="text-sky-400">500+ Enterprises Served Globally</span>
              <span className="text-white/30">Â·</span>
              <span className="text-slate-200">10+ Years of Engineering Excellence</span>
            </div>
          </div>

          {/* Right: Social Media Channels */}
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-5 h-5 rounded-[4px] bg-white/10 hover:bg-[#0066ff] hover:text-white flex items-center justify-center text-slate-300 transition-colors"
            >
              <IconBrandLinkedin size={12} stroke={2} />
            </a>
            <a
              href="https://www.instagram.com/asthasoft/?hl=en"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-5 h-5 rounded-[4px] bg-white/10 hover:bg-[#ff5421] hover:text-white flex items-center justify-center text-slate-300 transition-colors"
            >
              <IconBrandInstagram size={12} stroke={2} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-5 h-5 rounded-[4px] bg-white/10 hover:bg-[#0066ff] hover:text-white flex items-center justify-center text-slate-300 transition-colors"
            >
              <IconBrandFacebook size={12} stroke={2} />
            </a>
            <a
              href="https://www.youtube.com/@asthasoft"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-5 h-5 rounded-[4px] bg-white/10 hover:bg-red-600 hover:text-white flex items-center justify-center text-slate-300 transition-colors"
            >
              <IconBrandYoutube size={12} stroke={2} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="w-5 h-5 rounded-[4px] bg-white/10 hover:bg-white hover:text-black flex items-center justify-center text-slate-300 transition-colors"
            >
              <IconBrandX size={11} stroke={2} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

```

### `src/components/navigation/MainHeader.tsx`

```tsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Sparkles,
  ArrowRight,
  Menu,
  PhoneCall,
  Globe,
  Smartphone,
  Layers,
  Cpu,
  Building2,
  Package,
  Cloud,
  Terminal,
  UserCheck,
  Users,
  Palette,
  Monitor,
  Settings,
  Hotel,
  CarFront,
} from 'lucide-react';
import { WHO_WE_ARE_LINKS, SOLUTIONS_COLUMNS, INDUSTRIES_LINKS } from '../../data/navigationData';
import { navigateTo } from '../../utils/navigation';

interface MainHeaderProps {
  onOpenScopingModal: (source?: string) => void;
  onOpenMobileMenu: () => void;
}

export const MainHeader: React.FC<MainHeaderProps> = ({
  onOpenScopingModal,
  onOpenMobileMenu,
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (menuId: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menuId);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 160);
  };

  return (
    <header
      onMouseLeave={handleMouseLeave}
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-white shadow-sm py-3.5'
      } border-b border-slate-100 font-body`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Official Logo: Asthasoft Technologies Pvt. Ltd. */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
            aria-label="Asthasoft Technologies Pvt. Ltd. Home"
          >
            <img
              src="/logo.png"
              alt="Asthasoft Technologies Pvt. Ltd."
              className="h-10 sm:h-12 w-10 sm:w-12 object-contain rounded-full shadow-xs group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="flex flex-col select-none">
              <div className="flex items-center brand-text">
                <span className="font-bold text-base sm:text-xl text-slate-900 group-hover:text-brand-orange transition-colors">
                  ASTHA
                </span>
                <span className="font-bold text-base sm:text-xl text-[#0066ff]">
                  SOFT
                </span>
                <span className="text-[#0066ff] text-[8px] sm:text-[9px] font-bold self-start mt-0.5 ml-0.5">Â®</span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-slate-500 -mt-0.5">
                Technologies Pvt. Ltd.
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-4" aria-label="Main Navigation">
            {/* Who We Are */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('who-we-are')}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'who-we-are' ? null : 'who-we-are')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeMenu === 'who-we-are'
                    ? 'text-[#0066ff] bg-[#eff6ff]'
                    : 'text-slate-700 hover:text-[#0066ff]'
                }`}
              >
                <span>Who we are</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'who-we-are' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'who-we-are' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full left-0 mt-2 w-80 bg-white border border-slate-100 rounded-2xl p-3 shadow-2xl z-50"
                  >
                    <div className="space-y-1">
                      {WHO_WE_ARE_LINKS.map((link) => (
                        <a
                          key={link.title}
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveMenu(null);
                            navigateTo(link.href);
                          }}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 group transition-colors cursor-pointer"
                        >
                          <div className="w-2 h-2 rounded-full bg-brand-orange mt-1.5 shrink-0" />
                          <div>
                            <span className="text-xs font-semibold text-slate-900 group-hover:text-[#0066ff]">
                              {link.title}
                            </span>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                              {link.description}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* What We Do - EXACT 3-Column Mega Menu matching Image 3 */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('what-we-do')}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'what-we-do' ? null : 'what-we-do')}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === 'what-we-do'
                    ? 'text-[#0066ff] bg-[#eff6ff]'
                    : 'text-slate-700 hover:text-[#0066ff]'
                }`}
              >
                <span>What We Do</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'what-we-do' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'what-we-do' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full -left-20 xl:-left-12 mt-2 w-[850px] bg-white border border-slate-100 rounded-2xl p-6 shadow-2xl z-50"
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {/* Column 1: BUILD & ENGINEER */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Build & Engineer</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'Custom Software Development', icon: Globe, href: '/custom-software-development' },
                            { name: 'Mobile App Development', icon: Smartphone, href: '/mobile-app-development-company' },
                            { name: 'Blockchain Development', icon: Layers, href: '#services' },
                            { name: 'AI Product Development', icon: Cpu, href: '#services-ai' },
                            { name: 'SaaS Development', icon: Building2, href: '#services' },
                            { name: 'MVP Development', icon: Package, href: '#services' },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo(item.href);
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 2: MANAGED IT SERVICES */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Managed IT Services</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'Cloud Engineering', icon: Cloud, href: '#services' },
                            { name: 'DevOps', icon: Terminal, href: '#services' },
                            { name: 'IT Ops Management', icon: UserCheck, href: '#services' },
                            { name: 'Dedicated Engineering Teams', icon: Users, href: '#services' },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo(item.href);
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 3: DESIGN & WEB */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Design & Web</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'UI/UX & Web Design', icon: Palette, href: '#services' },
                            { name: 'Custom Web Development', icon: Monitor, href: '#services' },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo(item.href);
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions - EXACT 3-Column Mega Menu matching Screenshot 1 */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('solutions')}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'solutions' ? null : 'solutions')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === 'solutions'
                    ? 'text-[#0066ff] bg-[#eff6ff]'
                    : 'text-slate-700 hover:text-[#0066ff]'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'solutions' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'solutions' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full -left-28 xl:-left-20 mt-2 w-[870px] bg-white border border-slate-100 rounded-2xl p-6 shadow-2xl z-50"
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {/* Column 1: BUSINESS OPERATIONS */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Business Operations</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'HRMS Software', icon: Users },
                            { name: 'Employee Tracking Software', icon: UserCheck },
                            { name: 'CRM Software', icon: Layers },
                            { name: 'Helpdesk Software', icon: Monitor },
                            { name: 'Inventory Management', icon: Package },
                            { name: 'School Management Software', icon: Globe },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href="#capabilities"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo('#capabilities');
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 2: CUSTOMER-FACING APPS */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Customer-Facing Apps</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'Food Delivery Software', icon: Package },
                            { name: 'Cab Booking Software', icon: Smartphone },
                            { name: 'Home Services Software', icon: Building2 },
                            { name: 'eCommerce Portal', icon: Globe },
                            { name: 'Restaurant Management System', icon: Layers },
                            { name: 'Grocery Software', icon: Package },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href="#capabilities"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo('#capabilities');
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 3: INDUSTRY PLATFORMS */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Industry Platforms</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'Learning Management (LMS)', icon: Monitor },
                            { name: 'Online Education Software', icon: Globe },
                            { name: 'Fintech Software Development', icon: Cpu },
                            { name: 'Loan Management Software', icon: Building2 },
                            { name: 'Travel Booking Software', icon: Smartphone },
                            { name: 'White-label Platform', icon: Layers },
                            { name: 'Hotel PMS Software', icon: Hotel, href: '/hotel-pms-software-development' },
                            { name: 'Car Rental Software', icon: CarFront, href: '/car-rental-software-development' },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href={item.href ?? '#capabilities'}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo(item.href ?? '#capabilities');
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries - EXACT 2-Column Mega Menu matching Screenshot 2 */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('industries')}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'industries' ? null : 'industries')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === 'industries'
                    ? 'text-[#0066ff] bg-[#eff6ff]'
                    : 'text-slate-700 hover:text-[#0066ff]'
                }`}
              >
                <span>Industries</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'industries' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'industries' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full -left-20 xl:-left-12 mt-2 w-[600px] bg-white border border-slate-100 rounded-2xl p-6 shadow-2xl z-50"
                  >
                    <div className="grid grid-cols-2 gap-8">
                      {/* Column 1: HEALTHCARE & FINANCE */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Healthcare & Finance</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'Healthcare & fitness', icon: Monitor },
                            { name: 'Telemedicine', icon: Smartphone },
                            { name: 'Banking & fintech', icon: Cpu },
                            { name: 'Neo-banking', icon: Building2 },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href="#capabilities"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo('#capabilities');
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 2: CONSUMER & COMMERCE */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                          <Settings className="w-3.5 h-3.5 text-slate-400" />
                          <span>Consumer & Commerce</span>
                        </div>
                        <div className="space-y-1">
                          {[
                            { name: 'E-commerce & retail', icon: Globe },
                            { name: 'Real estate & PropTech', icon: Building2 },
                            { name: 'Travel & Hospitality', icon: Smartphone },
                            { name: 'Education & EdTech', icon: Monitor },
                            { name: 'Food & Beverage', icon: Package },
                            { name: 'Home services', icon: Layers },
                          ].map((item) => {
                            const IconComp = item.icon;
                            return (
                              <a
                                key={item.name}
                                href="#capabilities"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveMenu(null);
                                  navigateTo('#capabilities');
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f8ff] group transition-colors cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[#eff6ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] group-hover:text-white transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0066ff] transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Links */}
            <a
              href="/our-work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/our-work');
              }}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-[#0066ff] transition-colors cursor-pointer"
            >
              Our Work
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-[#0066ff] transition-colors cursor-pointer"
            >
              Contact
            </a>
          </nav>

          {/* Action Area: Circular Glowing AI Button + "Talk to an expert" */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Special glowing circular AI Button matching screenshot */}
            <a
              href="#services-ai"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('#services-ai');
              }}
              className="relative flex items-center justify-center group shrink-0 cursor-pointer"
              title="AI Development Services"
            >
              {/* Outer pulsing glow aura */}
              <div className="absolute -inset-1 rounded-full bg-blue-500/30 blur-[6px] group-hover:bg-blue-500/50 transition-all animate-pulse" />
              
              {/* Button sphere */}
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#0052cc] via-[#0066ff] to-[#38bdf8] flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                <span className="font-heading font-black text-xs sm:text-sm tracking-tighter">
                  Ai
                </span>
                <span className="absolute -top-0.5 -right-0.5 text-[8px] sm:text-[9px] text-amber-300 font-bold">
                  âœ¦
                </span>
              </div>
            </a>

            {/* "Talk to an expert" button - shown on tablet and desktop, mobile has sticky bar */}
            <button
              type="button"
              id="headerTalkExpertBtn"
              onClick={() => onOpenScopingModal('Header CTA')}
              className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-heading font-semibold text-xs sm:text-sm text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              Talk to an expert
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open Mobile Drawer"
              className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

```

### `src/components/navigation/MobileDrawer.tsx`

```tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronDown,
  Globe,
  Smartphone,
  Hexagon,
  Cpu,
  Layers,
  FileCode,
  Settings,
  Cloud,
  Terminal,
  UserCheck,
  Box,
  Palette,
  Monitor,
  Clock,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import {
  WHO_WE_ARE_LINKS,
  SOLUTIONS_COLUMNS,
  INDUSTRIES_LINKS,
} from '../../data/navigationData';
import { navigateTo } from '../../utils/navigation';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenScopingModal: (source?: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onOpenScopingModal,
}) => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setOpenSection(null);
    }
  }, [isOpen]);

  const toggleSection = (sectionId: string) => {
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onClose();
    navigateTo(href);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] lg:hidden"
          />

          {/* Slide-over Drawer Panel - White background matching screenshot */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[380px] bg-white border-l border-slate-200 z-[70] flex flex-col justify-between shadow-2xl lg:hidden font-body text-slate-800"
          >
            {/* Header with Asthasoft Logo and Blue Square Close Button matching screenshot */}
            <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-100 bg-white">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="flex items-center gap-2.5 cursor-pointer focus:outline-none"
              >
                <img
                  src="/logo.png"
                  alt="Asthasoft Technologies Pvt. Ltd."
                  className="w-10 h-10 object-contain rounded-full shadow-xs bg-white p-0.5 shrink-0"
                />
                <div className="flex flex-col">
                  <div className="flex items-center brand-text">
                    <span className="font-bold text-base text-slate-900">
                      ASTHA
                    </span>
                    <span className="font-bold text-base text-[#0066ff]">
                      SOFT
                    </span>
                    <span className="text-[#0066ff] text-[8px] font-bold ml-0.5">Â®</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-wider text-slate-500 -mt-0.5">
                    Technologies Pvt. Ltd.
                  </span>
                </div>
              </a>

              {/* Blue Square Close Button with White X matching screenshot */}
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="w-8 h-8 rounded-md bg-[#0066ff] hover:bg-[#0052cc] text-white flex items-center justify-center shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
              {/* 1. Who we are */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('who-we-are')}
                  className={`w-full py-2.5 px-3 flex items-center justify-between text-sm font-semibold transition-all ${
                    openSection === 'who-we-are'
                      ? 'bg-[#eff6ff] text-[#0066ff] border-l-4 border-[#0066ff] rounded-r-xl'
                      : 'text-slate-800 hover:text-[#0066ff]'
                  }`}
                >
                  <span>Who we are</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openSection === 'who-we-are' ? 'rotate-180 text-[#0066ff]' : 'text-slate-700'
                    }`}
                  />
                </button>
                {openSection === 'who-we-are' && (
                  <div className="px-3 py-2 space-y-2 border-l border-blue-100 ml-4 my-1">
                    {WHO_WE_ARE_LINKS.map((link) => (
                      <a
                        key={link.title}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="block py-1 text-xs text-slate-600 hover:text-[#0066ff] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span>{link.title}</span>
                          {link.badge && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-100 text-[#0066ff] font-bold">
                              {link.badge}
                            </span>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. What We Do (matching exact Image 1 screenshot) */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('what-we-do')}
                  className={`w-full py-2.5 px-3 flex items-center justify-between text-sm font-semibold transition-all ${
                    openSection === 'what-we-do'
                      ? 'bg-[#eff6ff] text-[#0066ff] border-l-4 border-[#0066ff] rounded-r-xl'
                      : 'text-slate-800 hover:text-[#0066ff]'
                  }`}
                >
                  <span>What We Do</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openSection === 'what-we-do' ? 'rotate-180 text-[#0066ff]' : 'text-slate-700'
                    }`}
                  />
                </button>

                {openSection === 'what-we-do' && (
                  <div className="pl-4 pr-1 py-3 space-y-4">
                    {/* BUILD & ENGINEER */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        <Settings className="w-3.5 h-3.5 text-slate-400" />
                        <span>BUILD & ENGINEER</span>
                      </div>
                      <div className="space-y-0.5">
                        <a
                          href="/custom-software-development"
                          onClick={(e) => handleLinkClick(e, '/custom-software-development')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Globe className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Custom Software Development</span>
                        </a>
                        <a
                          href="/mobile-app-development-company"
                          onClick={(e) => handleLinkClick(e, '/mobile-app-development-company')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Smartphone className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Mobile App Development</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Hexagon className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Blockchain Development</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Cpu className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>AI Product Development</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Layers className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>SaaS Development</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <FileCode className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>MVP Development</span>
                        </a>
                      </div>
                    </div>

                    {/* MANAGED IT SERVICES */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 pt-1">
                        <Settings className="w-3.5 h-3.5 text-slate-400" />
                        <span>MANAGED IT SERVICES</span>
                      </div>
                      <div className="space-y-0.5">
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Cloud className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Cloud Engineering</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Terminal className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>DevOps</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <UserCheck className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>IT Ops Management</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Box className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Dedicated Engineering Teams</span>
                        </a>
                      </div>
                    </div>

                    {/* DESIGN & WEB */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 pt-1">
                        <Settings className="w-3.5 h-3.5 text-slate-400" />
                        <span>DESIGN & WEB</span>
                      </div>
                      <div className="space-y-0.5">
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Palette className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>UI/UX & web design</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Monitor className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Custom web development</span>
                        </a>
                        <a
                          href="#capabilities"
                          onClick={(e) => handleLinkClick(e, '#capabilities')}
                          className="flex items-center gap-3 py-1.5 px-1 rounded-md text-xs sm:text-[13px] text-slate-700 hover:text-[#0066ff] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Box className="w-4 h-4 text-slate-600 shrink-0" />
                          <span>Dedicated engineering teams</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Solutions */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('solutions')}
                  className={`w-full py-2.5 px-3 flex items-center justify-between text-sm font-semibold transition-all ${
                    openSection === 'solutions'
                      ? 'bg-[#eff6ff] text-[#0066ff] border-l-4 border-[#0066ff] rounded-r-xl'
                      : 'text-slate-800 hover:text-[#0066ff]'
                  }`}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openSection === 'solutions' ? 'rotate-180 text-[#0066ff]' : 'text-slate-700'
                    }`}
                  />
                </button>
                {openSection === 'solutions' && (
                  <div className="pl-4 pr-1 py-2 space-y-3">
                    {SOLUTIONS_COLUMNS.map((col) => (
                      <div key={col.category} className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                          {col.category}
                        </span>
                        <div className="space-y-1">
                          {col.items.map((item) => (
                            <a
                              key={item.title}
                              href={item.href}
                              onClick={(e) => handleLinkClick(e, item.href)}
                              className="block py-1 text-xs text-slate-600 hover:text-[#0066ff] cursor-pointer"
                            >
                              {item.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 4. Industries */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('industries')}
                  className={`w-full py-2.5 px-3 flex items-center justify-between text-sm font-semibold transition-all ${
                    openSection === 'industries'
                      ? 'bg-[#eff6ff] text-[#0066ff] border-l-4 border-[#0066ff] rounded-r-xl'
                      : 'text-slate-800 hover:text-[#0066ff]'
                  }`}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openSection === 'industries' ? 'rotate-180 text-[#0066ff]' : 'text-slate-700'
                    }`}
                  />
                </button>
                {openSection === 'industries' && (
                  <div className="pl-4 pr-1 py-2 space-y-1.5">
                    {INDUSTRIES_LINKS.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="block py-1 text-xs text-slate-600 hover:text-[#0066ff] cursor-pointer"
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* 5. Our Work */}
              <a
                href="/our-work"
                onClick={(e) => handleLinkClick(e, '/our-work')}
                className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:text-[#0066ff] transition-colors cursor-pointer"
              >
                Our Work & Portfolio
              </a>

              {/* 6. Contact */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateTo('/contact');
                }}
                className="block w-full text-left py-2.5 px-3 text-sm font-semibold text-slate-800 hover:text-[#0066ff] transition-colors cursor-pointer"
              >
                Contact
              </button>

              {/* Direct Connect Section */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">
                  <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>DIRECT CONNECT</span>
                </div>

                <div className="space-y-3.5 px-1">
                  {/* India */}
                  <div className="flex items-center gap-3">
                    <svg className="w-7 h-5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
                      <path fill="#f93" d="M0 0h640v160H0z" />
                      <path fill="#fff" d="M0 160h640v160H0z" />
                      <path fill="#128807" d="M0 320h640v160H0z" />
                      <circle cx="320" cy="240" r="40" fill="none" stroke="#008" strokeWidth="10" />
                    </svg>
                    <div>
                      <span className="text-sm font-bold text-slate-900 block leading-tight">
                        India
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#0066ff]">
                        <a href="tel:+917023318111" className="hover:underline">
                          +91-7023318111
                        </a>
                        <span className="text-slate-300">/</span>
                        <a href="tel:01169269401" className="hover:underline">
                          011-69269401
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Office address */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 px-1">
                  <div className="flex items-start gap-2 text-xs text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-snug">
                      Glitz Cinema, Jalore, Rajasthan 343001
                    </span>
                  </div>

                  {/* Timezone Status */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium pt-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Mon-Fri, 9:00AMâ€“6:00PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Talk to an Expert CTA Button */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/80">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenScopingModal('Mobile Drawer Bottom CTA');
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-heading font-semibold text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
              >
                <span>Talk to an expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

```

### `src/components/sections/Footer.tsx`

```tsx
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import {
  IconBrandLinkedin,
  IconBrandInstagram,
  IconBrandFacebook,
  IconBrandYoutube,
  IconBrandX,
} from '@tabler/icons-react';
import { navigateTo } from '../../utils/navigation';

interface FooterProps {
  onOpenScopingModal: (source?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenScopingModal }) => {
  return (
    <footer className="bg-[#09101d] border-t border-white/10 text-slate-300 font-body pt-12 sm:pt-14 pb-20 sm:pb-14">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10 sm:mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4 sm:col-span-2 md:col-span-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="flex items-center gap-3 select-none cursor-pointer focus:outline-none"
            >
              <img
                src="/logo.png"
                alt="Asthasoft Technologies Pvt. Ltd."
                className="h-11 sm:h-12 w-11 sm:w-12 object-contain rounded-full shadow-md bg-white p-0.5 shrink-0"
              />
              <div className="flex flex-col">
                <div className="flex items-center brand-text">
                  <span className="font-bold text-lg text-white">
                    ASTHA
                  </span>
                  <span className="font-bold text-lg text-[#0066ff]">
                    SOFT
                  </span>
                  <span className="text-[#0066ff] text-[9px] font-bold self-start mt-0.5 ml-0.5">Â®</span>
                </div>
                <span className="text-[9px] font-mono font-bold tracking-wider text-slate-400">
                  Technologies Pvt. Ltd.
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Asthasoft Technologies Pvt. Ltd. â€” Enterprise AI Systems, Custom Software, and Cloud Infrastructure Engineering.
            </p>
            <div className="pt-1">
              <button
                onClick={() => onOpenScopingModal('Footer Scoping Button')}
                className="px-4 py-2 rounded-lg bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs font-semibold shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Talk to an expert
              </button>
            </div>
          </div>

          {/* Col 2: Solutions & Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Solutions & Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="/custom-software-development"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/custom-software-development');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Custom Software for Enterprises
                </a>
              </li>
              <li>
                <a
                  href="/mobile-app-development-company"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/mobile-app-development-company');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Cross-Platform Mobile App Development
                </a>
              </li>
              <li>
                <a
                  href="/hotel-pms-software-development"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/hotel-pms-software-development');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Hotel PMS Software Development
                </a>
              </li>
              <li>
                <a
                  href="/car-rental-software-development"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/car-rental-software-development');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Car Rental Software Development
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('#capabilities');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  FinTech & Digital Banking Platforms
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('#capabilities');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Cloud Native & Microservices Architecture
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('#capabilities');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Enterprise Workflow Automation
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('#capabilities');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  White-Label Digital Wallet Engineering
                </a>
              </li>
              <li>
                <a
                  href="/our-work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/our-work');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Our Work & Case Studies
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                  className="hover:text-[#0066ff] transition-colors cursor-pointer"
                >
                  Contact & Global Studios
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Office Address & Direct Calling */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0066ff]" />
              <span>Office Location</span>
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-300">
                  Glitz Cinema, Jalore, Rajasthan 343001
                </span>
              </div>
              <div className="pt-1 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href="tel:+917023318111" className="hover:text-[#0066ff] text-slate-200 font-medium transition-colors">
                    +91-7023318111
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href="tel:01169269401" className="hover:text-[#0066ff] text-slate-200 font-medium transition-colors">
                    011-69269401
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Department Email Directory */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0066ff]" />
              <span>Official Emails</span>
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex flex-wrap xs:flex-nowrap items-center justify-between gap-1.5 p-1.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-slate-400 text-[11px] shrink-0">Admin:</span>
                <a href="mailto:info@asthasoftindia.com" className="hover:text-[#0066ff] text-slate-200 font-mono text-[11px] transition-colors break-all">
                  info@asthasoftindia.com
                </a>
              </div>
              <div className="flex flex-wrap xs:flex-nowrap items-center justify-between gap-1.5 p-1.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-slate-400 text-[11px] shrink-0">Sales:</span>
                <a href="mailto:sales@asthasoftindia.com" className="hover:text-brand-orange text-slate-200 font-mono text-[11px] transition-colors break-all">
                  sales@asthasoftindia.com
                </a>
              </div>
              <div className="flex flex-wrap xs:flex-nowrap items-center justify-between gap-1.5 p-1.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-slate-400 text-[11px] shrink-0">Accounts:</span>
                <a href="mailto:accounts@asthasoftindia.com" className="hover:text-[#0066ff] text-slate-200 font-mono text-[11px] transition-colors break-all">
                  accounts@asthasoftindia.com
                </a>
              </div>
              <div className="flex flex-wrap xs:flex-nowrap items-center justify-between gap-1.5 p-1.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-slate-400 text-[11px] shrink-0">Support:</span>
                <a href="mailto:support@asthasoftindia.com" className="hover:text-emerald-400 text-slate-200 font-mono text-[11px] transition-colors break-all">
                  support@asthasoftindia.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & socials */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            Â© {new Date().getFullYear()} Asthasoft Technologies Pvt. Ltd. All Rights Reserved.
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded bg-white/10 hover:bg-[#0066ff] hover:text-white flex items-center justify-center transition-colors">
              <IconBrandLinkedin size={13} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded bg-white/10 hover:bg-white hover:text-black flex items-center justify-center transition-colors">
              <IconBrandX size={12} />
            </a>
            <a href="https://www.instagram.com/asthasoft/?hl=en" target="_blank" rel="noreferrer" className="w-6 h-6 rounded bg-white/10 hover:bg-[#ff5421] hover:text-white flex items-center justify-center transition-colors">
              <IconBrandInstagram size={13} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded bg-white/10 hover:bg-[#0066ff] hover:text-white flex items-center justify-center transition-colors">
              <IconBrandFacebook size={13} />
            </a>
            <a href="https://www.youtube.com/@asthasoft" target="_blank" rel="noreferrer" className="w-6 h-6 rounded bg-white/10 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors">
              <IconBrandYoutube size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

```
