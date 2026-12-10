import React from 'react';
import {
  BedDouble,
  CalendarCheck,
  CreditCard,
  Hotel,
  Layers3,
  MessageSquareText,
  ReceiptText,
} from 'lucide-react';
import { ServiceLandingPage } from '../components/sections/ServiceLandingPage';

interface HotelPmsSoftwareDevelopmentPageProps {
  onOpenScopingModal: (source?: string) => void;
  onOpenCallModal: (context?: string) => void;
}

const features = [
  { title: 'Centralized Reservations', description: 'Unified inventory and booking controls across property types.', icon: CalendarCheck },
  { title: 'Multi-Property Ready', description: 'Operate hotels, resorts, and boutique properties from one system.', icon: Hotel },
];

const capabilities = [
  { title: 'Reservation & Booking Engine', description: 'Manage direct, OTA, corporate, and walk-in reservations with real-time availability.', icon: CalendarCheck },
  { title: 'Channel Manager', description: 'Synchronize room inventory and rates across connected booking channels.', icon: Layers3 },
  { title: 'Front Desk & Housekeeping', description: 'Coordinate arrivals, room assignments, housekeeping status, and guest requests.', icon: BedDouble },
  { title: 'Billing & GST Invoicing', description: 'Automate folios, taxes, deposits, refunds, and compliant financial records.', icon: ReceiptText },
  { title: 'Guest CRM & Communication', description: 'Maintain guest profiles, preferences, alerts, and automated notifications.', icon: MessageSquareText },
  { title: 'POS & Revenue Controls', description: 'Connect restaurant, spa, and ancillary revenue to a single guest folio.', icon: CreditCard },
];

const faqs = [
  {
    question: 'Can you build a custom hotel PMS for multiple properties?',
    answer: 'Yes. We design multi-property architectures with centralized inventory, role-based access, consolidated reporting, and property-level controls.',
  },
  {
    question: 'Can the PMS integrate with OTAs and a direct booking engine?',
    answer: 'Yes. We can integrate channel managers, booking engines, payment gateways, and other hospitality APIs using secure, monitored interfaces.',
  },
  {
    question: 'Does the system support GST billing and hotel accounting workflows?',
    answer: 'Yes. We can configure GST-ready invoices, taxes, folios, deposits, refunds, settlements, and reporting to match your operating requirements.',
  },
  {
    question: 'How do you protect guest and payment data?',
    answer: 'We apply least-privilege access, encrypted data handling, audit trails, secure integrations, and ISO 27001-aligned engineering practices.',
  },
];

export const HotelPmsSoftwareDevelopmentPage: React.FC<HotelPmsSoftwareDevelopmentPageProps> = ({
  onOpenScopingModal,
  onOpenCallModal,
}) => (
  <ServiceLandingPage
    badge="Custom Hotel PMS Development"
    h1={<>Custom Hotel PMS &amp; Hospitality Software Development</>}
    description="Build a scalable cloud hotel PMS with reservation management, channel sync, housekeeping, guest CRM, POS, and GST billing automation."
    features={features}
    solutionTitle="A connected operating system for modern hospitality"
    solutionDescription="Replace disconnected spreadsheets and rigid legacy tools with a secure, configurable property management platform built around your hotel's workflows."
    capabilities={capabilities}
    process={[
      { title: 'Workflow Discovery', description: 'Map reservations, front desk, housekeeping, billing, and revenue processes.' },
      { title: 'Platform Architecture', description: 'Define modules, integrations, security controls, and reporting requirements.' },
      { title: 'Agile Development', description: 'Build and demonstrate the system in iterative, reviewable releases.' },
      { title: 'Launch & Optimization', description: 'Test operations, migrate data, train teams, and support the live rollout.' },
    ]}
    faqs={faqs}
    visual="hotel"
    onOpenScopingModal={onOpenScopingModal}
    onOpenCallModal={onOpenCallModal}
  />
);

