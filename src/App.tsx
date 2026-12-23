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
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage';
import { MobileAppDevelopmentPage } from './pages/MobileAppDevelopmentPage';
import { HotelPmsSoftwareDevelopmentPage } from './pages/HotelPmsSoftwareDevelopmentPage';
import { CarRentalSoftwareDevelopmentPage } from './pages/CarRentalSoftwareDevelopmentPage';
import { ContactPage } from './pages/ContactPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { applySeo, getSeoConfig } from './utils/seo';
// import { PageEntranceAnimation } from './components/ui/PageEntranceAnimation';

// Conversion Funnels
import { GlobalScopingModal } from './components/funnels/GlobalScopingModal';
import { PersistentEnquiryDrawer } from './components/funnels/PersistentEnquiryDrawer';
import { ContextualCallModal } from './components/funnels/ContextualCallModal';
import { StickyMobileContactBar } from './components/funnels/StickyMobileContactBar';

export function App({ initialPath }: { initialPath?: string } = {}) {
  const [isScopingModalOpen, setIsScopingModalOpen] = useState(false);
  const [scopingSource, setScopingSource] = useState('Portal Exploration');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [callContext, setCallContext] = useState('General Consultation');

  const [currentPath, setCurrentPath] = useState(() => {
    if (initialPath) {
      return initialPath.replace(/\/$/, '') || '/';
    }
    if (typeof window !== 'undefined') {
      return window.location.pathname.replace(/\/$/, '') || '/';
    }
    return '/';
  });

  React.useEffect(() => {
    const handleLocationChange = () => {
      const p = window.location.pathname.replace(/\/$/, '') || '/';
      setCurrentPath(p);
      if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('app-navigate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('app-navigate', handleLocationChange);
    };
  }, []);

  // Preserve incoming section links when React takes over the static page.
  React.useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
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
  const isWebsiteDevPage = currentPath === '/website-development';
  const isMobileAppPage = currentPath === '/mobile-app-development-company';
  const isHotelPmsPage = currentPath === '/hotel-pms-software-development';
  const isCarRentalPage = currentPath === '/car-rental-software-development';
  const isContactPage = currentPath === '/contact';
  const isOurWorkPage = currentPath === '/our-work';

  React.useEffect(() => {
    applySeo(getSeoConfig(currentPath));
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
        initial={false}
        onExitComplete={() => {
          if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }}
      >
        <motion.div
          key={currentPath}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onAnimationStart={() => {
            if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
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
            />
          ) : isWebsiteDevPage ? (
            <WebsiteDevelopmentPage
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
