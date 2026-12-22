export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
}

export const SITE_URL = 'https://www.asthasoftindia.com';

export const PRERENDER_ROUTES = [
  '/',
  '/custom-software-development',
  '/mobile-app-development-company',
  '/hotel-pms-software-development',
  '/car-rental-software-development',
  '/our-work',
  '/contact',
] as const;

function buildServiceSchema(
  name: string,
  description: string,
  path: string,
  faqs: Array<{ question: string; answer: string }>,
  breadcrumbName: string,
  application?: { name: string; applicationCategory: string }
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}${path}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${path}#service`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: ['India', 'Worldwide'],
        serviceType: name,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${path}#faq`,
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
        ? [
            {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}${path}#software`,
              name: application.name,
              applicationCategory: application.applicationCategory,
              operatingSystem: 'Web, iOS, Android',
              description,
              provider: {
                '@id': `${SITE_URL}/#organization`,
              },
            },
          ]
        : []),
    ],
  };
}

export function getSeoConfig(rawPath: string): SeoConfig {
  const currentPath = rawPath.replace(/\/$/, '') || '/';

  if (currentPath === '/contact') {
    return {
      title: 'Hire Dedicated Custom Software & Mobile App Developers | Asthasoft Technologies',
      description:
        'Schedule an enterprise scoping session with Asthasoft Technologies. Hire dedicated custom software developers, fintech specialists, and offshore mobile app engineering pods.',
      path: '/contact',
    };
  }

  if (currentPath === '/our-work') {
    return {
      title: 'Our Work & Enterprise Case Studies | Car Rental ERP & Custom Software | Asthasoft',
      description:
        'Explore real-world software systems engineered by Asthasoft Technologies, featuring JSD Car Rental & Fleet Operations ERP, fintech platforms, and scalable web apps.',
      path: '/our-work',
    };
  }

  if (currentPath === '/mobile-app-development-company') {
    const description =
      'Top-rated mobile app development company building iOS, Android, Flutter and React Native apps. 350+ apps delivered with full source code ownership.';
    return {
      title: 'Mobile App Development Company | Asthasoft',
      description,
      path: '/mobile-app-development-company',
      schema: buildServiceSchema(
        'Mobile App Development Services',
        description,
        '/mobile-app-development-company',
        [
          {
            question: 'How long does it take to develop a custom mobile app?',
            answer:
              'A standard MVP typically takes 6 to 10 weeks, while comprehensive enterprise applications generally require 3 to 5 months.',
          },
          {
            question: 'Which platform is better: native or cross-platform?',
            answer:
              'Native development is ideal for hardware-intensive apps, while Flutter or React Native can reduce time and cost when a shared codebase is suitable.',
          },
        ],
        'Mobile App Development'
      ),
    };
  }

  if (currentPath === '/custom-software-development') {
    const description =
      'Asthasoft builds custom software in India, from business applications and workflow automation to enterprise platforms. Discuss your project and get a quote.';
    return {
      title: 'Custom Software Development Company in India | Asthasoft',
      description,
      path: '/custom-software-development',
      schema: buildServiceSchema(
        'Custom Software Development Services',
        description,
        '/custom-software-development',
        [
          {
            question: 'What Is Custom Software Development?',
            answer:
              'Custom software development is the process of designing, building, testing, and maintaining applications around your exact business rules, user roles, integrations, and security requirements instead of forcing your team to adapt to rigid off-the-shelf tools.',
          },
          {
            question: 'Can You Integrate With Existing ERP or CRM?',
            answer:
              'Yes. We build REST and webhook integrations, scheduled data sync pipelines, and middleware connectors to link new custom modules with your existing ERP, CRM, accounting, payment, or inventory systems.',
          },
          {
            question: 'Who Owns the Code and Data?',
            answer:
              'IP and source code ownership terms are defined in your contract. Under standard client-owned engagements, you receive repository access, source code, database schemas, and deployment documentation upon agreed milestone handover.',
          },
          {
            question: 'How Long Does a Project Take?',
            answer:
              'Timelines depend on the number of user roles, integrations, data migration scope, and approval gates. A focused internal tool takes less time than a multi-module ERP or multi-tenant SaaS platform; we provide a phased schedule after scoping.',
          },
          {
            question: 'Can You Build an MVP or Enterprise SaaS?',
            answer:
              'Yes. We build both focused MVPs to validate product-market fit and multi-tenant SaaS platforms with role-based access control, tenant isolation, billing integration, and audit logging.',
          },
          {
            question: 'What Support Is Available After Launch?',
            answer:
              'We offer structured post-launch handover, bug-fix stabilization, cloud monitoring, security patching, and ongoing feature enhancement retainers tailored to your operational needs.',
          },
        ],
        'Custom Software Development'
      ),
    };
  }

  if (currentPath === '/hotel-pms-software-development') {
    const description =
      'Build a scalable cloud Hotel PMS with booking engine, channel manager, housekeeping and billing automation. Custom hospitality software by Asthasoft.';
    return {
      title: 'Hotel PMS Software Development Company | Asthasoft',
      description,
      path: '/hotel-pms-software-development',
      schema: buildServiceSchema(
        'Hotel PMS Software Development',
        description,
        '/hotel-pms-software-development',
        [
          {
            question: 'Can you build a custom hotel PMS for multiple properties?',
            answer:
              'Yes. We design multi-property architectures with centralized inventory, role-based access, consolidated reporting, and property-level controls.',
          },
          {
            question: 'Can the PMS integrate with OTAs and a direct booking engine?',
            answer:
              'Yes. We integrate channel managers, booking engines, payment gateways, and other hospitality APIs using secure interfaces.',
          },
        ],
        'Hotel PMS Software Development',
        {
          name: 'AsthaPMS',
          applicationCategory: 'BusinessApplication',
        }
      ),
    };
  }

  if (currentPath === '/car-rental-software-development') {
    const description =
      'Custom car rental software and apps with GPS fleet tracking, self-drive booking, automated billing and driver apps. Get a free demo.';
    return {
      title: 'Car Rental Software Development | Asthasoft',
      description,
      path: '/car-rental-software-development',
      schema: buildServiceSchema(
        'Car Rental Software Development',
        description,
        '/car-rental-software-development',
        [
          {
            question: 'Can you build a white-label car rental app?',
            answer:
              'Yes. We build branded customer, driver, and operations apps with your workflows, pricing rules, payment providers, and deployment requirements.',
          },
          {
            question: 'Can the software support GPS and live fleet tracking?',
            answer:
              'Yes. We integrate GPS providers and telematics APIs for live locations, trip history, geofences, alerts, and utilization reports.',
          },
        ],
        'Car Rental Software Development',
        {
          name: 'Asthasoft Car Rental Platform',
          applicationCategory: 'BusinessApplication',
        }
      ),
    };
  }

  return {
    title: 'Custom Software & Mobile App Development | Asthasoft',
    description:
      'CMMI Level 5 custom software and mobile app development in India for AI, FinTech, Cloud, Hotel PMS and Car Rental. Free quote!',
    path: '/',
  };
}

function setMetaTag(selector: string, attribute: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

export function applySeo(config: SeoConfig) {
  const url = `${SITE_URL}${config.path}`;

  document.title = config.title;
  setMetaTag('meta[name="description"]', 'content', config.description);
  setMetaTag('link[rel="canonical"]', 'href', url);
  setMetaTag('meta[property="og:title"]', 'content', config.title);
  setMetaTag('meta[property="og:description"]', 'content', config.description);
  setMetaTag('meta[property="og:url"]', 'content', url);
  setMetaTag('meta[name="twitter:title"]', 'content', config.title);
  setMetaTag('meta[name="twitter:description"]', 'content', config.description);

  const existingSchema = document.getElementById('route-schema');
  existingSchema?.remove();

  if (config.schema) {
    const script = document.createElement('script');
    script.id = 'route-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(config.schema);
    document.head.appendChild(script);
  }
}
