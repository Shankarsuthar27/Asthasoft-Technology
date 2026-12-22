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
  Layers,
  Lock,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';

import { TechLogo } from '../components/ui/TechLogo';
import { navigateTo } from '../utils/navigation';

interface CustomSoftwareDevelopmentPageProps {
  onOpenScopingModal: (source?: string) => void;
  onOpenCallModal: (context?: string) => void;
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
    users: 'Engineering and operations teams needing reliable hosting and post-launch care.',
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
      'Illustrative workflow: Reservation -> Room Allocation -> Housekeeping & Folio Billing -> Daily Audit Reporting.',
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
      'Illustrative workflow: Payment Initiation -> Status Webhook -> Ledger Reconciliation -> Exception Review & Audit Trail.',
    roles: 'Operations analysts, compliance reviewers, finance controllers, and merchant admins.',
    integrations: 'UPI/card gateways, bank settlement files, KYC verification APIs, and OTP alerts.',
    linkHref: '/our-work',
    linkLabel: 'See shipped fintech & messaging systems',
  },
  {
    icon: Factory,
    title: 'Manufacturing and Small Business Automation',
    pain: 'Delayed job-card tracking, stock mismatches across stores, and informal approvals.',
    workflow:
      'Illustrative workflow: Sales Order -> Work Order & BOM Check -> Inventory Allocation -> QA Approval & Dispatch.',
    roles: 'Plant supervisor, storekeeper, purchase officer, quality inspector, and management.',
    integrations: 'Barcode/QR scanners, tally/accounting exports, vendor portals, and fleet dispatch.',
    linkHref: '/car-rental-software-development',
    linkLabel: 'See fleet & operations ERP work',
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

const FAQS = [
  {
    q: 'What Is Custom Software Development?',
    a: 'Custom software development is the process of designing, building, testing, and maintaining applications around your exact business rules, user roles, integrations, and security requirements instead of forcing your team to adapt to rigid off-the-shelf tools.',
  },
  {
    q: 'Can You Integrate With Existing ERP or CRM?',
    a: 'Yes. We build REST and webhook integrations, scheduled data sync pipelines, and middleware connectors to link new custom modules with your existing ERP, CRM, accounting, payment, or inventory systems.',
  },
  {
    q: 'Who Owns the Code and Data?',
    a: 'IP and source code ownership terms are defined in your contract. Under standard client-owned engagements, you receive repository access, source code, database schemas, and deployment documentation upon agreed milestone handover.',
  },
  {
    q: 'How Long Does a Project Take?',
    a: 'Timelines depend on the number of user roles, integrations, data migration scope, and approval gates. A focused internal tool takes less time than a multi-module ERP or multi-tenant SaaS platform; we provide a phased schedule after scoping.',
  },
  {
    q: 'Can You Build an MVP or Enterprise SaaS?',
    a: 'Yes. We build both focused MVPs to validate product-market fit and multi-tenant SaaS platforms with role-based access control, tenant isolation, billing integration, and audit logging.',
  },
  {
    q: 'What Support Is Available After Launch?',
    a: 'We offer structured post-launch handover, bug-fix stabilization, cloud monitoring, security patching, and ongoing feature enhancement retainers tailored to your operational needs.',
  },
];

export const CustomSoftwareDevelopmentPage: React.FC<CustomSoftwareDevelopmentPageProps> = ({
  onOpenScopingModal,
  onOpenCallModal,
}) => {
  const [selectedTechCategory, setSelectedTechCategory] = useState('frontend');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredTechItems = TECH_ITEMS.filter(
    (item) => item.category === selectedTechCategory
  );

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-body selection:bg-[#0066ff] selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-gradient-to-b from-[#eef4ff] via-[#f8fafc] to-[#ffffff] border-b border-slate-200/60">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[380px] h-[380px] bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0066ff] text-xs sm:text-sm font-semibold tracking-wide">
                <span>INDIA-BASED CUSTOM SOFTWARE ENGINEERING</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black tracking-tight text-slate-900 leading-[1.12]">
                Custom Software Development Company in India
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                Asthasoft develops custom software around the way your business works. We help companies plan and
                build business applications, workflow automation, enterprise platforms and SaaS products that
                connect with existing systems. From requirement discovery and design to development, testing and
                deployment, our team works with you to define the right scope, integrations and support needs.
                Share your requirements to discuss a practical development roadmap and project estimate.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Clear deliverables, acceptance gates, and repository handover terms</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Business applications, ERP/CRM modules, SaaS MVPs, and API integrations</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>India-based engineering team with timezone overlap for global delivery</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenScopingModal('Custom Software Hero')}
                  className="px-8 py-4 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-base shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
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
                    alt="Asthasoft custom software architecture and modular system layers"
                    className="w-full h-auto object-cover rounded-2xl"
                  />

                  <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-xl border border-slate-200/90 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0066ff]">
                      <FileCheck2 className="w-5 h-5 text-[#0066ff]" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900 leading-tight">
                        SRS, Repo &amp; Runbook Handover
                      </div>
                      <div className="text-xs font-medium text-slate-600 mt-0.5">
                        Milestone-based delivery with clear acceptance criteria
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
      <section id="software-solutions" className="py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold tracking-wider text-[#0066ff] uppercase">
                SERVICE TAXONOMY
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Custom Software Development Services We Offer
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Each engagement is scoped around real users, measurable workflows, concrete deliverables, and
                clean integrations with your existing systems.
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
                We map operational bottlenecks into clear user roles, module boundaries, and integration points.
                The workflow sequences below are illustrative examples; see our{' '}
                <a
                  href="/our-work"
                  onClick={(e) => handleRouteClick(e, '/our-work')}
                  className="text-[#0066ff] font-semibold hover:underline"
                >
                  published case studies
                </a>{' '}
                for shipped client and product systems.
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
                      onClick={(e) => handleRouteClick(e, item.linkHref)}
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
              Built for procurement, engineering, and security reviewers who need concrete architecture
              standards and explicit handover criteria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Enterprise Applications and Modernization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We replace brittle spreadsheets and legacy monoliths incrementally using documented API
                contracts, staged data migration scripts, and parallel-run validation so daily operations stay
                uninterrupted during cutover.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Multi-tenant SaaS and Product Engineering
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We implement strict tenant isolation at the data and auth layer, configurable role permissions,
                subscription billing hooks, and modular feature flags so your product scales cleanly across
                customer accounts.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                Security, Scalability and Integration
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Engineering includes SSO and RBAC enforcement, input validation, audit trails, automated
                database backups, load and recovery testing, and a formal handover checklist covering
                repositories, environment configs, and runbooks.
              </p>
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
              Custom software is not automatically cheaper or faster than packaged tools. Many businesses use a
              hybrid approach—keeping standard accounting or email off-the-shelf while building custom software
              for core differentiators.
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
                <li>You prefer zero responsibility for hosting, upgrades, or ongoing engineering.</li>
                <li>A low-cost SaaS tool plus a small API integration solves 90% of the bottleneck.</li>
              </ul>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3.5 px-5 font-bold">Factor</th>
                  <th className="py-3.5 px-5 font-bold">Custom build</th>
                  <th className="py-3.5 px-5 font-bold">Off-the-shelf</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DECISION_TABLE_ROWS.map((row) => (
                  <tr key={row.factor} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{row.factor}</td>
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
              Each stage ends with concrete artifacts and approval gates so you always know what happens next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">01</div>
              <h3 className="text-lg font-bold text-white">Discovery and Scope</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Map user roles, business rules, and third-party APIs.{' '}
                <strong className="text-white">Artifacts:</strong> Software Requirement Specification (SRS),
                integration list, and milestone plan.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">02</div>
              <h3 className="text-lg font-bold text-white">Architecture and Prototyping</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Validate screen flows and data models before full engineering.{' '}
                <strong className="text-white">Artifacts:</strong> Clickable UI prototype, database schema,
                and API contract draft.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">03</div>
              <h3 className="text-lg font-bold text-white">Development and Demos</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Iterative two-week sprints on staging with regular walkthroughs.{' '}
                <strong className="text-white">Artifacts:</strong> Staging builds, sprint acceptance notes,
                and Git repository commits.
              </p>
            </div>

            <div className="bg-[#131b2e] border border-slate-700/60 rounded-2xl p-6 space-y-3">
              <div className="text-2xl font-black text-[#0066ff]">04</div>
              <h3 className="text-lg font-bold text-white">Testing, Rollout and Support</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Structured QA, data migration, and production cutover.{' '}
                <strong className="text-white">Artifacts:</strong> Testing report, migration plan, repo
                access, and deployment runbook.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COST & TIMELINE FACTORS */}
      <section className="py-16 sm:py-24 bg-[#f8fafc]">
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
                Projects are phased into Discovery &amp; Prototype, Core Build Sprints, QA &amp; UAT, and
                Production Rollout. Phased delivery lets teams launch high-priority workflows first.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2.5">
              <h3 className="text-lg font-bold text-slate-900">
                Fixed-Scope vs Dedicated Team Engagement
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Choose Fixed-Scope milestones when requirements are locked via SRS, or a Dedicated Team model
                when product priorities evolve sprint by sprint.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3.5 px-5 font-bold">Project type</th>
                  <th className="py-3.5 px-5 font-bold">Scope example</th>
                  <th className="py-3.5 px-5 font-bold">Main cost/timeline drivers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COST_SCOPE_ROWS.map((row) => (
                  <tr key={row.projectType} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{row.projectType}</td>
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
                    Review our shipped software systems—including JSD Car Rental &amp; Fleet Operations ERP,
                    AsthaSMS messaging infrastructure, and AsthaPay payment workflows—with real interface
                    screenshots and architecture notes.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href="/our-work"
                    onClick={(e) => handleRouteClick(e, '/our-work')}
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
                  Engagements start with mutual NDA protection. We design around role-based access control
                  (RBAC), encrypted transport, automated backups, and explicit source-code, repository, and
                  credential handover terms in your agreement.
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
                  Work directly with our India-based engineers with overlapping hours for Indian, Middle
                  East, UK, and US teams. Post-launch terms cover stabilization, monitoring, and scoped
                  enhancement retainers.
                </p>
              </div>
            </div>
          </div>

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
                  <AnimatePresence mode="popLayout">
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
      <section className="py-16 sm:py-24 bg-[#f8fafc]">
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
                  onClick={() => onOpenCallModal('FAQ Consultation')}
                  className="text-xs font-bold text-[#0066ff] flex items-center gap-1.5 hover:underline cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Schedule a Discovery Call</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.q}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs"
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(index)}
                        className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
                      >
                        <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                            isOpen ? 'bg-[#0066ff] text-white rotate-180' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </button>
                    </h3>

                    {isOpen && (
                      <div className="p-5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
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
            needs, and timeline constraints—followed by a structured scope brief and written quotation.
          </p>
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
              onClick={(e) => handleRouteClick(e, '/contact')}
              className="px-8 py-4 rounded-full border border-white/40 hover:bg-white/10 text-white font-semibold text-base transition-all inline-flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Contact Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
