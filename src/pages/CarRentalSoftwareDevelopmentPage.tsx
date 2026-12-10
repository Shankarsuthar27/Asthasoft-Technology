import React from 'react';
import {
  Car,
  MapPinned,
  ReceiptText,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react';
import { ServiceLandingPage } from '../components/sections/ServiceLandingPage';

interface CarRentalSoftwareDevelopmentPageProps {
  onOpenScopingModal: (source?: string) => void;
  onOpenCallModal: (context?: string) => void;
}

const features = [
  { title: 'Live Fleet Visibility', description: 'Track vehicle availability, location, utilization, and maintenance status.', icon: MapPinned },
  { title: 'Self-Drive Booking', description: 'Manage online reservations, KYC, deposits, extensions, and returns.', icon: Car },
];

const capabilities = [
  { title: 'Online Booking & KYC', description: 'Enable self-drive and chauffeur bookings with document verification and approvals.', icon: Smartphone },
  { title: 'Fleet & Vehicle Management', description: 'Control vehicle inventory, rates, branches, inspections, and utilization.', icon: Car },
  { title: 'GPS Fleet Tracking', description: 'Monitor live locations, trip history, geofences, and route exceptions.', icon: MapPinned },
  { title: 'Automated Billing', description: 'Calculate rental charges, taxes, deposits, penalties, and digital invoices.', icon: ReceiptText },
  { title: 'Customer & Driver Apps', description: 'Give customers and drivers mobile tools for bookings, updates, and handovers.', icon: Users },
  { title: 'Maintenance & Compliance', description: 'Schedule service, inspections, insurance renewals, and vehicle documentation.', icon: Wrench },
];

const faqs = [
  {
    question: 'Can you build a white-label car rental app?',
    answer: 'Yes. We can build branded customer, driver, and operations apps with your workflows, pricing rules, payment providers, and deployment requirements.',
  },
  {
    question: 'Can the software support GPS and live fleet tracking?',
    answer: 'Yes. We integrate GPS providers and telematics APIs to display live locations, trip history, geofences, alerts, and utilization reports.',
  },
  {
    question: 'Can you automate invoicing, taxes, and deposits?',
    answer: 'Yes. The platform can calculate rental tariffs, addons, taxes, deposits, penalties, refunds, and invoice records according to your commercial rules.',
  },
  {
    question: 'Does the platform support multiple branches and vehicle categories?',
    answer: 'Yes. We can configure branch-level inventory, pricing, availability, user roles, reporting, and vehicle categories for multi-location operations.',
  },
];

export const CarRentalSoftwareDevelopmentPage: React.FC<CarRentalSoftwareDevelopmentPageProps> = ({
  onOpenScopingModal,
  onOpenCallModal,
}) => (
  <ServiceLandingPage
    badge="Car Rental & Fleet Software"
    h1={<>Custom Car Rental &amp; Fleet Management Software Development</>}
    description="Build car rental software and mobile apps with real-time GPS fleet tracking, self-drive bookings, automated billing, driver apps, and branch operations."
    features={features}
    solutionTitle="A complete digital operating layer for rental fleets"
    solutionDescription="Connect customer bookings, fleet availability, dispatch, payments, GPS telemetry, maintenance, and reporting in one configurable platform."
    capabilities={capabilities}
    process={[
      { title: 'Operations Mapping', description: 'Define booking, dispatch, handover, return, billing, and fleet workflows.' },
      { title: 'Platform Design', description: 'Plan customer, driver, admin, GPS, payment, and reporting modules.' },
      { title: 'Iterative Delivery', description: 'Ship validated features in agile releases with stakeholder demos.' },
      { title: 'Deployment & Scale', description: 'Launch securely, migrate fleet data, train teams, and monitor operations.' },
    ]}
    faqs={faqs}
    visual="car"
    onOpenScopingModal={onOpenScopingModal}
    onOpenCallModal={onOpenCallModal}
  />
);
