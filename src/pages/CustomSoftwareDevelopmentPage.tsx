import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  CreditCard,
  Factory,
  FileCheck2,
  Globe,
  Layers,
  Lock,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';

import { TechLogo } from '../components/ui/TechLogo';
import { customSoftwareFaqs } from '../data/customSoftwareFaqs';

interface CustomSoftwareDevelopmentPageProps {
  onOpenScopingModal: (source?: string) => void;
}

const TECH_STACK_CATEGORIES = [
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend & APIs' },
  { id: 'cloud', name: 'Cloud & DevOps' },
  { id: 'database', name: 'Databases' },
  { id: 'mobile', name: 'Mobile Apps' },
  { id: 'ai', name: 'AI & Data Engineering' },
];

const TECH_ITEMS = [
  { name: 'React.js', category: 'frontend', tag: 'UI Framework' },
  { name: 'Next.js', category: 'frontend', tag: 'Full-Stack React' },
  { name: 'TypeScript', category: 'frontend', tag: 'Typed JavaScript' },
  { name: 'Vue.js', category: 'frontend', tag: 'Progressive UI' },
  { name: 'Tailwind CSS', category: 'frontend', tag: 'Design Systems' },
  { name: 'Node.js', category: 'backend', tag: 'Runtime Engine' },
  { name: 'Python', category: 'backend', tag: 'Backend & AI' },
  { name: 'PHP / Laravel', category: 'backend', tag: 'Modern Web & CMS' },
  { name: 'Java / Spring', category: 'backend', tag: 'Enterprise Grade' },
  { name: '.NET Core', category: 'backend', tag: 'Robust Microservices' },
  { name: 'Go (Golang)', category: 'backend', tag: 'High-Concurrency' },
  { name: 'REST APIs', category: 'backend', tag: 'Microservices & Endpoints' },
  { name: 'AWS Cloud', category: 'cloud', tag: 'Cloud Platform' },
  { name: 'Google Cloud (GCP)', category: 'cloud', tag: 'Cloud Infrastructure' },
  { name: 'Docker', category: 'cloud', tag: 'Containerization' },
  { name: 'Kubernetes', category: 'cloud', tag: 'Container Orchestration' },
  { name: 'Terraform', category: 'cloud', tag: 'Infrastructure as Code' },
  { name: 'CI/CD Pipelines', category: 'cloud', tag: 'Automated Delivery' },
  { name: 'PostgreSQL', category: 'database', tag: 'Relational DB' },
  { name: 'MySQL', category: 'database', tag: 'Scalable Relational DB' },
  { name: 'MongoDB', category: 'database', tag: 'Document NoSQL' },
  { name: 'Redis', category: 'database', tag: 'In-Memory Cache' },
  { name: 'Elasticsearch', category: 'database', tag: 'Distributed Search' },
  { name: 'Flutter', category: 'mobile', tag: 'Cross-Platform' },
  { name: 'React Native', category: 'mobile', tag: 'Native iOS & Android' },
  { name: 'Swift / Kotlin', category: 'mobile', tag: 'Pure Native Mobile' },
  { name: 'TensorFlow', category: 'ai', tag: 'Deep Learning & ML' },
  { name: 'PyTorch / TF', category: 'ai', tag: 'Deep Learning' },
  { name: 'LangChain / RAG', category: 'ai', tag: 'LLM Orchestration' },
  { name: 'OpenAI API', category: 'ai', tag: 'Generative Intelligence' },
];

const SERVICES = [
  {
    icon: Workflow,
    title: 'Business Applications & Workflow Automation',
    users: 'Operations teams, branch managers, finance staff, and field coordinators.',
    features:
      'Role-based dashboards, approval queues, document generation, notifications, and audit logs.',
    deliverables:
      'Requirements specification, UI prototype, production web application, and user handover guide.',
    integrations: 'Email/SMS gateways, GST billing tools, accounting exports, and webhooks.',
  },
  {
    icon: Layers,
    title: 'Custom ERP and CRM Development',
    users: 'Sales teams, inventory controllers, procurement, and multi-branch leadership.',
    features:
      'Lead-to-order pipelines, inventory tracking, vendor purchase orders, and consolidated reporting.',
    deliverables:
      'Normalized database schema, role permission matrix, data import scripts, and admin console.',
    integrations: 'Existing ERP/CRM APIs, payment gateways, spreadsheet imports, and BI tools.',
  },
  {
    icon: Code2,
    title: 'SaaS Product & MVP Development',
    users: 'Product founders, B2B SaaS teams, and multi-organization subscribers.',
    features:
      'Multi-tenant account isolation, subscription billing, onboarding flows, and usage analytics.',
    deliverables:
      'MVP release, tenant management backend, automated test suite, and deployment runbook.',
    integrations: 'Payment processors, SSO/OAuth providers, transactional email, and analytics.',
  },
  {
    icon: RefreshCw,
    title: 'API Integration & Legacy Modernization',
    users: 'Growing businesses outgrowing spreadsheets, monoliths, or disconnected tools.',
    features:
      'REST/webhook middleware, incremental module extraction, and structured database migration.',
    deliverables:
      'API contracts, migration validation checklist, backward-compatible endpoints, and staging tests.',
    integrations: 'Legacy SQL databases, third-party logistics, banking APIs, and internal tools.',
  },
  {
    icon: Cloud,
    title: 'Cloud, AI and Ongoing Support',
    users: 'Teams managing hosting, releases and support after launch.',
    features:
      'Containerized cloud setup, CI/CD pipelines, AI document/search helpers, and monitoring.',
    deliverables:
      'Infrastructure configuration, automated backups, monitoring alerts, and support runbooks.',
    integrations: 'AWS/GCP services, LLM APIs with retrieval guardrails, and logging platforms.',
  },
];

const INDUSTRY_SOLUTIONS = [
  {
    icon: Building2,
    title: 'Hospitality and Hotel Operations',
    pain: 'Disconnected front-desk spreadsheets, OTA overbookings, and manual GST invoicing.',
    workflow:
      'Reservation → Room Allocation → Housekeeping & Folio Billing → Daily Audit Reporting.',
    roles: 'Front desk, housekeeping, night auditor, revenue manager, and property owner.',
    integrations: 'Channel managers, direct booking engine, payment gateway, and accounting export.',
    linkHref: '/hotel-pms-software-development',
    linkLabel: 'Explore Hotel PMS software development',
  },
  {
    icon: CreditCard,
    title: 'Fintech and Payment Workflows',
    pain: 'Manual payout reconciliation, missing exception alerts, and fragmented audit trails.',
    workflow:
      'Payment Initiation → Status Webhook → Ledger Reconciliation → Exception Review & Audit Trail.',
    roles: 'Operations analysts, compliance reviewers, finance controllers, and merchant admins.',
    integrations: 'UPI/card gateways, bank settlement files, KYC verification APIs, and OTP alerts.',
    linkHref: '/our-work',
    linkLabel: 'Explore AsthaPay and AsthaSMS',
  },
  {
    icon: Factory,
    title: 'Manufacturing and Small Business Automation',
    pain: 'Delayed job-card tracking, stock mismatches across stores, and informal approvals.',
    workflow:
      'Sales Order → Work Order & BOM Check → Inventory Allocation → QA Approval & Dispatch.',
    roles: 'Plant supervisor, storekeeper, purchase officer, quality inspector, and management.',
    integrations: 'Barcode/QR scanners, tally/accounting exports, vendor portals, and fleet dispatch.',
    linkHref: '#project-cost',
    linkLabel: 'Compare the scope of a tool and a full ERP',
  },
];

const DECISION_TABLE_ROWS = [
  {
    factor: 'Initial cost',
    custom: 'Depends on scope, integrations, and engineering effort',
    offTheShelf: 'Often lower upfront subscription cost to start',
  },
  {
    factor: 'Workflow fit',
    custom: 'Tailored business rules, user roles, and approvals',
    offTheShelf: 'Limited to vendor configuration and add-ons',
  },
  {
    factor: 'Launch time',
    custom: 'Requires discovery, design, build, and QA phases',
    offTheShelf: 'May be quicker for standard, out-of-the-box processes',
  },
  {
    factor: 'Ownership',
    custom: 'Defined by contract IP and source-code handover terms',
    offTheShelf: 'Usually licensed access tied to vendor platform',
  },
  {
    factor: 'Integrations',
    custom: 'Build connectors for your systems and maintain them as APIs change',
    offTheShelf: 'Check supported connectors, API limits and plan restrictions',
  },
  {
    factor: 'Ongoing cost',
    custom: 'Cloud hosting, maintenance, and planned enhancements',
    offTheShelf: 'Per-seat subscriptions, tier upgrades, and add-on fees',
  },
];

const COST_SCOPE_ROWS = [
  {
    projectType: 'Focused internal tool',
    scopeExample: 'One core workflow, role-based dashboard, and structured reporting',
    drivers: 'Number of data sources, user roles, approval rules, and export formats',
  },
  {
    projectType: 'Multi-module business system',
    scopeExample: 'Custom CRM/ERP modules, inventory, billing, and role permissions',
    drivers: 'Module count, third-party API integrations, legacy data migration, and QA',
  },
  {
    projectType: 'SaaS / enterprise platform',
    scopeExample: 'Multi-tenant isolation, subscription billing, SSO, and audit logs',
    drivers: 'Security controls, concurrency/scale targets, architecture, and uptime needs',
  },
];

export const CustomSoftwareDevelopmentPage: React.FC<CustomSoftwareDevelopmentPageProps> = ({
  onOpenScopingModal,
}) => {
  const [selectedTechCategory, setSelectedTechCategory] = useState('frontend');

  const filteredTechItems = TECH_ITEMS.filter(
    (item) => item.category === selectedTechCategory
  );

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-800 font-body selection:bg-[#0066ff] selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-gradient-to-b from-[#eef4ff] via-[#f8fafc] to-[#ffffff] border-b border-slate-200/60">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[380px] h-[380px] bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                <a href="/" className="text-blue-700 hover:underline">Home</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Custom Software Development</span>
              </nav>

              <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black tracking-tight text-slate-900 leading-[1.12]">
                Custom Software Development Company in India
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                Asthasoft builds business applications, ERP and CRM systems, and SaaS products around
                the way your team works. We connect your existing tools so staff can track orders,
                approve requests and reconcile payments without entering the same data twice.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Agree on the first release and its scope</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Review a prototype with your team</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Plan deployment, handover and support</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenScopingModal('Custom Software Hero')}
                  className="px-4 sm:px-7 py-4 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span>Request a Project Scope &amp; Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#software-solutions"
                  className="px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-base shadow-xs flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Our Software Solutions</span>
                  <ArrowRight className="w-4 h-4 text-[#0066ff]" />
                </a>
              </div>
            </div>

            {/* Right Column: Visual */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[480px]">
                <div className="relative rounded-3xl overflow-hidden bg-white p-3 shadow-2xl shadow-blue-500/10 border border-slate-200/80">
                  <img
                    src="/custom_software_hero.jpg"
                    width={1024}
                    height={1024}
                    fetchPriority="high"
                    alt="Illustration of a processor and stacked circuit boards"
                    className="w-full h-auto object-cover rounded-2xl"
                  />

                  <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-xl border border-slate-200/90 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0066ff]">
                      <FileCheck2 className="w-5 h-5 text-[#0066ff]" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900 leading-tight">
                        Project handover
                      </div>
                      <div className="text-xs font-medium text-slate-600 mt-0.5">
                        Requirements, code and deployment guide
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl blur-xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES TAXONOMY */}
      <section id="software-solutions" className="scroll-mt-24 py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
                WHAT WE BUILD
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Custom Software Development Services We Offer
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Start with the people who will use the software. These examples show how their tasks
                shape the features, deliverables and integrations in a project scope.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className={`bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <dl className="space-y-2 text-sm text-slate-600">
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Users: </dt>
                        <dd className="inline">{service.users}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Features: </dt>
                        <dd className="inline">{service.features}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Deliverables: </dt>
                        <dd className="inline">{service.deliverables}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Integrations: </dt>
                        <dd className="inline">{service.integrations}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INDUSTRY-SPECIFIC SOLUTIONS & WORKFLOWS */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
                INDUSTRY WORKFLOWS
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Custom Software Solutions for Your Industry
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                These examples illustrate how a workflow can connect several teams. For a working
                example, see the{' '}
                <a href="#jsd-fleet" className="text-blue-700 font-semibold underline">
                  JSD fleet dashboard
                </a>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0c1222] text-white p-7 border border-slate-800 shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      <strong className="text-white">Operational pain:</strong> {item.pain}
                    </p>
                    <p className="text-blue-200 text-xs sm:text-sm leading-relaxed bg-slate-900/80 border border-slate-800 rounded-xl p-3.5">
                      {item.workflow}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      <strong className="text-slate-200">User roles:</strong> {item.roles}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      <strong className="text-slate-200">Integrations:</strong> {item.integrations}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-800">
                    <a
                      href={item.linkHref}

                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1.5"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ENTERPRISE SOFTWARE & SAAS ENGINEERING */}
      <section className="py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
              ENTERPRISE &amp; SAAS ARCHITECTURE
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Enterprise Software Development and SaaS Engineering
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              For an enterprise rollout, agree on how to test the system before signing off.
              The checks below can form part of your acceptance plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Enterprise Applications and Modernization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Move one workflow at a time. For a billing migration, compare invoice counts and
                totals in both systems, investigate mismatches and agree when to roll back.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Multi-tenant SaaS and Product Engineering
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Define which records each customer can access. Test that a user from one company
                cannot open another company’s invoices, including through a direct API request.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Security, Scalability and Integration
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Map risks such as unauthorised exports or lost orders. Include role checks, audit logs,
                a peak-load test and a timed backup restore in the test report.
              </p>
            </div>
          </div>

          <figure className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <figcaption className="font-bold text-slate-900">Example architecture for a customer portal</figcaption>
            <ol className="my-5 grid gap-3 sm:grid-cols-4">
              {['Web or mobile app', 'Sign-in and role checks', 'Orders API', 'Customer records'].map((step, index) => (
                <li key={step} className="flex items-center gap-2 rounded-xl bg-white p-4 text-sm font-semibold">
                  <span className="text-blue-700">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
            <p className="text-sm leading-relaxed text-slate-700">
              A customer signs in through the portal or a{' '}
              <a href="/mobile-app-development-company" className="text-blue-700 underline">mobile app</a>.
              The API checks their role and organisation before reading an order. The same access
              rules apply on both devices. At handover, check the API documentation and test results
              against those rules.
            </p>
          </figure>
        </div>
      </section>

      {/* 4B. WEBSITE DEVELOPMENT & WEB DESIGN */}
      <section id="website-development" className="py-16 sm:py-24 bg-[#eef4ff]/60 border-t border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
                WEBSITE DEVELOPMENT &amp; DESIGN
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Custom Website Development &amp; Website Design
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Alongside backend software, our web development services deliver responsive web design and
                full-stack web development tailored for speed, search visibility, and conversions.{' '}
                <a
                  href="/website-development"
                  className="text-blue-700 font-semibold underline"
                >
                  Explore website development services
                </a>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Responsive Website Design Built to Convert
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Custom website design and modern website redesign services built around clear user journeys,
                mobile-ready layouts, and accessible lead-capture forms for business website design.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Full-Stack Website Development for Speed &amp; Scale
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Full-stack web development and custom web application development connecting your site to
                CRMs, payment gateways, customer portals, and booking workflows.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                SEO-Ready Architecture from Day One
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every SEO-friendly website ships with semantic HTML, prerendered or server-rendered pages,
                route-specific metadata, clean URLs, and structured data.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Industries &amp; Custom Web Solutions We Build
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                From affordable website design and development for SMEs to custom business website
                development and e-commerce website development across India and global markets.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
            <div>
              <div className="text-base font-bold text-slate-900">
                Need a custom website or web portal tied to your backend?
              </div>
              <p className="text-sm text-slate-600 mt-0.5">
                Share your pages, integrations, and CMS needs to get a phased scope and estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/website-development"
                className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm inline-flex items-center justify-center transition-all"
              >
                View Website Services
              </a>
              <button
                type="button"
                onClick={() => onOpenScopingModal('Website Development Section')}
                className="px-6 py-3 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Request a Website Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUSTOM SOFTWARE VS OFF-THE-SHELF SOFTWARE */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
              BUYING GUIDE
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Custom Software vs Off-the-Shelf Software
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Compare the cost of configuring an existing product with building and maintaining your own.
              A hybrid approach can work well. Keep your accounting package and build a dispatch tool
              that sends approved invoices to it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-7 space-y-3">
              <h3 className="text-xl font-bold text-slate-900">When a Custom Build Makes Sense</h3>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                <li>Your pricing, approval, or dispatch rules do not fit packaged tools without workarounds.</li>
                <li>You need multiple internal systems and external APIs unified into one operational view.</li>
                <li>Per-user licensing fees grow faster than your team’s usage of the tool.</li>
                <li>You are building a proprietary SaaS product or customer-facing portal.</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-7 space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                When an Existing Product Is the Better Choice
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                <li>Your workflow matches standard accounting, HR payroll, or helpdesk templates.</li>
                <li>You need a tool live within days and can adapt internal processes to fit it.</li>
                <li>You want the vendor to manage hosting and upgrades.</li>
                <li>A standard subscription and a small integration cover your essential tasks.</li>
              </ul>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table aria-label="Custom and packaged software comparison" className="w-full text-left border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="py-3.5 px-5 font-bold">Factor</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Custom build</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Off-the-shelf</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DECISION_TABLE_ROWS.map((row) => (
                  <tr key={row.factor} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-5 font-semibold text-slate-900">{row.factor}</th>
                    <td className="py-3.5 px-5 text-slate-700">{row.custom}</td>
                    <td className="py-3.5 px-5 text-slate-600">{row.offTheShelf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. DEVELOPMENT PROCESS & DELIVERABLE ARTIFACTS */}
      <section className="py-16 sm:py-24 bg-[#0c1222] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-block text-xs font-bold tracking-widest text-blue-400 uppercase bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/40">
              DELIVERY TRANSPARENCY
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Our Custom Software Development Process
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              At each stage, your team reviews the work and decides whether to proceed or revise the scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">01</div>
              <h3 className="text-lg font-bold text-white">Discovery and Scope</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Identify users, rules and integrations. Approve a software requirements specification
                (SRS) with milestones and a test for each essential task.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">02</div>
              <h3 className="text-lg font-bold text-white">Architecture and Prototyping</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Walk through a clickable prototype with end users. Review the data model and draft API
                contracts before approving the build.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">03</div>
              <h3 className="text-lg font-bold text-white">Development and Demos</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Try each working release in a test environment. Record accepted features and agree
                on any cost or schedule changes before adding new work.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">04</div>
              <h3 className="text-lg font-bold text-white">Testing, Rollout and Support</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Review the test report and migration plan before launch. Confirm repository access,
                deployment instructions, recovery steps and support contacts at handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COST & TIMELINE FACTORS */}
      <section id="project-cost" className="scroll-mt-24 py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
              COMMERCIAL CLARITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              How Much Does Custom Software Development Cost in India?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Accurate pricing depends on your functional scope, integrations, and security requirements. We
              provide a written quotation after technical scoping, clearly separating one-time build effort
              from recurring cloud hosting, third-party API usage, taxes, and optional maintenance retainers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2.5">
              <h3 className="text-lg font-bold text-slate-900">
                Project Scope, Integrations and Complexity
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                User role count, custom approval logic, legacy data cleanup, payment or ERP integrations, and
                compliance/audit logging are the primary drivers of engineering hours.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2.5">
              <h3 className="text-lg font-bold text-slate-900">
                Typical Project Phases and Timelines
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                For a factory pilot, start with work orders in one store. Check stock counts against
                existing records before adding barcode scanning or rolling out to other sites.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2.5">
              <h3 className="text-lg font-bold text-slate-900">
                Fixed-Scope vs Dedicated Team Engagement
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fixed scope suits agreed milestones. Time and materials billing fits exploratory work
                with a spending cap. A dedicated team suits a changing product roadmap. Ask how changes
                are priced and approved.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table aria-label="Project scope and cost factors" className="w-full text-left border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="py-3.5 px-5 font-bold">Project type</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Scope example</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Main cost/timeline drivers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COST_SCOPE_ROWS.map((row) => (
                  <tr key={row.projectType} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-5 font-semibold text-slate-900">{row.projectType}</th>
                    <td className="py-3.5 px-5 text-slate-700">{row.scopeExample}</td>
                    <td className="py-3.5 px-5 text-slate-600">{row.drivers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE ASTHASOFT + TECH STACK */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-3xl mb-10 space-y-3">
              <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
                PARTNER FIT &amp; OWNERSHIP
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Why Choose Asthasoft as Your Software Development Partner?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-7 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Real Projects and Measurable Outcomes
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Our portfolio includes JSD’s fleet operations software, AsthaSMS messaging
                    and AsthaPay payments. When planning your own rollout, choose a measure such
                    as the time from booking to dispatch and record a baseline before launch.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href="/our-work"

                    className="text-xs font-bold text-[#0066ff] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Our Work &amp; Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-7 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Source Code Ownership and Data Security
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You can request an NDA before sharing sensitive details. Agree on data access,
                  backup responsibilities and who will control the repository and cloud accounts
                  after handover.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-7 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  India-Based Collaboration and Post-Launch Support
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our team is based in Jalore, Rajasthan. For remote projects, agree on meeting
                  times, who signs off releases and how to report problems after launch. Support
                  hours and response targets depend on the agreement.
                </p>
              </div>
            </div>
          </div>

          <article id="jsd-fleet" className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900">JSD Car Rental &amp; Fleet Operations ERP</h3>
              <p className="leading-relaxed text-slate-600">
                Before assigning a vehicle, a rental agent needs to know which cars are available at
                the requested branch for the entire booking period. JSD’s web dashboard brings
                branch and date searches together with fleet status, assignment and returns.
              </p>
              <p className="leading-relaxed text-slate-600">
                At dispatch, staff can record the opening odometer reading, check the deposit and
                review the invoice breakdown in the same booking workflow.
              </p>
              <a href="/car-rental-software-development" className="inline-block font-semibold text-blue-700 underline">
                Explore car rental software development
              </a>
            </div>
            <figure>
              <a href="/our-work">
                <img src="/works/car-rental-dashboard.png" width={1024} height={422} loading="lazy"
                  className="w-full rounded-xl border border-slate-200"
                  alt="View the JSD case study showing branch and date filters above the fleet availability summary" />
              </a>
              <figcaption className="mt-3 text-sm text-slate-600">
                The filters above the fleet counts let staff check a specific branch and rental period.
              </figcaption>
            </figure>
          </article>

          {/* Interactive Technology Stack Explorer (subsection without competing H2) */}
          <div className="pt-8 border-t border-slate-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase mb-1">
                  SUPPORTED TECHNOLOGY STACK
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Modern Frameworks, Databases &amp; Cloud Platforms
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenScopingModal('Tech Stack Section')}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer self-start md:self-auto"
              >
                Consult our Tech Lead →
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 bg-[#f8fafc] rounded-2xl p-4 border border-slate-200 space-y-1.5">
                {TECH_STACK_CATEGORIES.map((cat) => {
                  const isActive = selectedTechCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTechCategory(cat.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-[#0066ff] text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-200/60'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {TECH_ITEMS.filter((i) => i.category === cat.id).length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 bg-[#f8fafc] rounded-2xl p-6 sm:p-8 border border-slate-200 min-h-[360px]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredTechItems.map((tech) => (
                      <motion.div
                        key={tech.name}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="p-4 rounded-xl border border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-xs transition-all flex flex-col items-center text-center"
                      >
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 mb-2.5">
                          <TechLogo name={tech.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="text-sm font-bold text-slate-900">{tech.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{tech.tag}</div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-24 py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="w-10 h-1.5 bg-[#0066ff] rounded-full" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Frequently Asked Questions About Custom Software Development
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Direct answers on integrations, source-code ownership, project timelines, and post-launch
                support.
              </p>
              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-100 mt-6">
                <div className="text-sm font-bold text-slate-900 mb-1">
                  Have a specific technical question?
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Discuss your workflows and integration requirements directly with our engineering team.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenScopingModal('Custom Software FAQ Consultation')}
                  className="text-xs font-bold text-[#0066ff] flex items-center gap-1.5 hover:underline cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Request a Discovery Call</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {customSoftwareFaqs.map(({ question, answer }, index) => (
                <details key={question} name="custom-software-faq" open={index === 0}
                  className="group border border-slate-200 rounded-xl bg-white shadow-xs">
                  <summary className="list-none p-5 cursor-pointer hover:bg-slate-50 rounded-xl">
                    <h3 className="flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base">
                      {question}
                      <ChevronDown aria-hidden="true" className="w-5 h-5 shrink-0 text-blue-700 group-open:rotate-180" />
                    </h3>
                  </summary>
                  <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-[#003db3] via-[#0052cc] to-[#0066ff] text-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Discuss Your Custom Software Project
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Our discovery call covers your target users, priority workflows, system integrations, security
            needs and deadlines. We use those details to prepare a scope brief and a written estimate.
          </p>
          <a href="/custom-software-project-brief.txt" download className="inline-block underline underline-offset-4">
            Download the project scope checklist (TXT)
          </a>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenScopingModal('Custom Software Bottom CTA')}
              className="px-9 py-4 rounded-full bg-white hover:bg-slate-100 text-[#0066ff] font-bold text-base shadow-xl transition-all cursor-pointer inline-flex items-center gap-2.5"
            >
              <span>Request a Project Scope &amp; Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/contact"

              className="px-8 py-4 rounded-full border border-white/40 hover:bg-white/10 text-white font-semibold text-base transition-all inline-flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Contact Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
