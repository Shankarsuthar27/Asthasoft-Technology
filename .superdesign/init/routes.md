# Routes

The app uses pathname-based routing in `src/App.tsx`.

| URL | Component |
| --- | --- |
| `/` | Home sections |
| `/custom-software-development` | `CustomSoftwareDevelopmentPage` |
| `/mobile-app-development-company` | `MobileAppDevelopmentPage` |
| `/hotel-pms-software-development` | `HotelPmsSoftwareDevelopmentPage` |
| `/car-rental-software-development` | `CarRentalSoftwareDevelopmentPage` |
| `/our-work` | `OurWorkPage` |
| `/contact` | `ContactPage` |

## Router configuration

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
