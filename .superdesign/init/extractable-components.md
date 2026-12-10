# Extractable Components

## MainHeader
- Source: `src/components/navigation/MainHeader.tsx`
- Category: layout
- Description: Sticky desktop navigation with mega menus.
- Extractable props: `activeMenu`, `isScrolled`
- Hardcoded: brand logo, menu labels, links, icons, and CSS.

## MobileDrawer
- Source: `src/components/navigation/MobileDrawer.tsx`
- Category: layout
- Description: Responsive slide-over navigation.
- Extractable props: `isOpen`, `onClose`, `onOpenScopingModal`
- Hardcoded: menu structure, brand logo, links, icons, and CSS.

## Footer
- Source: `src/components/sections/Footer.tsx`
- Category: layout
- Description: Shared company, service, address, and social footer.
- Extractable props: `onOpenScopingModal`
- Hardcoded: brand identity, links, NAP, social URLs, and CSS.

## ServiceLandingPage
- Source: `src/components/sections/ServiceLandingPage.tsx`
- Category: layout
- Description: Reusable SEO service-page shell with hero, capability cards, process, FAQs, and CTA.
- Extractable props: `badge`, `h1`, `description`, `features`, `capabilities`, `process`, `faqs`, `visual`
- Hardcoded: shared page structure, CTAs, trust bar, and CSS.
